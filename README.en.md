# Zvukogram Audio MCP

**Semantic & acoustic search across 83,700+ sound effects, 30,600+ background music tracks (114,000+ audio assets), and 4,200+ directorial music moments — built for AI video editors and sound-design agents.**

[Русская версия (README.md)](./README.md) · [Live Showcase & Docs](https://zvukogram.com/mcp/) · [Agent Setup (EN)](./docs/setup.en.md) · [Agent Setup (RU)](./docs/setup.md) · [Agent Skill](./skills/zvukogram-audio/SKILL.md)

---

## How Zvukogram MCP Search Works (Video, 85s)

[![Digital Audio Fingerprint — How Zvukogram MCP Searches Sound](https://zvukogram.com/assets/mcp/media/00_mcp_search_explainer.webp)](https://zvukogram.com/assets/mcp/media/00_mcp_search_explainer.mp4)

> ▶ **[Watch HD MP4](https://zvukogram.com/assets/mcp/media/00_mcp_search_explainer.mp4)** · **[Watch with interactive track cue timestamps on zvukogram.com/mcp/#examples](https://zvukogram.com/mcp/#examples)**
>
> Explains the 3-layer acoustic fingerprint (`LAION-CLAP 512D + MiniLM 384D + 8 perceptual axes`), `Anti-Harshness Gate`, and live track auditions (`#73722`, `#102977`, `#91661`). Scored 100% via Zvukogram MCP.

---

## Why Zvukogram Audio MCP?

- **Hosted Streamable HTTP (`https://zvukogram.com/mcp/`)** — connect in one command or JSON snippet with zero local setup.
- **Guest access out of the box** — no API key required to try (`50` SFX + `20` music trial searches and `50` SFX + `20` music trial downloads); add an optional key from [zvukogram.com/profile](https://zvukogram.com/profile/) for daily Free (`50/20`) or Pro / Pro+ / Studio quotas.
- **Built for real video mixes, not just filename search** — every result includes `audio_profile` (acoustic traits, `is_pitched`, `sfx_headroom`), `mix_hint` (silence trim `trim_lead_ms`, peak alignment `peak_offset_ms`, vocal-pocket EQ, sidechain filters, gain bounds), `category`, `downloads`, and `popularity_tier`.
- **Directorial Music Moments (`usage="music_moment"`) & Smart Music Markup (`mix_hint.track_edits`)** — find exact **6–11s dramatic turns** inside full tracks (cliffhanger cut, drop impact, intrigue pulse, rock transition, triumphant reveal), plus bar-aligned smart edit points across **1,307 top music tracks**: seamless `4bar`/`8bar`/`16bar`/`main_loop`/`calm_loop`, `intro_hook`, `transition`, `stinger`, `cutdowns`, and `camelot` harmonic key.
- **Zero-dependency `stdio` bridge included** — for Claude Desktop or any `stdio`-only MCP client, run directly from GitHub with `npx -y github:zvukogramcom/zvukogram-mcp` (Node.js ≥ 18).
- **Drop-in Agent Skill (`SKILL.md`)** — teaches AI agents visual-event spotting, tonal-clash prevention (`unpitched_only: true`), and 3 proven FFmpeg mixing architectures (`with_vo`, `promo_short_vo`, `no_vo_reel`).

---

## Quick Start

### Option 1: Direct Streamable HTTP (Recommended)

Works natively in **Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**, **Windsurf**, **VS Code / GitHub Copilot**, **OpenClaw**, **OpenCode**, **Gemini CLI**, **Kimi Code**, **Cline**, **Roo Code**, **Zed**, **n8n**, and **Make**.

#### Claude Code
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/
```
With an optional API key:
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/ --header "X-API-Key: YOUR_KEY"
```

#### OpenAI Codex
```bash
codex mcp add zvukogram --url https://zvukogram.com/mcp/
```

#### Google Antigravity (`~/.gemini/config/mcp_config.json`)
```json
{
  "mcpServers": {
    "zvukogram": {
      "serverUrl": "https://zvukogram.com/mcp/"
    }
  }
}
```

#### Cursor / Windsurf / Cline / Roo Code (`.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "zvukogram": {
      "url": "https://zvukogram.com/mcp/"
    }
  }
}
```

#### VS Code / GitHub Copilot (`.vscode/mcp.json`)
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

> Ready-to-copy config files for every client (including OpenCode, OpenClaw, Gemini CLI, and Codex TOML) are in [`configs/`](./configs/) and [`docs/setup.en.md`](./docs/setup.en.md).

---

### Option 2: Zero-Dependency `stdio` Bridge (Claude Desktop & stdio-only clients)

If your MCP client only supports local `stdio` servers (e.g. Claude Desktop), run the official bridge directly from GitHub via `npx` (requires **Node.js ≥ 18**, **0 npm dependencies**):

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

*(Leave `ZVUKOGRAM_API_KEY` empty for guest mode, or set your key from [zvukogram.com/profile](https://zvukogram.com/profile/).)*

Or clone locally and run with `node`:
```bash
git clone https://github.com/zvukogramcom/zvukogram-mcp.git
cd zvukogram-mcp
npm run check   # Free health & quota check (0 quota consumed)
```

---

### Option 3: Let Your AI Agent Install It Automatically

Hand your coding agent one of the setup guides:
- English: `https://raw.githubusercontent.com/zvukogramcom/zvukogram-mcp/main/docs/setup.en.md`
- Russian: `https://raw.githubusercontent.com/zvukogramcom/zvukogram-mcp/main/docs/setup.md` (mirror of `https://zvukogram.com/assets/mcp/setup.md`)

And optionally install the sound-design skill [`skills/zvukogram-audio/SKILL.md`](./skills/zvukogram-audio/SKILL.md) (or add this repository as a Claude Code plugin via `.claude-plugin/`).

---

## Tools & Built-in Prompts

### 1. `search_audio`

Semantic & acoustic search across **83,727** sound effects (including **2,073** Real-Ears audited studio masters and curated CC0 foley/ambience), **30,649** music tracks (**1,307** with smart `track_edits` loops & cues), and **4,241** curated directorial music moments.

| Parameter | Type | Description |
|---|---|---|
| `kind` *(required)* | `"sound"` \| `"music"` | Sound effects (`sound`) or background music / music moments (`music`). |
| `query` *(required)* | `string` (1–400 chars) | Short concrete description of one acoustic image (**3–6 words** in a single language, no negations). Works in both Russian and English. |
| `limit` | `integer` (`1..10`, default `3`) | Number of results to return (gently capped by plan without errors: Guest `3`, Free / Pro `5`, Pro+ / Studio `10`). |
| `usage` | `enum` | Role in the edit: `ambience_bed`, `foley_action`, `transition`, `ui_accent`, `music_under_vo`, `music_solo`, **`music_moment`**. |
| `moment_role` | `enum` | Optional editorial role for `kind="music"` + `usage="music_moment"`: `cliffhanger_cut`, `drop_impact`, `triumph_reveal`, `breakdown_suspense`, `intro_hook`, `emotional_swell`, `outro_resolve`, `break_transition`, `hero_riff_solo`, `intrigue_pulse`, `buildup_riser`, `calm_breathing`, `unexpected_twist`. |
| `scene_mood` | `enum` | Scene mood: `warm_quiet`, `balanced`, `energetic_tech`, `dark_suspense`, `playful`. |
| `mix_context` | `enum` | Mixing context: `with_vo` *(default)*, `promo_short_vo` *(dynamic Shorts/Reels with `-16 LUFS` VO)*, `no_vo_reel` *(2-Bus voiceless motion reel)*. |
| `unpitched_only` | `boolean` | For `kind="sound"`: exclude tonal chimes/bells/alerts so only dry non-tonal foley safe over background music is returned. |
| `bpm_min`, `bpm_max` | `integer` (`30..240`) | Tempo range for music (automatically accounts for `0.5× / 1× / 2×` octave multiples). |
| `min_duration_sec` | `number` (`1..3600`) | Minimum duration in seconds. |
| `exclude_ids` *(v2.1+)* | `integer[]` (up to `50`) | Skip previously returned `site_id` values to fetch fresh alternatives cleanly. |

### 2. `batch_search_audio` *(MCP v2.1+, Pro+ / Studio / Archive Pro)*

Search SFX and music for **up to 20 scenes in a single MCP call** (consumes only `1` RPM rate-limit token per batch; quota is charged per non-empty non-cached scene; identical scene repeats within 5 minutes cost `0` quota).

| Parameter | Type | Description |
|---|---|---|
| `scenes` *(required)* | `object[]` (`1..20`) | Array of scene search items with all `search_audio` parameters plus optional `scene_id` and `timestamp_sec` echoed back in results. |
| `deduplicate_tracks` | `boolean` (default `true`) | Automatically excludes already-picked `site_id` values from subsequent scenes in the same batch so identical transitions never repeat the same sample. |

- Per-plan batch cap (`get_access.features.max_batch_scenes`): **Pro+** up to `8` scenes, **Studio** up to `20` scenes, **Archive Pro** up to `5` scenes. Excess scenes are returned softly with `status: "batch_limit_exceeded"` (`charged: 0`). Guest, Free, and base Pro use `search_audio` sequentially.

### 3. `get_download_url` *(MCP v2.0+)*

Generate a short-lived (**15 min**) HMAC-signed direct HTTP download URL (`mp3`, `wav`, or `ogg`) for any catalog track returned by `search_audio` — works directly with `curl`, `wget`, Python, Node, and `ffmpeg` (supports `HEAD` and HTTP `Range 206`).

| Parameter | Type | Description |
|---|---|---|
| `site_id` *(required)* | `integer` (`>= 1`) | Catalog track ID from `search_audio` (`item.site_id`). |
| `format` | `"mp3"` \| `"wav"` \| `"ogg"` | Audio format (`"mp3"` default, instant; `"wav"` and `"ogg"` prepared on demand). |

- Works within your tier's download quota (**Guest**: `50` SFX + `20` music one-time, separate from site; **Free**: `50` SFX + `20` music/day, separate from site; **Pro / Pro+ / Studio**: shared daily & monthly download quotas with the site, separate from MCP searches). Quota is charged when the link is issued; repeating the same `(site_id, format)` until midnight MSK costs **`0` quota** (`repeat_free`). Request direct URLs only for final picked tracks.

### 4. `get_access`

Free (`0` quota) check returning your active tier (`guest` / `free` / `pro` / `pro_plus` / `studio`), `plan_title`, `tariff_mode`, `features` (including `max_results_per_search` and `max_batch_scenes`), rate limits, daily & monthly search quotas, separate `downloads` quotas across all tiers, and reset timestamps. *(In MCP v2.0+, `search_audio` also returns a compact `quota` status block; identical repeats within 5 minutes and empty searches cost `0` quota, while a 5th identical repeat triggers `duplicate_loop`.)*

### 5. Built-in Free Prompts (`prompts/get`, 0 quota)

- **`sound_design_blueprint`** (`style`: `ui_showcase | talking_head | fairytale | promo`, `language`: `ru | en`, `mix_context`: `with_vo | promo_short_vo | no_vo_reel`) — full spotting checklist, gesture-to-query mapping table, and FFmpeg mixing formulas.
- **`script_to_audio_plan`** *(v2.1+)* (`language`: `ru | en`, `mix_context`, `batch_enabled`: `yes | no`) — converts a video script or storyboard into a structured cue sheet and `batch_search_audio` / `search_audio` workflow.
- **`video_music_matcher`** *(v2.1+)* (`genre`, `language`: `ru | en`, `mix_context`) — step-by-step workflow for picking full background beds and `6–11s` directorial `music_moment` cuts with BPM, headroom, and FFmpeg formulas.

---

## Example: Finding a Directorial Music Moment

```json
{
  "kind": "music",
  "usage": "music_moment",
  "query": "powerful rock electric guitar transition",
  "limit": 5
}
```

Each returned moment includes a `moment_cue` object with:
- `moment_quality` (`8–9` = top curated moments), `instruments_heard_ru`, and `narrative_ru`
- Ready-to-run `ffmpeg_cut` (`-ss segment_start_sec -t clip_dur_sec`) and `ffmpeg_fade`
- `sync_mode`: `"peak_align"` (place the cut clip at `T - pre_roll_sec` so the hit lands on exact frame `T`) or `"bed_loop"`

---

## Live Showcase (100% Scored via Zvukogram MCP)

Watch 7 full multi-genre video demos with clickable track timestamps on **[zvukogram.com/mcp/#examples](https://zvukogram.com/mcp/#examples)**:

| # | Demo Video | Genre | Length | Music Track (Live MCP) | SFX Cues |
|---|---|---|---|---|---:|
| 0 | **Digital Fingerprint — How MCP Search Works** | Product Explainer | 85s | [#102977](https://zvukogram.com/zvuk/102977/) + [#91661](https://zvukogram.com/zvuk/91661/) + [#98595](https://zvukogram.com/zvuk/98595/) | 32 |
| 1 | Nova Cluster 4.0 | Hi-Tech Launch | 21s | [#98636](https://zvukogram.com/zvuk/98636/) (107 BPM) | 8 |
| 2 | Sosny Residence | Premium Real Estate | 70s | [#149077](https://zvukogram.com/zvuk/149077/) (73 BPM) | 10 |
| 3 | Inflation & Compound Interest | YouTube Explainer | 61s | [#96790](https://zvukogram.com/zvuk/96790/) (100 BPM) | 7 |
| 4 | Morning at a Small Coffee Shop | Cozy Lifestyle | 65s | [#99438](https://zvukogram.com/zvuk/99438/) (98 BPM) | 16 |
| 5 | Why Do Cats Always Land on Their Feet? | Animated Science | 58s | [#144549](https://zvukogram.com/zvuk/144549/) (80 BPM) | 13 |
| 6 | The Lighthouse Case #7 | True Crime / Mystery | 62s | [#147523](https://zvukogram.com/zvuk/147523/) (82 BPM) | 12 |

---

## Repository Layout

```text
├── bin/zvukogram-mcp.js           # Zero-dep Node.js stdio <-> Streamable HTTP bridge (+ --check)
├── configs/                       # Drop-in config templates for 8+ MCP clients
├── docs/
│   ├── setup.en.md                # Agent-ready setup & workflow guide (EN)
│   └── setup.md                   # Agent-ready setup & workflow guide (RU)
├── skills/zvukogram-audio/
│   └── SKILL.md                   # AI agent sound-design spotting & mixing skill
├── .claude-plugin/                # Claude Code plugin & marketplace manifests
├── .mcp.json                      # Drop-in remote MCP configuration
├── server.json                    # Official MCP Registry manifest (schema 2025-12-11)
└── test/bridge.test.js            # Automated unit + optional live endpoint tests
```

---

## Development & Testing

```bash
# Run offline unit tests (framing, CLI args, SSE parsing, mock HTTP server)
npm test

# Run free live connectivity check against https://zvukogram.com/mcp/ (0 quota)
npm run check

# Run full test suite including live handshake
npm run test:live
```

---

## Quotas & Pricing

| Tier | SFX Search | Music Search | SFX Downloads | Music Downloads | Max `limit` | Batch scenes | Rate Limit (RPM / burst) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Guest** (no key) | 50 one-time | 20 one-time | 50 one-time | 20 one-time | 3 | — | 6 / 4 |
| **Free Account** ([API key](https://zvukogram.com/profile/)) | **50 / day** | **20 / day** | **50 / day** | **20 / day** | 5 | — | 12 / 6 |
| **Pro** ([299 ₽/mo](https://zvukogram.com/index.php?r=kassaV2/pro)) | 150 / 1,500 | 50 / 500 | 150 / 1,500 | 50 / 500 | 5 | — *(Archive: 5)* | 20 / 8 |
| **Pro+** ([599 ₽/mo](https://zvukogram.com/index.php?r=kassaV2/pro)) | 500 / 5,000 | 200 / 3,000 | 500 / 5,000 | 150 / 2,000 | 10 | **8** | 40 / 12 |
| **Studio** ([1,490 ₽/mo](https://zvukogram.com/index.php?r=kassaV2/pro)) | 2,000 / 30,000 | 1,000 / 15,000 | 1,500 / 15,000 | 500 / 5,000 | 10 | **20** | 60 / 20 (priority) |

- Paired numbers mean **per day / per subscription month** (daily resets at `00:00 MSK`). Always rely on `get_access` for the user's live balances (`downloads.remaining`, `downloads.monthly_remaining`, `downloads.period`).
- Identical search repeats within 5 minutes, empty results, server errors, and same-day repeat downloads (`site_id + format`) cost **`0` quota**.
- Parallel agent tool-call batches are queued smoothly without `busy` errors; downloads use an independent rate-limit bucket from search.

---

## License

MIT © [Zvukogram](https://zvukogram.com)
