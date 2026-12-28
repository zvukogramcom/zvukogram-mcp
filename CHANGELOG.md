# Changelog

All notable changes to the Zvukogram Audio MCP distribution, stdio bridge, skill, and documentation are documented here.

## [2.1.2] - 2026-12-29

### Added
- Added official same-domain PNG `icons` (`512x512` and `192x192` from `https://zvukogram.com/android-chrome-*.png`) to `server.json` (Official MCP Registry schema `2025-12-11`) for UI compatibility and directory completeness scores (including `mcptry.com` `+4` points).

## [2.1.1] - 2026-12-21

### Added & Expanded
- **Major SFX catalog expansion (`72,286` → `83,727` public SFX, `114,376` total audio assets):**
  - Added **+11,441** curated studio & CC0 sound effects across 74 categories (including 8 new studio categories: Close-Mic Foley, Modern UI, Risers & Sweeps, Intros & Outros, Drama & Suspense, 3D Animation & Comedy, Magic & Fairytale, Roomtones & Interiors).
  - Unlocked **2,073** Gemini Real-Ears audited studio master tracks (`v6`–`v9`) for public MCP search with zero duplicates.
  - Added **8,764** curated HQ Freesound CC0 foley/ambience/footsteps/nature/crowd tracks + **202** Stage 3 studio cartoon & close-mic foley + **362** curated studio ElevenLabs tracks with bilingual RU+EN MiniLM & calibrated 8-axis acoustic vectors.
- **Smart Music Markup (`mix_hint.track_edits` across `1,307` top music tracks, search engine `v8.5.2`):**
  - Bar-aligned seamless `loops` (`main_loop`, `short_loop`, `calm_loop`, `4bar`, `8bar`, `16bar`), `intro_hook`, `transition`, `stinger`, `cutdowns` (`15s`/`30s`/`60s`), `sections`, and `camelot` harmonic key.
- Aligned `server.json` description (`<= 100` chars) with Official MCP Registry `2025-12-11` schema and refreshed catalog metrics across all READMEs, setup guides, skills, and plugin manifests.

## [2.1.0] - 2026-12-19

### Added
- **New tool `batch_search_audio(scenes, deduplicate_tracks = true)`** — multi-scene SFX & music search in one MCP call (`Archive Pro`: up to `5` scenes, `Pro+`: up to `8` scenes, `Studio`: up to `20` scenes; `Guest`, `Free`, and base `Pro` return `pro_required` / `batch_requires_pro_plus`).
  - Automatic cross-scene track deduplication (`deduplicate_tracks: true`), `scene_id` / `timestamp_sec` passthrough, single RPM token per batch, 5-minute free repeat caching per scene, and soft `batch_limit_exceeded` truncation without failing the call.
- **New parameter `exclude_ids` on `search_audio`** — skip up to 50 previously returned `site_id` values to fetch fresh alternatives cleanly.
- **2 new free built-in MCP prompts** (in addition to `sound_design_blueprint`):
  - `script_to_audio_plan` (`language`, `mix_context`, `batch_enabled`) — turns a video script/storyboard into a structured scene spotting table and `batch_search_audio` / `search_audio` plan.
  - `video_music_matcher` (`genre`, `language`, `mix_context`) — selects full background beds (`music_under_vo` / `music_solo`) and `6–11s` directorial `music_moment` cues with BPM, headroom, and FFmpeg formulas.
- **`features.max_batch_scenes`** added to `get_access`.
- Synced expanded separate Guest (`50/20` one-time) and Free (`50/20` daily) MCP search & download quotas across all docs, manifests, and skills.

## [2.0.0] - 2026-12-19

### Added
- **New tool `get_download_url(site_id, format = "mp3" | "wav" | "ogg")`** — generates a short-lived (15 min) HMAC-signed direct HTTP download URL (`/index.php?r=mcp/download&token=...`) with `HEAD`, HTTP `Range 206`, and on-demand `wav`/`ogg` conversion.
- **Universal download quotas matching zvukogram.com**: works out of the box for **Guest** (`5` SFX + `5` music/day), **Free Account** (`12` SFX + `10` music/day), **Archive Pro** (`1,000`/day shared), and **Pro / Pro+ / Studio** (`150/50`, `500/200`, `2,000/1,000` per day — tracked independently from MCP searches). Repeating the same `(site_id, format)` on the same day costs `0` quota (`repeat_free`).
- Dedicated download rate-limit bucket so downloading picked tracks right after a batch of searches never collides with search RPM limits.
- `get_access` now returns `downloads` (`daily_limits` / `daily_remaining`) across all tiers (`guest`, `free`, `legacy`, `paid`, `test`).
- Updated `server.json`, `.claude-plugin/`, `README.md`, `README.ru.md`, `docs/setup.md`, `docs/setup.en.md`, and `skills/zvukogram-audio/SKILL.md` to `v2.0.0`.

