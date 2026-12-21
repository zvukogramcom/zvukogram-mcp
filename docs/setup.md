# Звукограм MCP — инструкция по подключению для AI-агентов

Этот файл предназначен для AI-агентов (Claude Code, OpenAI Codex, Google Antigravity, OpenClaw, Kimi Code, Cursor, Windsurf, OpenCode, VS Code, Cline, Gemini CLI и др.). Если пользователь передал тебе этот файл или ссылку на него — подключи удалённый MCP-сервер Звукограма в текущую среду и проверь соединение.

> Официальные зеркала этой инструкции:
> - Сайт: `https://zvukogram.com/assets/mcp/setup.md`
> - GitHub: `https://raw.githubusercontent.com/zvukogramcom/zvukogram-mcp/main/docs/setup.md`
> - English version: [`docs/setup.en.md`](./setup.en.md)

## Параметры сервера

- **Название сервера:** `zvukogram`
- **URL (Streamable HTTP):** `https://zvukogram.com/mcp/`
- **Транспорт:** `Streamable HTTP` (стандартный MCP поверх HTTP; для большинства современных клиентов локальный прокси и `npx` не нужны)
- **Локальный `stdio`-бридж (если клиент поддерживает только `stdio`):** `npx -y github:zvukogramcom/zvukogram-mcp` (Node.js ≥ 18, 0 зависимостей)
- **Авторизация:**
  - Для пробного поиска ключ **не нужен** (гостевой режим работает сразу).
  - Если пользователь передал API-ключ из `https://zvukogram.com/profile/`, передавай его в заголовке `X-API-Key: <KEY>` или `Authorization: Bearer <KEY>` (для `stdio`-бриджа — через переменную окружения `ZVUKOGRAM_API_KEY`).
  - **Важно:** никогда не коммить API-ключ в git-репозиторий и не затирай существующие серверы в конфиге пользователя — только аккуратно добавляй запись `zvukogram`.
- **Манифест сервера:** `https://zvukogram.com/mcp/server.json`

---

## Шаг 1. Определи свою среду и подключи сервер

Выбери раздел для своей среды (харнесса). Если у пользователя уже есть файл конфигурации — **объедини (merge)** секцию `zvukogram` с существующими серверами, не удаляя остальные.

### Claude Code
Выполни в терминале:
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/
claude mcp get zvukogram
```
Если пользователь дал API-ключ:
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/ --header "X-API-Key: <KEY>"
```

### OpenAI Codex (CLI / IDE / App)
Выполни в терминале:
```bash
codex mcp add zvukogram --url https://zvukogram.com/mcp/
codex mcp list
```
Или добавь секцию в `~/.codex/config.toml` (либо `.codex/config.toml` в проекте):
```toml
[mcp_servers.zvukogram]
url = "https://zvukogram.com/mcp/"
# Опционально, если есть ключ аккаунта или Pro:
# bearer_token_env_var = "ZVUKOGRAM_API_KEY"
```

### Google Antigravity
Добавь запись `zvukogram` в `mcpServers` файла конфигурации:
- **Глобально:** `~/.gemini/config/mcp_config.json` (на Windows: `C:\Users\<USER>\.gemini\config\mcp_config.json`)
- **Только для проекта:** `<workspace>/.agents/mcp_config.json`

```json
{
  "mcpServers": {
    "zvukogram": {
      "serverUrl": "https://zvukogram.com/mcp/"
    }
  }
}
```
Если пользователь дал API-ключ, добавь внутрь `zvukogram`:
```json
"headers": {
  "X-API-Key": "<KEY>"
}
```
После сохранения подскажи пользователю обновить список MCP-серверов (**MCP Servers → Manage MCP Servers → Refresh**), если инструменты не подхватились автоматически.

### OpenClaw
Выполни в терминале:
```bash
openclaw mcp add zvukogram --url https://zvukogram.com/mcp/ --transport streamable-http
openclaw gateway restart
openclaw mcp list
```
Или добавь в `openclaw.json` (`openclaw.json5`) внутрь `mcp.servers`:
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
*(Для ключа аккаунта добавь `"headers": { "X-API-Key": "${ZVUKOGRAM_API_KEY}" }`.)*

