'use strict';

const assert = require('assert');
const http = require('http');
const { PassThrough } = require('stream');
const {
  parseArgs,
  parseSseJson,
  createBridgeConfig,
  forwardToRemote,
  createStdioServer,
} = require('../bin/zvukogram-mcp.js');

const RUN_LIVE = process.argv.includes('--live');

function makeMockServer(handler) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const chunks = [];
      req.on('data', (c) => chunks.push(c));
      req.on('end', () => {
        const body = Buffer.concat(chunks).toString('utf8');
        handler(req, res, body);
      });
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}/mcp/` });
    });
  });
}

async function runTests() {
  let passed = 0;

  async function test(name, fn) {
    await fn();
    passed += 1;
    process.stdout.write(`  [PASS] ${name}\n`);
  }

  process.stdout.write('Running zvukogram-mcp bridge tests...\n');

  await test('parseArgs handles flags and key=value forms', () => {
    const a = parseArgs(['--url', 'https://example.com/mcp/', '--api-key=secret', '--timeout', '12000', '--check']);
    assert.strictEqual(a.url, 'https://example.com/mcp/');
    assert.strictEqual(a.apiKey, 'secret');
    assert.strictEqual(a.timeoutMs, 12000);
    assert.strictEqual(a.check, true);
  });

  await test('createBridgeConfig resolves env fallbacks safely', () => {
    const cfg = createBridgeConfig([], {
      ZVUKOGRAM_API_KEY: 'test-key-123',
      ZVUKOGRAM_MCP_TIMEOUT_MS: '15000',
    });
    assert.strictEqual(cfg.url, 'https://zvukogram.com/mcp/');
    assert.strictEqual(cfg.apiKey, 'test-key-123');
    assert.strictEqual(cfg.timeoutMs, 15000);
  });

  await test('parseSseJson extracts JSON-RPC messages from SSE stream', () => {
    const raw =
      'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"ok":true}}\n\n' +
      'data: [DONE]\n\n';
    const msgs = parseSseJson(raw);
    assert.strictEqual(msgs.length, 1);
    assert.strictEqual(msgs[0].id, 1);
    assert.strictEqual(msgs[0].result.ok, true);
  });

  await test('stdio server handles NDJSON framing, X-API-Key, session ID & notifications', async () => {
    const seenHeaders = [];
    const mock = await makeMockServer((req, res, body) => {
      seenHeaders.push(req.headers);
      const msg = JSON.parse(body);
      if (msg.id === undefined) {
        res.writeHead(202);
        res.end();
        return;
      }
      if (msg.method === 'initialize') {
        res.writeHead(200, {
          'Content-Type': 'application/json',
          'Mcp-Session-Id': 'sess-abc',
        });
        res.end(
          JSON.stringify({
            jsonrpc: '2.0',
            id: msg.id,
            result: { protocolVersion: '2025-11-25', serverInfo: { name: 'mock', version: '1.6.0' } },
          })
        );
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ jsonrpc: '2.0', id: msg.id, result: { pong: true } }));
    });

    try {
      const stdin = new PassThrough();
      const stdout = new PassThrough();
      const outChunks = [];
      stdout.on('data', (c) => outChunks.push(c));

      const drained = new Promise((resolve) => {
        const cfg = createBridgeConfig(['--url', mock.url], { ZVUKOGRAM_API_KEY: 'my-test-key' });
        const srv = createStdioServer(cfg, { stdin, stdout, onDrain: resolve });
        srv.start();
      });

      stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25' } }) + '\n');
      stdin.write(JSON.stringify({ jsonrpc: '2.0', method: 'notifications/initialized' }) + '\n');
      // Small delay so initialize sets session ID before ping
      await new Promise((r) => setTimeout(r, 40));
      stdin.write(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'ping', params: {} }) + '\n');
      stdin.end();

      await drained;

      const lines = Buffer.concat(outChunks)
        .toString('utf8')
        .trim()
        .split('\n')
        .map((l) => JSON.parse(l));

      assert.strictEqual(lines.length, 2);
      assert.strictEqual(lines[0].id, 1);
      assert.strictEqual(lines[1].id, 2);
      assert.strictEqual(seenHeaders[0]['x-api-key'], 'my-test-key');
      assert.strictEqual(seenHeaders[2]['mcp-session-id'], 'sess-abc');
      assert.strictEqual(seenHeaders[2]['mcp-protocol-version'], '2025-11-25');
    } finally {
      mock.server.close();
    }
  });

  await test('stdio server handles Content-Length framing and SSE upstream response', async () => {
    const mock = await makeMockServer((req, res, body) => {
      const msg = JSON.parse(body);
      res.writeHead(200, { 'Content-Type': 'text/event-stream' });
      res.end(`data: ${JSON.stringify({ jsonrpc: '2.0', id: msg.id, result: { via: 'sse' } })}\n\n`);
    });

    try {
      const stdin = new PassThrough();
      const stdout = new PassThrough();
      const outChunks = [];
      stdout.on('data', (c) => outChunks.push(c));

      const drained = new Promise((resolve) => {
        const cfg = createBridgeConfig(['--url', mock.url], {});
        const srv = createStdioServer(cfg, { stdin, stdout, onDrain: resolve });
        srv.start();
      });

      const payload = JSON.stringify({ jsonrpc: '2.0', id: 7, method: 'ping', params: {} });
      stdin.write(`Content-Length: ${Buffer.byteLength(payload, 'utf8')}\r\n\r\n${payload}`);
      stdin.end();

      await drained;

      const rawOut = Buffer.concat(outChunks).toString('utf8');
      assert.ok(rawOut.startsWith('Content-Length: '), 'Expected Content-Length header in response');
      const sep = rawOut.indexOf('\r\n\r\n');
      const body = JSON.parse(rawOut.slice(sep + 4));
      assert.strictEqual(body.id, 7);
      assert.strictEqual(body.result.via, 'sse');
    } finally {
      mock.server.close();
    }
  });

  if (RUN_LIVE) {
    await test('LIVE: initialize + tools/list + get_access against https://zvukogram.com/mcp/ (0 quota)', async () => {
      const cfg = createBridgeConfig([], {});
      const state = { upstreamSessionId: null, protocolVersion: null };

      const init = await forwardToRemote(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'initialize',
          params: {
            protocolVersion: '2025-11-25',
            capabilities: {},
            clientInfo: { name: 'zvukogram-mcp-test', version: '1.6.0' },
          },
        },
        cfg,
        state
      );
      assert.strictEqual(init.httpStatus, 200);
      assert.strictEqual(init.parsed.result.serverInfo.name, 'zvukogram');

      const tools = await forwardToRemote({ jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} }, cfg, state);
      assert.strictEqual(tools.httpStatus, 200);
      const names = tools.parsed.result.tools.map((t) => t.name);
      assert.ok(names.includes('search_audio'));
      assert.ok(names.includes('batch_search_audio'));
      assert.ok(names.includes('get_download_url'));
      assert.ok(names.includes('get_access'));

      const acc = await forwardToRemote(
        { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_access', arguments: {} } },
        cfg,
        state
      );
      assert.strictEqual(acc.httpStatus, 200);
      const parsedAcc = JSON.parse(acc.parsed.result.content[0].text);
      assert.ok(['guest', 'free', 'pro', 'pro_plus', 'studio'].includes(parsedAcc.plan));
    });
  }

  process.stdout.write(`All ${passed} tests passed.\n`);
}

runTests().catch((err) => {
  process.stderr.write(`TEST FAILED: ${err.stack || err.message}\n`);
  process.exit(1);
});