## [1.9.0] - 2026-12-19

### Added
- Native integration with the live Zvukogram tariff engine (`Pro`, `Pro+`, `Studio`) — independent daily and monthly MCP search counters (`mcp_sound`, `mcp_music`) separated from track download quotas (`sound`, `music`).
- Enriched `get_access` response with `plan_title`, `tariff_mode` (`paid | test | legacy | free | guest`), `monthly`, and separate `downloads` quotas.
- Clean handling of unlimited (`null` / `∞`) and disabled (`0` → `plan_feature_disabled`) plan resources, plus mid-flight plan-switch recovery (`plan_changed` → `action: "retry"`).
- Scope-aware 5-minute deduplication so switching plans or testing tiers never hits stale cached responses.
- Updated `server.json`, `.claude-plugin/`, `README.md`, `README.ru.md`, `docs/setup.md`, `docs/setup.en.md`, and `skills/zvukogram-audio/SKILL.md` to `v1.9.0`.

## [1.8.0] - 2026-12-19

### Added
- Support & documentation for **Zvukogram MCP v1.8.0** multi-tier tariffs (`Guest`, recurring daily `Free` 20 SFX + 5 music/day, `Pro`, `Pro+`, `Studio`).
- Soft per-plan `limit` capping (`Guest: 3`, `Free / Pro: 5`, `Pro+ / Studio: 10`) with zero errors for agents (`quota.max_limit`, `requested_limit`, `effective_limit`).
- `features` block in `get_access` (`max_results_per_search`, `priority_queue`, `extended_mcp`, `agent_download`, `batch_processing`, `higher_rate_limit`) and priority search slot queueing for `Studio`.
- Parallel burst smoothing (queued concurrency slots + server-side ONNX/tokenizer thread-safety fix `v8.4.3`) so 4–6 simultaneous agent calls complete cleanly with zero `busy` or timeout errors.
- Updated `server.json`, `.claude-plugin/`, `README.md`, `README.ru.md`, `docs/setup.md`, `docs/setup.en.md`, and `skills/zvukogram-audio/SKILL.md` to `v1.8.0`.

## [1.7.0] - 2026-12-19

### Added
- Support & documentation for live Zvukogram MCP **v1.7.0** quota & loop-protection features: compact `quota` status in every `search_audio` response, free (`0` quota) identical repeats within 5 minutes and empty searches, `duplicate_loop` guard on the 5th identical repeat, `quota.notice.action` guidance, and rate limits in `get_access`.
- Directory manifests for MCP marketplaces: `smithery.yaml` (Smithery) and `glama.json` (Glama).
- Updated `server.json`, `.claude-plugin/`, `README.md`, `README.ru.md`, `docs/setup.md`, `docs/setup.en.md`, and `skills/zvukogram-audio/SKILL.md` to `v1.7.0`.

## [1.6.0] - 2026-12-18

### Added
- Official public GitHub distribution repository (`zvukogram-mcp`) with zero-dependency Node.js stdio <-> Streamable HTTP bridge (`bin/zvukogram-mcp.js`, runnable via `npx -y github:zvukogramcom/zvukogram-mcp`).
- Bilingual documentation: English `README.md` + `docs/setup.en.md` and Russian `README.ru.md` + `docs/setup.md`.
- Public AI agent skill (`skills/zvukogram-audio/SKILL.md`) covering visual-event spotting, tonal protection (`unpitched_only`), 3 mixing modes (`with_vo`, `promo_short_vo`, `no_vo_reel`), and directorial `music_moment` editing.
- Ready-to-use client configuration templates in `configs/` (Claude Desktop, Antigravity, Cursor, VS Code, Codex, OpenCode, OpenClaw, Gemini CLI) and Claude Code plugin manifests (`.claude-plugin/`).
- Updated `server.json` manifest (`2025-12-11` MCP Registry schema) and automated bridge tests (`test/bridge.test.js`).
- Documentation for MCP v1.6 capabilities: `usage="music_moment"`, `moment_role` (13 directorial roles, 4,241 curated moments with `moment_cue`), `mix_context` (`with_vo`, `promo_short_vo`, `no_vo_reel`), `unpitched_only`, and free `sound_design_blueprint` prompt.

## [1.3.0] - 2026-12-03

### Added
- Public Streamable HTTP endpoint at `https://zvukogram.com/mcp/`.
- Tools `search_audio` (`sound` / `music`, `usage`, `scene_mood`, `bpm_min`, `bpm_max`, `min_duration_sec`) and `get_access`.
- Rich `audio_profile` and `mix_hint` metadata returned per result.
- Guest, Free account, and Pro quota tiers.