### Kimi Code CLI
Выполни в терминале:
```bash
kimi mcp add --transport http zvukogram https://zvukogram.com/mcp/
kimi mcp test zvukogram
```
Если пользователь дал API-ключ:
```bash
kimi mcp add --transport http zvukogram https://zvukogram.com/mcp/ --header "X-API-Key: <KEY>"
```
Или добавь в `~/.kimi/mcp.json` (либо `~/.kimi-code/mcp.json` / `.kimi-code/mcp.json`):
```json
{
  "mcpServers": {
    "zvukogram": {
      "url": "https://zvukogram.com/mcp/"
    }
  }
}
```

### Cursor / Windsurf / Cline / Roo Code
Добавь запись `zvukogram` в `.cursor/mcp.json` (или в настройки MCP в Windsurf / Cline / Roo Code):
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
Добавь в `.vscode/mcp.json`:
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
Добавь в `opencode.json` (или `~/.config/opencode/opencode.json`):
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
*(В OpenCode v2 блок размещается внутри `mcp.servers`. После сохранения проверь командой `/mcps`.)*

### Gemini CLI
Добавь в `~/.gemini/settings.json` (или `.gemini/settings.json` проекта):
```json
{
  "mcpServers": {
    "zvukogram": {
      "httpUrl": "https://zvukogram.com/mcp/"
    }
  }
}
```

### Claude Desktop и другие клиенты с поддержкой только `stdio`
Если клиент не поддерживает Remote Streamable HTTP напрямую, используй официальный 0-dep `stdio`-бридж из этого репозитория (требуется Node.js ≥ 18):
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
*(Для гостевого режима оставь `ZVUKOGRAM_API_KEY` пустым или убери блок `env`. При клонировании репозитория локально можно указать `"command": "node"`, `"args": ["/path/to/zvukogram-mcp/bin/zvukogram-mcp.js"]`.)*

### Другой MCP-клиент (Zed, JetBrains AI, n8n, Make и др.)
- Выбери тип подключения **Streamable HTTP** (Remote MCP Server).
- URL: `https://zvukogram.com/mcp/`
- Опциональный заголовок авторизации: `X-API-Key` или `Authorization: Bearer`.

---

## Шаг 2. Проверь подключение

После подключения вызови инструменты сервера `zvukogram`:
1. `get_access` — бесплатная проверка соединения, тарифа и остатка лимитов.
2. `search_audio` — тестовый поиск, например:
   ```json
   {
     "kind": "sound",
     "query": "мягкий короткий клик кнопки",
     "limit": 2
   }
   ```
Верни пользователю статус подключения, остаток лимита и 2 найденных звука с длительностью и ссылками на карточки `https://zvukogram.com/zvuk/<id>/`.

*(Если используешь локальный `stdio`-бридж, можно также выполнить бесплатную самопроверку из терминала: `npx -y github:zvukogramcom/zvukogram-mcp --check`.)*

---

## Доступные инструменты сервера (MCP v2.1)

