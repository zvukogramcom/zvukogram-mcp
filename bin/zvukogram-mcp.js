#!/usr/bin/env node
'use strict';

/**
 * Zvukogram Audio MCP — Zero-Dependency stdio <-> Streamable HTTP Bridge
 *
 * Connects any local stdio-based MCP client (Claude Desktop, legacy IDEs,
 * custom harnesses) directly to the hosted Zvukogram Streamable HTTP MCP server
 * at https://zvukogram.com/mcp/.
 *
 * Works out of the box in guest mode (no API key required) or with an optional
 * API key from https://zvukogram.com/profile/ via ZVUKOGRAM_API_KEY.
 *
 * CLI flags:
 *   --url <url>          Override remote MCP URL (default: https://zvukogram.com/mcp/)
 *   --api-key <key>      API key (prefer ZVUKOGRAM_API_KEY env var instead)
 *   --timeout <ms>       Request timeout in ms (default: 45000)
 *   --check              Run a free connectivity & quota check (0 quota used)
 *   --version, -v        Print package version
 *   --help, -h           Show usage help
 */

const pkg = require('../package.json');

const DEFAULT_MCP_URL = 'https://zvukogram.com/mcp/';
const DEFAULT_TIMEOUT_MS = 45000;
const SUPPORTED_PROTOCOL_VERSION = '2025-11-25';

function printHelp() {
  process.stdout.write(
`zvukogram-mcp v${pkg.version} — stdio bridge for Zvukogram Audio MCP (${DEFAULT_MCP_URL})

Usage:
  zvukogram-mcp [options]

Options:
  --url <url>        Remote Streamable HTTP MCP URL (env: ZVUKOGRAM_MCP_URL)
  --api-key <key>    Zvukogram API key (prefer env: ZVUKOGRAM_API_KEY)
  --timeout <ms>     HTTP request timeout in ms (env: ZVUKOGRAM_MCP_TIMEOUT_MS, default: 45000)
  --check            Run a free connection & quota check (initialize + tools/list + get_access)
  -v, --version      Show version
  -h, --help         Show this help

Environment variables:
  ZVUKOGRAM_API_KEY          Optional profile API key (https://zvukogram.com/profile/)
  ZVUKOGRAM_MCP_URL          Override endpoint URL (default: ${DEFAULT_MCP_URL})
  ZVUKOGRAM_MCP_TIMEOUT_MS   Override HTTP timeout in milliseconds

Note:
  Modern MCP clients (Claude Code, Codex, Antigravity, Cursor, VS Code, OpenClaw,
  OpenCode, Gemini CLI, Kimi Code) can connect directly to ${DEFAULT_MCP_URL}
  over Streamable HTTP without this stdio bridge.
`
  );
}

function parseArgs(argv) {
  const opts = {
    url: null,
    apiKey: null,
    timeoutMs: null,
    check: false,
    help: false,
    version: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--check') {
      opts.check = true;
    } else if (arg === '--help' || arg === '-h') {
      opts.help = true;
    } else if (arg === '--version' || arg === '-v') {
      opts.version = true;
    } else if (arg === '--url' && argv[i + 1]) {
      opts.url = argv[++i];
    } else if (arg.startsWith('--url=')) {
      opts.url = arg.slice('--url='.length);
    } else if (arg === '--api-key' && argv[i + 1]) {
      opts.apiKey = argv[++i];
    } else if (arg.startsWith('--api-key=')) {
      opts.apiKey = arg.slice('--api-key='.length);
    } else if (arg === '--timeout' && argv[i + 1]) {
      opts.timeoutMs = Number(argv[++i]);
    } else if (arg.startsWith('--timeout=')) {
      opts.timeoutMs = Number(arg.slice('--timeout='.length));
    }
  }

  return opts;
}

function parseSseJson(text) {
  const messages = [];
  const blocks = text.split(/\r?\n\r?\n/);
  for (const block of blocks) {
    const dataLines = [];
    for (const line of block.split(/\r?\n/)) {
      if (line.startsWith('data:')) {
        dataLines.push(line.slice(5).trimStart());
      }
    }
    if (dataLines.length > 0) {
      const joined = dataLines.join('\n').trim();
      if (joined && joined !== '[DONE]') {
        try {
          messages.push(JSON.parse(joined));
        } catch (_) {
          // ignore non-JSON SSE event
        }
      }
    }
  }
  return messages;
}

function createBridgeConfig(argv = process.argv.slice(2), env = process.env) {
  const cli = parseArgs(argv);
  const url = (cli.url || env.ZVUKOGRAM_MCP_URL || DEFAULT_MCP_URL).trim();
  const apiKey = (
    cli.apiKey ||
    env.ZVUKOGRAM_API_KEY ||
    env.ZVUKOGRAM_MCP_API_KEY ||
    ''
  ).trim();
  const rawTimeout =
    cli.timeoutMs !== null && Number.isFinite(cli.timeoutMs)
      ? cli.timeoutMs
      : Number(env.ZVUKOGRAM_MCP_TIMEOUT_MS || DEFAULT_TIMEOUT_MS);
  const timeoutMs =
    Number.isFinite(rawTimeout) && rawTimeout >= 1000 ? rawTimeout : DEFAULT_TIMEOUT_MS;

  return { cli, url, apiKey, timeoutMs };
}

