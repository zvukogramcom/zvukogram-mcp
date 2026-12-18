# Changelog

All notable changes to the Zvukogram Audio MCP distribution, stdio bridge, skill, and documentation are documented here.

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