### `search_audio`
Семантический и акустический поиск по публичному каталогу Звукограма (**83 727** звуковых эффектов, **30 649** музыкальных треков и **4 241** размеченный режиссёрский музыкальный момент). Каждый элемент ответа содержит `audio_profile`, `mix_hint` (готовые фэйды, обрезка тишины, громкость, EQ-фильтр, сайдчейн, а для **1 307** топ-треков музыки — блок **`track_edits`** с бесшовными лупами `4/8/16` тактов, `intro_hook`, `transition`, `stinger`, `cutdowns` и тональностью `camelot`), `category`, `downloads`, `popularity_tier` и компактный блок **`quota`** (`plan`, `charged`, `source`, `remaining`, `limit`, `max_limit`, `notice`), а в режиме `usage="music_moment"` — блок **`moment_cue`** с точными таймкодами вырезки и пика. Идентичные повторы в течение 5 минут и пустые поиски **не тратят квоту (`0`)**; на 5-м подряд одинаковом повторе срабатывает защита `duplicate_loop` (следуй `quota.notice.action`).
- `kind`: `"sound"` (звуковой эффект) или `"music"` (фоновая музыка / музыкальный момент)
- `query`: короткое предметное описание одного образа на одном языке (**3–6 слов**, без отрицаний вроде «без шипения» и без смешивания языков)
- `limit`: количество результатов (`1..10`, по умолчанию `3`; мягко ограничивается тарифом без ошибки: Гость до `3`, Free / Pro до `5`, Pro+ / Studio до `10`)
- `usage`: *(опционально)* роль в монтаже — `"ambience_bed"`, `"foley_action"`, `"transition"`, `"ui_accent"`, `"music_under_vo"`, `"music_solo"`, **`"music_moment"`** *(поиск 6–11 с поворотных участков внутри треков)*
- `moment_role`: *(опционально, только для `kind="music"` + `usage="music_moment"`)* фильтр конкретного монтажного приёма — `"cliffhanger_cut"`, `"drop_impact"`, `"triumph_reveal"`, `"breakdown_suspense"`, `"intro_hook"`, `"emotional_swell"`, `"outro_resolve"`, `"break_transition"`, `"hero_riff_solo"`, `"intrigue_pulse"`, `"buildup_riser"`, `"calm_breathing"`, `"unexpected_twist"`
- `scene_mood`: *(опционально)* настроение сцены — `"warm_quiet"`, `"balanced"`, `"energetic_tech"`, `"dark_suspense"`, `"playful"`
- `mix_context`: *(опционально)* контекст сведения — `"with_vo"` (по умолчанию, спокойный ролик с диктором), `"promo_short_vo"` (динамичный Shorts/Reels с диктором `-16 LUFS`, пиковыми SFX и bloom музыки в паузах) или `"no_vo_reel"` (безголосый моушн-ролик / промо, 2-Bus Sound Design с пиковой калибровкой SFX и просторной музыкой `sfx_headroom="spacious"`)
- `unpitched_only`: *(опционально, boolean, только для `kind="sound"`)* при наложении SFX поверх фоновой музыки **всегда передавай `true`** — исключает тональные чаймы/колокольчики/алерты, оставляя сухой нетональный фоли
- `bpm_min`, `bpm_max`: *(опционально, для музыки)* диапазон темпа BPM (`30..240`, учитывает октавную кратность `0.5× / 1× / 2×`)
- `min_duration_sec`: *(опционально)* минимальная длительность трека в секундах (`1..3600`)
- `exclude_ids`: *(опционально, MCP v2.1+)* массив до 50 `site_id`, которые нужно исключить из выдачи, чтобы подобрать свежие альтернативы

### `batch_search_audio` (MCP v2.1+, Pro+ / Studio / Архивный Pro)

Пакетный поиск SFX и музыки сразу по нескольким сценам за один вызов MCP (`scenes`: массив из `1..20` объектов с параметрами `search_audio` + опциональными `scene_id` и `timestamp_sec`, плюс `deduplicate_tracks: true` по умолчанию, чтобы одинаковые сцены не получали один и тот же `site_id`).
- Доступный лимит сцен смотри в `get_access.features.max_batch_scenes` (**Pro+** — до `8`, **Studio** — до `20`, **Архивный Pro** — до `5`). Сцены сверх лимита мягко возвращаются со статусом `batch_limit_exceeded` (`charged: 0`).
- Весь пакет тратит `1` токен RPM, а квота списывается по каждой непустой некэшированной сцене (повтор в течение 5 минут бесплатен). На Госте, Free и базовом Pro используй `search_audio`.

### `get_download_url` (MCP v2.0+)

Выдаёт прямую ссылку на 15 минут. Передай `site_id` из результатов поиска и при необходимости `format` (`mp3` по умолчанию, `wav` или `ogg`). По ссылке можно получить файл через curl, wget, Python или ffmpeg. Поддерживаются `HEAD` и `Range 206`.