async function forwardToRemote(rpcPayload, config, state) {
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'User-Agent': `zvukogram-mcp/${pkg.version}`,
  };
  if (config.apiKey) {
    headers['X-API-Key'] = config.apiKey;
  }
  if (state.upstreamSessionId) {
    headers['Mcp-Session-Id'] = state.upstreamSessionId;
  }
  if (state.protocolVersion) {
    headers['MCP-Protocol-Version'] = state.protocolVersion;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), config.timeoutMs);
  const startedAt = Date.now();

  try {
    const res = await fetch(config.url, {
      method: 'POST',
      headers,
      body: JSON.stringify(rpcPayload),
      signal: controller.signal,
    });
    const latencyMs = Date.now() - startedAt;

    const sid = res.headers.get('mcp-session-id');
    if (sid) state.upstreamSessionId = sid;

    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const rawText = await res.text();

    if (res.status === 202 || !rawText.trim()) {
      return {
        httpStatus: res.status,
        latencyMs,
        parsed: null,
        error: res.ok ? null : `HTTP ${res.status}`,
      };
    }

    if (contentType.includes('text/event-stream')) {
      const events = parseSseJson(rawText);
      const matched =
        events.find((e) => e && e.id === rpcPayload.id) ||
        events[events.length - 1] ||
        null;
      return {
        httpStatus: res.status,
        latencyMs,
        parsed: matched,
        error: res.ok ? null : `HTTP ${res.status}`,
      };
    }

    try {
      const parsed = JSON.parse(rawText);
      return {
        httpStatus: res.status,
        latencyMs,
        parsed,
        error: res.ok ? null : `HTTP ${res.status}`,
      };
    } catch (parseErr) {
      return {
        httpStatus: res.status,
        latencyMs,
        parsed: null,
        error: `Invalid JSON from upstream (HTTP ${res.status}): ${parseErr.message}`,
      };
    }
  } catch (netErr) {
    const latencyMs = Date.now() - startedAt;
    const msg =
      netErr && netErr.name === 'AbortError'
        ? `Timeout after ${config.timeoutMs}ms calling ${config.url}`
        : `Network error calling ${config.url}: ${netErr.message}`;
    return {
      httpStatus: 0,
      latencyMs,
      parsed: null,
      error: msg,
    };
  } finally {
    clearTimeout(timer);
  }
}

async function runSelfCheck(config) {
  const state = { upstreamSessionId: null, protocolVersion: null };
  const authLabel = config.apiKey ? 'api_key (X-API-Key)' : 'guest (no API key)';

  process.stdout.write(`Zvukogram Audio MCP Bridge v${pkg.version}\n`);
  process.stdout.write(`Endpoint : ${config.url}\n`);
  process.stdout.write(`Auth     : ${authLabel}\n`);
  process.stdout.write('---\n');

  const initRes = await forwardToRemote(
    {
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: SUPPORTED_PROTOCOL_VERSION,
        capabilities: {},
        clientInfo: { name: 'zvukogram-mcp-check', version: pkg.version },
      },
    },
    config,
    state
  );

  if (initRes.parsed && initRes.parsed.result && initRes.parsed.result.protocolVersion) {
    state.protocolVersion = initRes.parsed.result.protocolVersion;
  }

  process.stdout.write(
    `1) initialize  -> HTTP ${initRes.httpStatus} (${initRes.latencyMs}ms): ${JSON.stringify(
      initRes.parsed?.result?.serverInfo || initRes.parsed?.error || initRes.error
    )}\n`
  );

  const listRes = await forwardToRemote(
    { jsonrpc: '2.0', id: 2, method: 'tools/list', params: {} },
    config,
    state
  );
  const tools = (listRes.parsed?.result?.tools || []).map((t) => t.name);
  process.stdout.write(
    `2) tools/list  -> HTTP ${listRes.httpStatus} (${listRes.latencyMs}ms): ${
      tools.length ? tools.join(', ') : JSON.stringify(listRes.parsed?.error || listRes.error)
    }\n`
  );

  const accRes = await forwardToRemote(
    {
      jsonrpc: '2.0',
      id: 3,
      method: 'tools/call',
      params: { name: 'get_access', arguments: {} },
    },
    config,
    state
  );
  const accText =
    accRes.parsed?.result?.content?.[0]?.text ||
    JSON.stringify(accRes.parsed?.error || accRes.error);
  process.stdout.write(
    `3) get_access  -> HTTP ${accRes.httpStatus} (${accRes.latencyMs}ms): ${accText}\n`
  );

  const ok =
    initRes.httpStatus === 200 &&
    listRes.httpStatus === 200 &&
    accRes.httpStatus === 200 &&
    !initRes.parsed?.error &&
    !listRes.parsed?.error &&
    !accRes.parsed?.error;

  if (ok) {
    process.stdout.write('\nOK: Connected to Zvukogram Audio MCP.\n');
    return 0;
  }

  process.stderr.write('\nFAIL: Could not complete MCP handshake with remote server.\n');
  return 1;
}

