---
name: zvukogram-audio
description: Semantic & acoustic search for sound effects (SFX), background music, and 6-11s directorial music moments via the official Zvukogram Audio MCP (https://zvukogram.com/mcp/), plus video spotting and FFmpeg mixing rules for voiceover edits, Shorts/Reels, and voiceless motion reels.
---

# Zvukogram Audio — AI Video Sound Design Skill

Use this skill whenever you need to find sound effects (SFX), background music, or dramatic music moments and mix them cleanly into a video edit using the **Zvukogram Audio MCP** (`https://zvukogram.com/mcp/`).

## 1. Available MCP Tools & Prompts

- **`get_access`** *(0 quota)* — check current plan (`guest` / `free` / `pro` / `pro_plus` / `studio`), `plan_title`, `tariff_mode`, `features` (`max_results_per_search`, `max_batch_scenes`, `priority_queue`), rate limits, remaining searches (daily & monthly), and separate `downloads` quotas across all tiers.
- **`batch_search_audio`** *(MCP v2.1+, Pro+ `8` / Studio `20` / Archive Pro `5` scenes)* — search SFX & music for multiple scenes in a single MCP call (`scenes[]` with optional `scene_id` / `timestamp_sec`, `deduplicate_tracks: true` default so identical transitions never duplicate the same `site_id`, `1` RPM token per batch, 5-min free repeats, soft `batch_limit_exceeded`).
- **`get_download_url`** *(MCP v2.0+)* — get a 15-min signed direct download URL (`site_id`, `format`: `"mp3"` | `"wav"` | `"ogg"`) **only for final picked tracks** (quota is charged on URL issuance). Works on all tiers: Guest `50/20` one-time (separate from site), Free `50/20` daily (separate from site), Pro/Pro+/Studio per plan; same-day repeats (`site_id + format`) cost `0` quota (`repeat_free`). Check `downloads.remaining` / `downloads.daily_remaining` / `downloads.monthly_remaining` via `get_access`.
- **Quota hygiene (MCP v2.0+):** reuse returned items; identical repeats within 5 minutes and empty searches cost `0` quota (5th identical repeat triggers `duplicate_loop`); `limit` is gently capped by plan (Guest `3`, Free/Pro `5`, Pro+/Studio `10`); always follow `quota.notice.action`.
- **`search_audio`** — search **83,700+ SFX** (`83,727` incl. `2,073` Real-Ears audited studio masters & curated CC0 foley), **30,600+ music tracks** (`1,307` with bar-aligned `mix_hint.track_edits`: `loops`, `intro_hook`, `transition`, `stinger`, `cutdowns`, `camelot`), and **4,200+ curated directorial music moments**.
  - `kind`: `"sound"` or `"music"`
  - `query`: **3–6 concrete words in a single language** describing one acoustic image. Do not mix languages or use negations (e.g., avoid `"no hiss"`).
  - `limit`: `1..10` (default `3`; softly capped by plan: Guest `3`, Free/Pro `5`, Pro+/Studio `10`).
  - `usage`: `"ambience_bed"`, `"foley_action"`, `"transition"`, `"ui_accent"`, `"music_under_vo"`, `"music_solo"`, or `"music_moment"` (for 6–11s dramatic cuts inside tracks).
  - `moment_role` *(optional for `kind="music"` + `usage="music_moment"`)*: `"cliffhanger_cut"`, `"drop_impact"`, `"triumph_reveal"`, `"breakdown_suspense"`, `"intro_hook"`, `"emotional_swell"`, `"outro_resolve"`, `"break_transition"`, `"hero_riff_solo"`, `"intrigue_pulse"`, `"buildup_riser"`, `"calm_breathing"`, `"unexpected_twist"`.
  - `scene_mood`: `"warm_quiet"`, `"balanced"`, `"energetic_tech"`, `"dark_suspense"`, `"playful"`.
  - `mix_context`:
    - `"with_vo"` *(default)* — calm talking-head / YouTube explainer with voiceover.
    - `"promo_short_vo"` — dynamic Shorts / Reels / launch promo with voiceover (`-16 LUFS` VO anchor, punchy peak-calibrated SFX, spacious music with tail bloom in VO pauses).
    - `"no_vo_reel"` — voiceless motion reel / product promo (2-Bus Sound Design: `music_bus` + `sfx_bus` with SFX-driven sidechain ducking).
  - `unpitched_only` *(boolean, for `kind="sound"`)*: **always set `true` when layering SFX over background music** to exclude tonal chimes, bells, and alerts.
  - `bpm_min`, `bpm_max` *(music, `30..240`)*: tempo range (automatically accounts for `0.5x / 1x / 2x` octave multiples).
  - `min_duration_sec` *(`1..3600`)*: minimum audio duration in seconds.
  - `exclude_ids` *(MCP v2.1+, up to 50 integers)*: skip previously returned `site_id` values to fetch fresh alternatives cleanly.
- **Built-in free prompts (`prompts/get`, 0 quota):**
  - `sound_design_blueprint` (`style`, `language`, `mix_context`) — full spotting & mixing checklist.
  - `script_to_audio_plan` *(v2.1+)* (`language`, `mix_context`, `batch_enabled`) — script-to-cue-sheet & batch search blueprint.
  - `video_music_matcher` *(v2.1+)* (`genre`, `language`, `mix_context`) — background bed + `6–11s` `music_moment` selection workflow.

---

## 2. Core Sound-Design Rules

### Rule 1 — Visual-Event Spotting Before Searching (SSOT)
Inspect the timeline, animation code, or storyboard **before** calling `search_audio`. List every distinct visual event with exact timestamps: card reveals, cursor clicks, typing bursts, highlighter strokes, stamps/hits, scene wipes, background transitions.
- Never replace tangible foley (typing, marker stroke, paper, slide) with a repetitive machine-gun stream of identical UI clicks.

| Visual Event | `usage` | `scene_mood` | Example `query` (EN / RU) |
|---|---|---|---|
| Keyboard typing / terminal | `foley_action` | `warm_quiet` | `soft laptop keyboard typing` / `мягкое печатание на клавиатуре ноутбука` |
| Highlighter / pen stroke | `foley_action` | `balanced` | `felt tip highlighter marker stroke` / `подчёркивание маркером по бумаге` |
| Card reveal / swipe / wipe | `transition` | `energetic_tech` | `short soft fabric whoosh swipe` / `короткий мягкий тканевый свуш` |
| Micro UI focus switch (`<= 80ms`) | `ui_accent` | `energetic_tech` | `dry tactile minimal ui click` / `сухой тактильный клик кнопки интерфейса` |
| Stamp / heavy title impact | `foley_action` | `energetic_tech` | `deep cinematic sub bass boom impact` / `глубокий кинематографический басовый удар бум` |
| Scene room tone / nature bed | `ambience_bed` | `warm_quiet` | `gentle rain outside window` / `тихий спокойный дождь за окном` |
| Music bed under voiceover | `music_under_vo` | scene-matched | `calm modern corporate underscore` / `спокойный современный корпоративный фон` |
| 6–11s dramatic music turn | `music_moment` | scene-matched | `powerful rock electric guitar transition` / `мощный рок переход с электрогитарой в финале` |

### Rule 2 — No Pitched Chimes Over Music
When placing SFX on top of background music:
1. Pass `unpitched_only: true`.
2. Verify `audio_profile.is_pitched == false` and `mix_hint.music_bed_safe == true` (skip items with `tonal_warning`).
3. Prefer dry, non-tonal foley (wood, paper, fabric whoosh, sub-bass thud, dry mechanical click).

### Rule 3 — Prefer Proven Catalog Items & Check Category
- Prefer items with `popularity_tier: "hit"` or `"proven"` (`downloads >= 30`) over `"new"` (`downloads < 15`) when results are otherwise equal.
- Always check `category` to avoid homonym mismatches.
- Always audition the selected SFX bus and final master before delivery — replace any sound with unwanted whistles, clipping, or tonal clashes.

---

## 3. Mixing Modes

### A. Calm Voiceover (`mix_context="with_vo"`)
- Respect `mix_hint.min_gap_sec`: macro SFX `>= 2.2s` apart; `micro_ui` (`<= 80ms`) `>= 0.55s` apart (max 4 in a burst).
- Keep SFX gain boost `<= +8.0 dB` (`max_safe_gain_db`), trim `trim_lead_ms`, and align attacks using `align_anchor` / `peak_offset_ms`.
- For `music_under_vo`, apply `start_at_sec`, `recommended_gain_under_vo_db`, `vocal_pocket_eq` (`1.8 kHz -4.0 dB`), and `sidechain_filter` (`ratio=4.5:1`).

### B. Dynamic Shorts / Reels with Voiceover (`mix_context="promo_short_vo"`)
- Normalize the voiceover bus first to **`-16.0 LUFS`**.
- Pick spacious music (`audio_profile.sfx_headroom == "spacious"`), apply `vocal_pocket_eq` + VO sidechain ducking, and allow **`+2.5..+3.5 dB` tail bloom** only in VO pauses / outro.
- Calibrate SFX by measured peak (`target_peak_dbfs` / `peak_gain_offset_db`), not calm talking-head RMS:
  - Impact / stamp (layer dry click + sub-thud for phone speakers): **`-8..-10 dBFS`**
  - Whoosh / transition: **`-10..-12 dBFS`**
  - Foley (typing, marker): **`-13..-15 dBFS`**
  - Micro UI click (light stereo pan `-0.25..+0.25`): **`-18..-22 dBFS`**
- Master with linear gain to `-14 LUFS` + transparent limiter (`-2.0 dBFS` before AAC) or `loudnorm` with `LRA=11` (avoid crushing transients with `LRA=7`).

### C. Voiceless Motion Reel (`mix_context="no_vo_reel"`, 2-Bus Sound Design)
- Select spacious music (`sfx_headroom: "spacious"` / `"balanced"`), level `music_bus` to **`-22.5 LUFS`**, add `sfx_pocket_eq` (`2.2 kHz -3.5 dB`, `4.8 kHz -2.5 dB`), and duck music via `sfx_sidechain_filter` triggered by `sfx_bus`.
- Calibrate SFX peaks (`sub_hit` `-1.5`, `stamp` `-3.5`, `whoosh` `-4.5`, `typing/paper` `-5.5`, `ui_click` `-6.5`, `cascade_tick >= 0.12s` `-9.0 dBFS` with stereo pan).
- Verify audibility delta `SFX_peak - Music_ducked_RMS >= +6.0 dB` (`>= +3.5 dB` for soft cascades) and final AAC True Peak **`<= -1.2 dBTP`** inside the rendered MP4.

---

## 4. Directorial Music Moments (`usage="music_moment"`)

Use `kind="music"`, `usage="music_moment"` when you need a **6–11 second dramatic cue** (plot twist, intrigue, cliffhanger stop, rock transition, triumphant reveal) rather than a full background bed:
- **Query formula (3–6 words):** `[emotion/vibe] + [dramatic action] + [instrument/genre]`.
- Omit `moment_role` for broad narrative queries so multi-channel search selects the best dramatic device; pass `moment_role` when you need a specific editorial technique (`cliffhanger_cut`, `drop_impact`, `triumph_reveal`, `breakdown_suspense`, `intro_hook`, `emotional_swell`, `outro_resolve`).
- Cut using `moment_cue.ffmpeg_cut` (`-ss segment_start_sec -t clip_dur_sec`) and apply `moment_cue.ffmpeg_fade`.
- Placement (`moment_cue.sync_mode`):
  - **`"peak_align"`**: to land the peak/hit/cut at exact timestamp `T`, start the cut clip at **`T - pre_roll_sec`**.
  - **`"bed_loop"`**: place as a smooth atmospheric/rhythmic bed with `ffmpeg_fade`.
- **Smart Track Edits (`track_edits` on 1,300+ top tracks):** both regular `kind="music"` results (`mix_hint.track_edits`) and `music_moment` results (`moment_cue.track_edits`) attach pre-computed structural timestamps for the same track (`loops`: `main_loop` / `short_loop` / `calm_loop` / `4bar` / `8bar` / `16bar` with `xfade_ms` & `ffmpeg_cut`; `intro_hook`; `transition`; `stinger`; `cutdowns` `15s/30s/60s`; `sections`; plus `audio_profile.camelot`). To search directly for seamless loops, use `usage="music_moment"` with loop terms (`"seamless 8-bar electronic loop"`, `"calm 4-bar loop under voiceover"`).

---

## 5. Attribution & Reporting

In your edit summary or timeline notes, record each chosen track's `site_id`, title, duration, and canonical Zvukogram page link (`https://zvukogram.com/zvuk/<site_id>/`).
