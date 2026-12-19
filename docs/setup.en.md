# Zvukogram MCP — AI Agent Setup Guide

This file is designed for AI coding and creative agents (Claude Code, OpenAI Codex, Google Antigravity, OpenClaw, Kimi Code, Cursor, Windsurf, OpenCode, VS Code, Cline, Gemini CLI, etc.). If a user shared this file or URL with you, connect the hosted Zvukogram Audio MCP server in the current environment and verify the connection.

> Official mirrors:
> - GitHub: `https://raw.githubusercontent.com/zvukogramcom/zvukogram-mcp/main/docs/setup.en.md`
> - Russian version: [`docs/setup.md`](./setup.md) (`https://zvukogram.com/assets/mcp/setup.md`)

## Server Parameters

- **Server name:** `zvukogram`
- **URL (Streamable HTTP):** `https://zvukogram.com/mcp/`
- **Transport:** `Streamable HTTP` (standard MCP over HTTP; no local proxy or `npx` required for modern clients)
- **Local `stdio` bridge (for stdio-only clients):** `npx -y github:zvukogramcom/zvukogram-mcp` (Node.js ≥ 18, zero dependencies)
- **Authentication:**
  - **No API key required** for guest trial search — works out of the box.
  - If the user provided a personal/Pro API key from `https://zvukogram.com/profile/`, send it in `X-API-Key: <KEY>` or `Authorization: Bearer <KEY>` (or `ZVUKOGRAM_API_KEY` env var for the `stdio` bridge).
  - **Important:** Never commit API keys to Git and never overwrite the user's existing MCP servers — always merge the `zvukogram` entry cleanly.
- **Registry manifest:** `https://zvukogram.com/mcp/server.json`

---

## Step 1. Connect to Your Client

Pick the section for your harness. If a config file already exists, **merge** the `zvukogram` block into existing servers.

### Claude Code
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/
claude mcp get zvukogram
```
With an optional API key:
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/ --header "X-API-Key: <KEY>"
```

### OpenAI Codex (CLI / IDE / App)
```bash
codex mcp add zvukogram --url https://zvukogram.com/mcp/
codex mcp list
```
Or add to `~/.codex/config.toml` (or `.codex/config.toml`):
```toml
[mcp_servers.zvukogram]
url = "https://zvukogram.com/mcp/"
# Optional, for account or Pro quotas:
# bearer_token_env_var = "ZVUKOGRAM_API_KEY"
```

### Google Antigravity
Add `zvukogram` inside `mcpServers`:
- **Global:** `~/.gemini/config/mcp_config.json` (Windows: `C:\Users\<USER>\.gemini\config\mcp_config.json`)
- **Project-local:** `<workspace>/.agents/mcp_config.json`

```json
{
  "mcpServers": {
    "zvukogram": {
      "serverUrl": "https://zvukogram.com/mcp/"
    }
  }
}
```
With an API key, add `"headers": { "X-API-Key": "<KEY>" }` inside `zvukogram`. Then refresh **MCP Servers → Manage MCP Servers → Refresh** if tools do not appear automatically.

### OpenClaw
```bash
openclaw mcp add zvukogram --url https://zvukogram.com/mcp/ --transport streamable-http
openclaw gateway restart
openclaw mcp list
```
Or merge into `openclaw.json` (`openclaw.json5`):
```json
{
  "mcp": {
    "servers": {
      "zvukogram": {
        "url": "https://zvukogram.com/mcp/",
        "transport": "streamable-http"
      }
    }
  }
}
```

### Kimi Code CLI
```bash
kimi mcp add --transport http zvukogram https://zvukogram.com/mcp/
kimi mcp test zvukogram
```
With an API key:
```bash
kimi mcp add --transport http zvukogram https://zvukogram.com/mcp/ --header "X-API-Key: <KEY>"
```

