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

## Step 3. Tools & Sound-Design Workflow (MCP v2.1)

### `search_audio`
Semantic and acoustic search across **83,727** sound effects, **30,649** music tracks, and **4,241** curated directorial music moments. Each result includes `audio_profile`, `mix_hint` (fades, silence trim, gain, EQ pocket, sidechain filter — plus **`track_edits`** on **1,307** top music tracks with seamless `4/8/16`-bar loops, `intro_hook`, `transition`, `stinger`, `cutdowns`, and `camelot` key), `category`, `downloads`, `popularity_tier`, and a compact **`quota`** status block (`plan`, `charged`, `source`, `remaining`, `limit`, `max_limit`, `notice`), plus `moment_cue` in `usage="music_moment"` mode. Identical repeats within 5 minutes and empty searches cost **`0` quota** (the 5th identical repeat triggers `duplicate_loop`; follow `quota.notice.action`).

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
- `exclude_ids` *(MCP v2.1+, up to 50 integers)*: exclude previously returned `site_id` values to get fresh alternatives

### `batch_search_audio` *(MCP v2.1+, Pro+ / Studio / Archive Pro)*
Multi-scene SFX & music search in one MCP call (`scenes`: `1..20` search objects with optional `scene_id` and `timestamp_sec`, plus `deduplicate_tracks: true` by default to prevent repeating the same `site_id` across scenes).
- Check `get_access.features.max_batch_scenes` (**Pro+** up to `8`, **Studio** up to `20`, **Archive Pro** up to `5`). Scenes beyond the plan cap are softly returned as `batch_limit_exceeded` (`charged: 0`).
- Uses only `1` RPM token per batch; quota is charged per non-empty non-cached scene (5-minute repeats are free). On Guest, Free, and base Pro use `search_audio`.

### `get_download_url` *(MCP v2.0+)*
Generates a short-lived (15 min) signed direct HTTP download URL (`mp3` default, `wav`, or `ogg`) for a `site_id` returned by `search_audio` (works with `curl`, `wget`, Python, and `ffmpeg`; supports `HEAD` and HTTP `Range 206`).
- Show candidates with `page_url` first (or pick final tracks during automated editing) and request direct download URLs **only for chosen files**.
- Quota is charged when the link is issued, even if the file is not fetched afterwards. Repeating the same `(site_id, format)` until midnight MSK is free (`repeat_free`); a different format counts separately.
- For Guest and Free accounts, MCP download quotas are tracked separately from the website. On paid plans, website and agent share the plan's download quota (separate from MCP search quota).

### `get_access`
Returns plan, features, rate limits, and remaining quotas without consuming quota. Before issuing download URLs, check `downloads.remaining` (fallback: `downloads.daily_remaining`) and `downloads.monthly_remaining` if present. If `downloads.period` is `"once"`, the allowance does not reset at midnight. `null` limit means unlimited; `0` remaining means exhausted.

### Plans & Fair Quota Limits
Paired numbers mean **per day / per subscription month** (daily quotas reset at `00:00 MSK`). Always rely on live `get_access` balances for the current user.

| Plan | SFX Search | Music Search | SFX Downloads | Music Downloads | Max `limit` | Rate Limit (RPM / burst) |
|---|---:|---:|---:|---:|---:|---:|
| **Guest** (no key) | 50 one-time | 20 one-time | 50 one-time | 20 one-time | 3 | 6 / 4 |
| **Free Account** (API key) | **50 / day** | **20 / day** | **50 / day** | **20 / day** | 5 | 12 / 6 |
| **Pro** (299 ₽/mo) | 150 / 1,500 | 50 / 500 | 150 / 1,500 | 50 / 500 | 5 | 20 / 8 |
| **Pro+** (599 ₽/mo) | 500 / 5,000 | 200 / 3,000 | 500 / 5,000 | 150 / 2,000 | 10 | 40 / 12 |
| **Studio** (1,490 ₽/mo) | 2,000 / 30,000 | 1,000 / 15,000 | 1,500 / 15,000 | 500 / 5,000 | 10 | 60 / 20 (priority) |

- On Archive Pro (`downloads.shared_with_search: true`), searches and downloads share one daily quota per section (`1,000/day`). Rate limits for search and download URLs are enforced independently.
- If a Guest runs out of searches (`reason=guest_limit`) or downloads (`code=trial_limit`, `reason=guest_download_limit`), suggest connecting a Free Account API key (no need to wait for midnight).

### Built-in Free Prompts (`prompts/get`, 0 quota)
- **`sound_design_blueprint`** (`style`: `ui_showcase | talking_head | fairytale | promo`, `language`: `ru | en`, `mix_context`: `with_vo | promo_short_vo | no_vo_reel`) — spotting checklist, gesture-to-query table, and FFmpeg mixing formulas.
- **`script_to_audio_plan`** *(MCP v2.1+)* (`language`: `ru | en`, `mix_context`, `batch_enabled`: `yes | no`) — converts a video script/storyboard into a cue sheet and `batch_search_audio` / `search_audio` plan.
- **`video_music_matcher`** *(MCP v2.1+)* (`genre`, `language`: `ru | en`, `mix_context`) — selects full background beds and `6–11s` directorial `music_moment` cues with BPM, headroom, and FFmpeg formulas.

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