- Сначала покажи варианты с `page_url` для прослушивания. При автоматическом монтаже выбери файлы, которые войдут в проект. Запрашивай прямые ссылки только для выбранных файлов.
- Квота расходуется при выдаче ссылки, даже если файл потом не скачали. Повтор для того же `site_id` в том же формате до полуночи бесплатный (`repeat_free`). Другой формат считается отдельно.
- У гостя и бесплатного аккаунта скачивания в MCP учитываются отдельно от сайта. На платных тарифах у сайта и агента общий лимит скачиваний. Если его не хватает, предложи выбрать меньше файлов или воспользоваться уже скачанными. Гостю можно предложить подключить ключ бесплатного аккаунта, владельцу аккаунта — [сравнить тарифы](https://zvukogram.com/mcp/#access).

### `get_access`

Бесплатно возвращает тариф, возможности и остатки. Перед выдачей ссылок проверь `downloads.remaining` (если этого поля нет, используй `downloads.daily_remaining`) и, если есть, `downloads.monthly_remaining`. Если `downloads.period` равен `once`, остаток не обновляется в полночь. Для поисков используй `remaining` и `monthly.remaining`. В каждом разделе доступен меньший из действующих остатков. Значение `null` у лимита означает безлимит, `0` в остатке означает, что квота исчерпана.

### Тарифы и лимиты MCP

Цифры в паре означают **сутки / месяц подписки**. Гость получает разовые пакеты поисков и скачиваний на IP. У каждого пакета свой счётчик. Для бесплатного аккаунта оба обновляются каждый день. Дневные лимиты обновляются в 00:00 мск. Для конкретного пользователя ориентируйся на ответ `get_access`, особенно после смены тарифа.

| Тариф | Поиск звуков | Поиск музыки | Скачать звуки | Скачать музыку | Результатов за поиск | Запросов в минуту / подряд |
|---|---:|---:|---:|---:|---:|---:|
| Гость без ключа | 50 разово | 20 разово | 50 разово | 20 разово | 3 | 6 / 4 |
| Бесплатный аккаунт с ключом | 50 в день | 20 в день | 50 в день | 20 в день | 5 | 12 / 6 |
| Pro | 150 / 1 500 | 50 / 500 | 150 / 1 500 | 50 / 500 | 5 | 20 / 8 |
| Pro+ | 500 / 5 000 | 200 / 3 000 | 500 / 5 000 | 150 / 2 000 | 10 | 40 / 12 |
| Studio | 2 000 / 30 000 | 1 000 / 15 000 | 1 500 / 15 000 | 500 / 5 000 | 10 | 60 / 20 |

На архивном Pro (`downloads.shared_with_search` равен `true`) поиск и скачивание расходуют одну дневную квоту внутри раздела. Звуки и музыка учитываются отдельно. Частота запросов на поиск и на выдачу ссылок ограничивается раздельно.

Если у гостя закончились поиски (`reason=guest_limit`) или скачивания (`code=trial_limit`, `reason=guest_download_limit`), предложи подключить ключ бесплатного аккаунта. Ждать полуночи не нужно. Если поиски закончились, оставшиеся скачивания можно использовать для уже найденных файлов.

### Встроенные бесплатные промпты (`prompts/get`, 0 квоты)
- **`sound_design_blueprint`** (`style`: `ui_showcase | talking_head | fairytale | promo`, `language`: `ru | en`, `mix_context`: `with_vo | promo_short_vo | no_vo_reel`) — полный чек-лист споттинга, карта жестов и формулы сведения для `with_vo`, `promo_short_vo`, `no_vo_reel` и `music_moment`.
- **`script_to_audio_plan`** *(MCP v2.1+)* (`language`: `ru | en`, `mix_context`, `batch_enabled`: `yes | no`) — раскладывает сценарий или раскадровку на таблицу сцен с таймкодами и готовый план для `batch_search_audio` / `search_audio`.
- **`video_music_matcher`** *(MCP v2.1+)* (`genre`, `language`: `ru | en`, `mix_context`) — подбор фоновой музыки (`music_under_vo` / `music_solo`) и `6–11 с` режиссёрских `music_moment` по BPM, headroom и FFmpeg.

---

## Шаг 3. Режиссёрский чек-лист для озвучки видео (споттинг до поиска)

1. **Сначала сними полную карту визуальных событий из кода сцены** (не только по словам диктора!): переключения карточек/строк/пилюль, ввод текста, выделение маркером, скролл, появление карточки, штамп/удар, смена фона — с точными секундами.
2. **Поверх фоновой музыки НЕ используй тональные чаймы/колокольчики** — передавай `unpitched_only: true` и сверяй `audio_profile.is_pitched == false` / `mix_hint.music_bed_safe == true`. Подбирай **нетональный сухой фоли** под каждый тип жеста:
   - Ввод текста / терминал → `usage="foley_action"`, `scene_mood="warm_quiet"`, `unpitched_only=true`, `query="мягкое печатание на клавиатуре ноутбука"`
   - Выделение маркером → `usage="foley_action"`, `scene_mood="balanced"`, `unpitched_only=true`, `query="подчёркивание маркером по бумаге"`
   - Карточка / шторка / переход / акцент поверх музыки → `usage="transition"`, `unpitched_only=true`, `query="короткий мягкий тканевый свуш"`
   - Микро-переключение карточки / строки / пилюли → `usage="ui_accent"`, `scene_mood="energetic_tech"`, `unpitched_only=true`, `query="сухой тактильный клик кнопки интерфейса"` (тихий клик `<= 80 мс` на `-22..-24 dBFS`, шаг от `0.55 с`, до 4 подряд)
   - Штамп / важный заголовок → `usage="foley_action"`, `scene_mood="energetic_tech"`, `unpitched_only=true`, `query="глубокий кинематографический басовый удар бум"`
   - Фоновая атмосфера → `usage="ambience_bed"`, `scene_mood="warm_quiet"`, тяни на всю сцену (`>= 8 с`)
3. **Режим с диктором (`mix_context="with_vo"`, по умолчанию):** макро-SFX не чаще `2.2 с`, потолок буста `<= +8 dB` (`max_safe_gain_db`); обрезай `trim_lead_ms`, выравнивай по `align_anchor` и `peak_offset_ms`; для `music_under_vo` применяй `start_at_sec`, `recommended_gain_under_vo_db`, `vocal_pocket_eq` (`1.8 kHz -4.0 dB`) и `sidechain_filter` (`ratio=4.5:1`).
4. **Динамичный Shorts / Reels с диктором (`mix_context="promo_short_vo"`):** выровняй диктора к `-16 LUFS`, калибруй SFX по `target_peak_dbfs` / `peak_gain_offset_db` (`-9` удар, `-11` свуш, `-14` фоли, `-20` UI + панорама), бери просторную музыку с `tail_bloom_db` (`+3 dB`) только в паузах речи, мастерь линейным гейном + `alimiter` (`-2..-2.5 dBFS`) или `loudnorm LRA=11`.
5. **Безголосый моушн-ролик (`mix_context="no_vo_reel"`):** своди в 2 шины (`music_bus` + `sfx_bus`) — бери музыку с `audio_profile.sfx_headroom="spacious"`/`"balanced"` на `-22.5 LUFS` + `sfx_pocket_eq` + `sfx_sidechain_filter` от SFX; калибруй SFX по `target_peak_dbfs` / `peak_gain_offset_db`, проверяй дельту слышимости `SFX_peak - Music_ducked_RMS >= +6 dB` (`>= +3.5 dB` на каскадах) и `True Peak <= -1.2 dBTP` на итоговом AAC внутри MP4 (pre-limiter `-2.5 dBFS`).

---

## Шаг 4. Поиск режиссёрских музыкальных моментов (`usage="music_moment"`)

Когда нужен **не целый фоновый трек**, а конкретный **6–11 с драматургический участок внутри трека** (интрига, неожиданная развязка, мощный рок-переход в финале, клиффхэнгер перед паузой, торжественное раскрытие), вызывай:
```json
{
  "kind": "music",
  "usage": "music_moment",
  "query": "мощный рок переход с электрогитарой в финале",
  "limit": 5
}
```

### Как правильно формулировать запросы и выбирать `moment_role`
- **Формула `query` (3–6 русских слов):** `[эмоция/вайб] + [что происходит] + [инструмент/жанр]`.
- **НЕ фиксируй `moment_role`**, когда ищешь по сюжету или настроению (*«интригующий момент для расследования»*, *«неожиданная развязка в сюжете»*, *«мощный рок переход с электрогитарой в финале»*, *«веселая комедийная суета и погоня»*) — 4-канальный нейропоиск сам выберет лучший приём.
- **Передавай `moment_role`**, когда нужен конкретный монтажный трюк:
  - `cliffhanger_cut` — резкий стоп в тишину перед паузой/титром
  - `drop_impact` — мощный удар / взрыв бита, браама или киберпанк-дроп
  - `triumph_reveal` — светлое торжественное оркестровое раскрытие
  - `breakdown_suspense` — чистый сброс ударных в тихую яму
  - `intro_hook` — яркий вход грува/бэнда после короткой подводки
  - `emotional_swell` — трогательное нарастание пианино/струнных
  - `outro_resolve` — финальный акцент и естественное затихание

### Как ровно поставить момент в монтаж (из `moment_cue`)
1. Смотри `moment_cue.moment_quality` (`8–9` — лучшие), реальные инструменты `instruments_heard_ru` и описание `narrative_ru`.
2. Вырезай кусок готовой командой **`moment_cue.ffmpeg_cut`** (`-ss segment_start_sec -t clip_dur_sec`) и добавляй **`moment_cue.ffmpeg_fade`** (если не пустой — защищает от резкого среза на границе).
3. Проверь **`moment_cue.sync_mode`**:
   - **`"peak_align"`**: чтобы пик/удар/обрыв попал **ровно в секунду `T`** (ключевое слово, склейка, логотип), ставь старт вырезанного клипа в точку **`T - pre_roll_sec`** (готовая подсказка в `sync_formula`).
   - **`"bed_loop"`**: ровный цикл без точечного пика — ставь как атмосферную/ритмическую подложку с фейдами из `ffmpeg_fade`.

### Умная разметка топ-треков (`track_edits`: лупы, интро, переходы, стингеры)
Для **1 307+ самых популярных музыкальных треков** (база постоянно пополняется) в выдачу `search_audio(kind="music")` и `usage="music_moment"` автоматически добавляется блок **`mix_hint.track_edits`** (и **`moment_cue.track_edits`**), а в `audio_profile` — тональность по Камелоту **`camelot`** (например `"8A"`, `"11B"`):
- **`loops`** — проверенные бесшовные лупы разной длины (`main_loop`, `short_loop`, `calm_loop`, а также `4bar`, `8bar`, `16bar`) с точными `start_sec`, `end_sec`, `duration_sec`, `xfade_ms` и готовым `ffmpeg_cut`.
- **`intro_hook`** — чистое вступление трека по тактовой сетке (`start_sec`, `dry_end_sec`, `ffmpeg_cut`).
- **`transition`** — музыкальная перебивка/переход по границе такта (`boundary_sec`, `lead_in_sec`, `impact_ratio`, `ffmpeg_cut`).
- **`stinger`** — финальная отбивка (`natural_finale` с натуральным хвостом или `crafted_cadence_hit` с аккордом и `fade_out_sec`).
- **`cutdowns`** (`15s` / `30s` / `60s`) и **`sections`** (`body` / `peak` / `outro` с таймкодами и `energy_rel`).

**Как искать бесшовные лупы напрямую:** передай `usage="music_moment"` и укажи в `query` нужную длину или характер (*«бесшовный луп 8 тактов электроника для фона»*, *«спокойный луп 4 такта под диктора»*, *«длинный луп 16 тактов»*) — движок сразу вернёт `markup_source="smart_v5"`, `selected_loop_key`, `xfade_ms`, готовый `ffmpeg_cut` и все остальные секции того же трека в `track_edits`, чтобы смонтировать интро, тело, переход и стингер в одной тональности и аранжировке.