### Cursor / Windsurf / Cline / Roo Code
Merge into `.cursor/mcp.json` (or your client's MCP settings):
```json
{
  "mcpServers": {
    "zvukogram": {
      "url": "https://zvukogram.com/mcp/"
    }
  }
}
```

### VS Code / GitHub Copilot
Merge into `.vscode/mcp.json`:
```json
{
  "servers": {
    "zvukogram": {
      "type": "http",
      "url": "https://zvukogram.com/mcp/"
    }
  }
}
```

### OpenCode
Merge into `opencode.json` (or `~/.config/opencode/opencode.json`):
```json
{
  "mcp": {
    "zvukogram": {
      "type": "remote",
      "url": "https://zvukogram.com/mcp/",
      "enabled": true,
      "oauth": false
    }
  }
}
```

### Gemini CLI
Merge into `~/.gemini/settings.json` (or `.gemini/settings.json`):
```json
{
  "mcpServers": {
    "zvukogram": {
      "httpUrl": "https://zvukogram.com/mcp/"
    }
  }
}
```

### Claude Desktop & stdio-only Clients
Use the official zero-dependency `stdio` bridge from this repository (requires Node.js ≥ 18):
```json
{
  "mcpServers": {
    "zvukogram": {
      "command": "npx",
      "args": ["-y", "github:zvukogramcom/zvukogram-mcp"],
      "env": {
        "ZVUKOGRAM_API_KEY": ""
      }
    }
  }
}
```
*(Leave `ZVUKOGRAM_API_KEY` empty or omit `env` for guest access. If cloned locally, run `node /path/to/zvukogram-mcp/bin/zvukogram-mcp.js`.)*

### Other Clients (Zed, JetBrains AI, n8n, Make, etc.)
- Connection type: **Streamable HTTP** (Remote MCP Server)
- URL: `https://zvukogram.com/mcp/`
- Optional auth header: `X-API-Key` or `Authorization: Bearer`

---

## Step 2. Verify Connection

1. Call `get_access` *(0 quota)* to verify connectivity, active plan, and remaining quota.
2. Run a test `search_audio` query:
   ```json
   {
     "kind": "sound",
     "query": "soft short button click",
     "limit": 2
   }
   ```
Report the connection status, remaining quota, and the 2 returned tracks with durations and `https://zvukogram.com/zvuk/<id>/` links.

*(With the local bridge, you can also run a free terminal health check: `npx -y github:zvukogramcom/zvukogram-mcp --check`.)*

---

## Step 3. Tools & Sound-Design Workflow (MCP v2.0)

### `search_audio`
Semantic and acoustic search across **72,286** sound effects, **30,649** music tracks, and **4,241** curated directorial music moments. Each result includes `audio_profile`, `mix_hint` (fades, silence trim, gain, EQ pocket, sidechain filter), `category`, `downloads`, `popularity_tier`, and a compact **`quota`** status block (`plan`, `charged`, `source`, `remaining`, `limit`, `max_limit`, `notice`), plus `moment_cue` in `usage="music_moment"` mode. Identical repeats within 5 minutes and empty searches cost **`0` quota** (the 5th identical repeat triggers `duplicate_loop`; follow `quota.notice.action`).

- `kind`: `"sound"` or `"music"`
- `query`: short concrete description of one acoustic image in one language (**3–6 words**, no negations, no mixed languages)
- `limit`: `1..10` (default `3`; gently capped by plan without errors: Guest `3`, Free / Pro `5`, Pro+ / Studio `10`)
- `usage`: `"ambience_bed"`, `"foley_action"`, `"transition"`, `"ui_accent"`, `"music_under_vo"`, `"music_solo"`, `"music_moment"`
- `moment_role` *(optional for `kind="music"` + `usage="music_moment"`)*: `"cliffhanger_cut"`, `"drop_impact"`, `"triumph_reveal"`, `"breakdown_suspense"`, `"intro_hook"`, `"emotional_swell"`, `"outro_resolve"`, `"break_transition"`, `"hero_riff_solo"`, `"intrigue_pulse"`, `"buildup_riser"`, `"calm_breathing"`, `"unexpected_twist"`
- `scene_mood`: `"warm_quiet"`, `"balanced"`, `"energetic_tech"`, `"dark_suspense"`, `"playful"`
- `mix_context`: `"with_vo"` *(default)*, `"promo_short_vo"` *(dynamic Shorts/Reels with `-16 LUFS` VO)*, or `"no_vo_reel"` *(2-Bus Sound Design without VO)*
- `unpitched_only` *(boolean, `kind="sound"`)*: set `true` whenever layering SFX over music to exclude pitched chimes and bells
- `bpm_min`, `bpm_max` *(`30..240`, music)*: tempo range with octave-multiple awareness (`0.5x / 1x / 2x`)
- `min_duration_sec` *(`1..3600`)*: minimum track duration

### `get_download_url` *(MCP v2.0+)*
Generates a short-lived (15 min) signed direct HTTP download URL (`mp3`, `wav`, or `ogg`) for any catalog `site_id` returned by `search_audio` (works with `curl`, `wget`, Python, and `ffmpeg`; supports `HEAD` and HTTP `Range 206`). Available across all tiers within your daily download quota (Guest `5/5`, Free `12/10`, Pro/Pro+/Studio per plan); same-day repeats of `(site_id, format)` cost `0` quota (`repeat_free`).
- `site_id` *(required)*: track ID from `search_audio` (`item.site_id`)
- `format`: `"mp3"` *(default, instant)*, `"wav"`, or `"ogg"`

### `get_access`
Returns plan (`guest` / `free` / `pro` / `pro_plus` / `studio`), `plan_title`, `tariff_mode`, `features`, rate limits, remaining searches (daily & monthly), separate `downloads` quotas across all tiers, and reset times without consuming quota.

### Plans & Fair Quota Limits
| Plan | SFX Search (day / mo) | Music Search (day / mo) | Downloads SFX / Music (day) | Max `limit` | Rate Limit (RPM / burst) |
|---|---:|---:|---:|---:|---:|
| **Guest** (no key) | 75 one-time | 10 one-time | **5 / 5** | 3 | 6 / 4 |
| **Free Account** (API key) | **20 / day** | **5 / day** | **12 / 10** | 5 | 12 / 6 |
| **Pro** (299 ₽/mo) | 150 / 1,500 | 50 / 500 | 150 / 50 | 5 | 20 / 8 |
| **Pro+** (599 ₽/mo) | 500 / 5,000 | 200 / 3,000 | 500 / 200 | 10 | 40 / 12 |
| **Studio** (1,490 ₽/mo) | 2,000 / 30,000 | 1,000 / 15,000 | 2,000 / 1,000 | 10 | 60 / 20 (priority) |

### Built-in Free Prompt: `sound_design_blueprint`
Call `prompts/get` with `name="sound_design_blueprint"` (`style`: `ui_showcase | talking_head | fairytale | promo`, `language`: `ru | en`, `mix_context`: `with_vo | promo_short_vo | no_vo_reel`) for a zero-quota spotting checklist, gesture-to-query table, and FFmpeg mixing formulas.

---

## Step 4. Directorial Music Moments (`usage="music_moment"`)

When a scene calls for a **6–11 second dramatic turn** inside a track (cliffhanger, drop impact, intrigue pulse, rock transition, emotional swell), call:
```json
{
  "kind": "music",
  "usage": "music_moment",
  "query": "powerful rock electric guitar transition",
  "limit": 5
}
```
- Use `moment_cue.ffmpeg_cut` and `moment_cue.ffmpeg_fade` to extract the segment cleanly.
- If `moment_cue.sync_mode == "peak_align"`, place the cut clip at **`T - pre_roll_sec`** so the peak lands exactly on target timestamp `T`.
- If `moment_cue.sync_mode == "bed_loop"`, place it as a smooth rhythmic/atmospheric bed with the provided fade filter.