function createStdioServer(config, io = { stdin: process.stdin, stdout: process.stdout }) {
  const state = {
    upstreamSessionId: null,
    protocolVersion: null,
  };

  let useContentLengthFraming = false;
  let inputBuffer = Buffer.alloc(0);
  let inFlightRequests = 0;
  let stdinEnded = false;

  function sendToClient(obj) {
    if (!obj) return;
    const json = JSON.stringify(obj);
    if (useContentLengthFraming) {
      const byteLen = Buffer.byteLength(json, 'utf8');
      io.stdout.write(`Content-Length: ${byteLen}\r\n\r\n${json}`);
    } else {
      io.stdout.write(`${json}\n`);
    }
  }

  async function handleRpcMessage(msg) {
    if (!msg || typeof msg !== 'object') return null;

    const isNotification = msg.id === undefined || msg.id === null;
    const upstream = await forwardToRemote(msg, config, state);

    if (
      msg.method === 'initialize' &&
      upstream.parsed &&
      upstream.parsed.result &&
      upstream.parsed.result.protocolVersion
    ) {
      state.protocolVersion = upstream.parsed.result.protocolVersion;
    }

    if (isNotification) return null;

    if (upstream.parsed && typeof upstream.parsed === 'object') {
      return upstream.parsed;
    }

    return {
      jsonrpc: '2.0',
      id: msg.id,
      error: {
        code: -32000,
        message:
          upstream.error ||
          `Empty or invalid response from ${config.url} (HTTP ${upstream.httpStatus})`,
      },
    };
  }

  function maybeFinish() {
    if (stdinEnded && inFlightRequests <= 0 && typeof io.onDrain === 'function') {
      io.onDrain();
    }
  }

  function dispatchJson(rawJson) {
    let parsed;
    try {
      parsed = JSON.parse(rawJson);
    } catch (_) {
      return;
    }

    inFlightRequests += 1;
    Promise.resolve(handleRpcMessage(parsed))
      .then((resp) => {
        if (resp) sendToClient(resp);
      })
      .catch((err) => {
        if (parsed && parsed.id !== undefined && parsed.id !== null) {
          sendToClient({
            jsonrpc: '2.0',
            id: parsed.id,
            error: {
              code: -32603,
              message: `Bridge internal error: ${err.message}`,
            },
          });
        }
      })
      .finally(() => {
        inFlightRequests -= 1;
        maybeFinish();
      });
  }

  function processBuffer() {
    while (inputBuffer.length > 0) {
      const preview = inputBuffer.toString('utf8', 0, Math.min(inputBuffer.length, 64));
      if (/^Content-Length:/i.test(preview)) {
        useContentLengthFraming = true;
        const headerEnd = inputBuffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) return;
        const headerStr = inputBuffer.toString('utf8', 0, headerEnd);
        const match = headerStr.match(/Content-Length:\s*(\d+)/i);
        if (!match) {
          inputBuffer = inputBuffer.subarray(headerEnd + 4);
          continue;
        }
        const len = parseInt(match[1], 10);
        const totalNeeded = headerEnd + 4 + len;
        if (inputBuffer.length < totalNeeded) return;
        const bodyStr = inputBuffer.toString('utf8', headerEnd + 4, totalNeeded);
        inputBuffer = inputBuffer.subarray(totalNeeded);
        dispatchJson(bodyStr);
      } else {
        const nlIdx = inputBuffer.indexOf('\n');
        if (nlIdx === -1) return;
        const line = inputBuffer.toString('utf8', 0, nlIdx).trim();
        inputBuffer = inputBuffer.subarray(nlIdx + 1);
        if (line) dispatchJson(line);
      }
    }
  }

  function start() {
    io.stdin.on('data', (chunk) => {
      inputBuffer = Buffer.concat([
        inputBuffer,
        Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, 'utf8'),
      ]);
      processBuffer();
    });

    io.stdin.on('end', () => {
      stdinEnded = true;
      maybeFinish();
    });
  }

  return { start };
}

async function main() {
  const config = createBridgeConfig();

  if (config.cli.help) {
    printHelp();
    process.exit(0);
  }
  if (config.cli.version) {
    process.stdout.write(`${pkg.version}\n`);
    process.exit(0);
  }
  if (config.cli.check) {
    const code = await runSelfCheck(config);
    process.exit(code);
  }

  const server = createStdioServer(config, {
    stdin: process.stdin,
    stdout: process.stdout,
    onDrain: () => process.exit(0),
  });
  server.start();

  for (const sig of ['SIGTERM', 'SIGINT']) {
    process.on(sig, () => process.exit(0));
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  parseArgs,
  parseSseJson,
  createBridgeConfig,
  forwardToRemote,
  createStdioServer,
};
