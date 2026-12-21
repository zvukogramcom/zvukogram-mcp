# Звукограм Audio MCP

**Семантический и акустический поиск по 83 727 звуковым эффектам, 30 649 музыкальным трекам (114 376 всего) и 4 241 режиссёрскому музыкальному моменту — для AI-агентов видеомонтажа и саунд-дизайна.**

[English version (README.en.md)](./README.en.md) · [Витрина и документация на сайте](https://zvukogram.com/mcp/) · [Инструкция для AI-агентов (RU)](./docs/setup.md) · [Скилл для агентов (SKILL.md)](./skills/zvukogram-audio/SKILL.md)

---

## Как устроен поиск Звукограм MCP (видео, 85 с)

[![Цифровой слепок — как Звукограм MCP ищет звук](https://zvukogram.com/assets/mcp/media/00_mcp_search_explainer.webp)](https://zvukogram.com/assets/mcp/media/00_mcp_search_explainer.mp4)

> ▶ **[Смотреть ролик (HD MP4)](https://zvukogram.com/assets/mcp/media/00_mcp_search_explainer.mp4)** · **[Открыть с интерактивными таймкодами треков на zvukogram.com/mcp/#examples](https://zvukogram.com/mcp/#examples)**
>
> Как работает 3-слойный цифровой слепок (`LAION-CLAP 512D + MiniLM 384D + 8 перцептивных осей`), фильтр резких частот `Anti-Harshness Gate` и живые прослушки найденных треков (`#73722`, `#102977`, `#91661`). Сам ролик на 100% озвучен через Звукограм MCP.

---

## Зачем нужен Звукограм Audio MCP?

- **Готовый Streamable HTTP (`https://zvukogram.com/mcp/`)** — подключается одной командой или JSON-фрагментом без локальной установки и баз данных.
- **Гостевой доступ сразу из коробки** — ключ не нужен, чтобы попробовать (`50` поисков SFX + `20` музыки и `50` скачиваний SFX + `20` музыки разово); опциональный ключ из [zvukogram.com/profile](https://zvukogram.com/profile/) открывает ежедневные лимиты Free (`50/20`) и тарифов Pro / Pro+ / Studio.
- **Заточен под реальное сведение видео** — каждый трек приходит с `audio_profile` (акустический профиль, `is_pitched`, `sfx_headroom`), `mix_hint` (обрезка тишины `trim_lead_ms`, выравнивание пика `peak_offset_ms`, EQ-карман под голос, фильтры сайдчейна, потолок гейна), `category`, `downloads` и `popularity_tier`.
- **Режиссёрские музыкальные моменты (`usage="music_moment"`) и умная разметка (`mix_hint.track_edits`)** — точечный поиск **6–11 с драматургических участков** внутри треков (клиффхэнгер, дроп, интрига, рок-переход, торжественное раскрытие), плюс умная разметка **1 307 топ-треков** с готовыми бесшовными лупами (`4bar`/`8bar`/`16bar`/`main_loop`/`calm_loop`), `intro_hook`, `transition`, `stinger`, `cutdowns` и гармонической тональностью `camelot`.
- **Встроенный `stdio`-бридж без зависимостей** — для Claude Desktop и любых клиентов без поддержки Remote Streamable HTTP запускается напрямую с GitHub через `npx -y github:zvukogramcom/zvukogram-mcp` (Node.js ≥ 18, 0 зависимостей).
- **Готовый агентский скилл (`SKILL.md`)** — обучает AI-агента споттингу по визуальным событиям, защите от тональных конфликтов (`unpitched_only: true`) и трём проверенным схемам сведения в FFmpeg (`with_vo`, `promo_short_vo`, `no_vo_reel`).

---

## Быстрый старт

### Вариант 1: Прямое подключение по Streamable HTTP (рекомендуется)

Работает нативно в **Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**, **Windsurf**, **VS Code / GitHub Copilot**, **OpenClaw**, **OpenCode**, **Gemini CLI**, **Kimi Code**, **Cline**, **Roo Code**, **Zed**, **n8n** и **Make**.

#### Claude Code
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/
```
С опциональным API-ключом из профиля:
```bash
claude mcp add --transport http zvukogram https://zvukogram.com/mcp/ --header "X-API-Key: ВАШ_КЛЮЧ"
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

> Готовые конфиги для всех клиентов (включая OpenCode, OpenClaw, Gemini CLI и Codex TOML) лежат в папке [`configs/`](./configs/) и в [`docs/setup.md`](./docs/setup.md).

---

### Вариант 2: Локальный `stdio`-бридж (для Claude Desktop и `stdio`-клиентов)

Если клиент поддерживает только локальный `stdio`, подключи официальный 0-dep бридж напрямую с GitHub (нужен **Node.js ≥ 18**):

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

*(Для гостевого режима оставь `ZVUKOGRAM_API_KEY` пустым или убери блок `env`. Ключ можно получить в [профиле Звукограма](https://zvukogram.com/profile/).)*

Или скачай репозиторий локально и проверь соединение бесплатной командой:
```bash
git clone https://github.com/zvukogramcom/zvukogram-mcp.git
cd zvukogram-mcp
npm run check   # Бесплатная проверка подключения и квоты (0 расхода)
```

---

### Вариант 3: Передать инструкцию самому AI-агенту

Просто отправь своему агенту ссылку на инструкцию:
- Русский (GitHub): `https://raw.githubusercontent.com/zvukogramcom/zvukogram-mcp/main/docs/setup.md`
- Русский (сайт Звукограма): `https://zvukogram.com/assets/mcp/setup.md`
- English (GitHub): `https://raw.githubusercontent.com/zvukogramcom/zvukogram-mcp/main/docs/setup.en.md`

Чтобы агент сразу знал правила споттинга и сведения, подключи скилл [`skills/zvukogram-audio/SKILL.md`](./skills/zvukogram-audio/SKILL.md) (или установи репозиторий как плагин через `.claude-plugin/`).

---

## Инструменты и встроенные промпты

### 1. `search_audio`

Семантический и акустический поиск по **83 727** SFX (включая **2 073** студийных мастер-звука с аудитом Real-Ears и свежий кураторский пул CC0), **30 649** музыкальным трекам (**1 307** с умной разметкой `track_edits`) и **4 241** режиссёрскому моменту.

| Параметр | Тип | Описание |
|---|---|---|
| `kind` *(обяз.)* | `"sound"` \| `"music"` | Звуковой эффект (`sound`) или музыка / музыкальный момент (`music`). |
| `query` *(обяз.)* | `string` (1–400 симв.) | Короткое предметное описание одного образа (**3–6 слов** на одном языке, без отрицаний). Работает на русском и английском. |
| `limit` | `integer` (`1..10`, по умолч. `3`) | Количество результатов (мягко ограничивается по тарифу без ошибок: Гость до `3`, Free / Pro до `5`, Pro+ / Studio до `10`). |
| `usage` | `enum` | Роль в монтаже: `ambience_bed`, `foley_action`, `transition`, `ui_accent`, `music_under_vo`, `music_solo`, **`music_moment`**. |
| `moment_role` | `enum` | Опциональный монтажный приём для `kind="music"` + `usage="music_moment"`: `cliffhanger_cut`, `drop_impact`, `triumph_reveal`, `breakdown_suspense`, `intro_hook`, `emotional_swell`, `outro_resolve`, `break_transition`, `hero_riff_solo`, `intrigue_pulse`, `buildup_riser`, `calm_breathing`, `unexpected_twist`. |
| `scene_mood` | `enum` | Настроение сцены: `warm_quiet`, `balanced`, `energetic_tech`, `dark_suspense`, `playful`. |
| `mix_context` | `enum` | Контекст сведения: `with_vo` *(по умолч.)*, `promo_short_vo` *(динамичный Shorts/Reels с диктором `-16 LUFS`)*, `no_vo_reel` *(безголосый моушн-ролик, 2-Bus)*. |
| `unpitched_only` | `boolean` | Для `kind="sound"`: отсеивает тональные чаймы/колокольчики/алерты, оставляя сухой нетональный фоли поверх музыки. |
| `bpm_min`, `bpm_max` | `integer` (`30..240`) | Диапазон темпа BPM для музыки (с учётом октавной кратности `0.5× / 1× / 2×`). |
| `min_duration_sec` | `number` (`1..3600`) | Минимальная длительность трека в секундах. |
| `exclude_ids` *(v2.1+)* | `integer[]` (до `50`) | Исключить уже показанные `site_id`, чтобы получить свежие альтернативы. |

### 2. `batch_search_audio` *(MCP v2.1+, Pro+ / Studio / Архивный Pro)*

Пакетный подбор SFX и музыки сразу для **до 20 сцен за один вызов MCP** (списывает только `1` токен RPM на весь пакет; квота списывается по каждой непустой некэшированной сцене; повтор за 5 минут стоит `0` квоты).

| Параметр | Тип | Описание |
|---|---|---|
| `scenes` *(обяз.)* | `object[]` (`1..20`) | Список сцен с любыми параметрами `search_audio` плюс опциональные `scene_id` и `timestamp_sec`, которые возвращаются в ответе для привязки к таймлайну. |
| `deduplicate_tracks` | `boolean` (по умолч. `true`) | Автоматически исключает уже подобранные `site_id` в последующих сценах пакета, чтобы похожие переходы не дублировали один и тот же звук. |

- Лимит сцен в одном вызове (`get_access.features.max_batch_scenes`): **Pro+** до `8` сцен, **Studio** до `20` сцен, **Архивный Pro** до `5` сцен. Сцены сверх лимита мягко помечаются `status: "batch_limit_exceeded"` (`charged: 0`) без падения всего запроса. На Госте, Free и базовом Pro используй `search_audio`.

### 3. `get_download_url` *(MCP v2.0+)*

Выдаёт подписанную короткоживущую (**15 мин**) прямую ссылку на скачивание трека (`mp3`, `wav` или `ogg`) по `site_id` из `search_audio` — качается напрямую через `curl`, `wget`, Python, Node и `ffmpeg` (поддерживает `HEAD` и HTTP `Range 206`).

| Параметр | Тип | Описание |
|---|---|---|
| `site_id` *(обяз.)* | `integer` (`>= 1`) | ID трека каталога из `search_audio` (`item.site_id`). |
| `format` | `"mp3"` \| `"wav"` \| `"ogg"` | Формат аудио (`"mp3"` по умолч., мгновенно; `"wav"` и `"ogg"` готовятся на лету). |

- Работает в рамках квоты скачиваний вашего уровня (**Гость**: `50` звуков + `20` музыки разово, отдельно от сайта; **Free**: `50` звуков + `20` музыки/сутки, отдельно от сайта; **Pro / Pro+ / Studio**: общие с сайтом суточные и месячные лимиты скачиваний, отдельно от поисков MCP). Квота списывается при выдаче ссылки; повтор того же `(site_id, format)` до полуночи мск стоит **`0` квоты** (`repeat_free`). Запрашивайте прямые ссылки только для выбранных файлов.

### 4. `get_access`

Бесплатная проверка (`0` расхода квоты): возвращает текущий тариф (`guest` / `free` / `pro` / `pro_plus` / `studio`), `plan_title`, `tariff_mode`, возможности (`features`, включая `max_results_per_search` и `max_batch_scenes`), rate limits, суточные и месячные лимиты поисков, отдельные лимиты `downloads` для всех уровней и время сброса. *(В MCP v2.0+ `search_audio` также возвращает компактный статус `quota`; идентичные повторы в течение 5 минут и пустые поиски стоят `0` квоты, а 5-й одинаковый повтор включает защиту `duplicate_loop`.)*

### 5. Бесплатные встроенные промпты (`prompts/get`, 0 квоты)

- **`sound_design_blueprint`** (`style`: `ui_showcase | talking_head | fairytale | promo`, `language`: `ru | en`, `mix_context`: `with_vo | promo_short_vo | no_vo_reel`) — полный чек-лист споттинга, карта жестов и формулы сведения в FFmpeg.
- **`script_to_audio_plan`** *(v2.1+)* (`language`: `ru | en`, `mix_context`, `batch_enabled`: `yes | no`) — превращает сценарий/раскадровку в таблицу споттинга сцен и пошаговый план для `batch_search_audio` / `search_audio`.
- **`video_music_matcher`** *(v2.1+)* (`genre`, `language`: `ru | en`, `mix_context`) — инструкция по подбору целых музыкальных подложек и `6–11 с` режиссёрских `music_moment` по BPM, headroom и FFmpeg.

---

## Пример: поиск музыкального момента

```json
{
  "kind": "music",
  "usage": "music_moment",
  "query": "мощный рок переход с электрогитарой в финале",
  "limit": 5
}
```

В ответе возвращается блок `moment_cue`:
- `moment_quality` (`8–9` — лучшие моменты), `instruments_heard_ru`, `narrative_ru`
- Готовые строки `ffmpeg_cut` (`-ss segment_start_sec -t clip_dur_sec`) и `ffmpeg_fade`
- `sync_mode`: `"peak_align"` (ставь старт вырезанного клипа на `T - pre_roll_sec`, чтобы удар попал точно в кадр `T`) или `"bed_loop"`

---

## Витрина: 7 роликов, на 100% озвученных через Звукограм MCP

Посмотреть и послушать все 7 роликов с кликабельными таймкодами каждого трека можно на **[zvukogram.com/mcp/#examples](https://zvukogram.com/mcp/#examples)**:

| # | Ролик | Жанр | Длит. | Музыка (live MCP) | Эффектов |
|---|---|---|---:|---|---:|
| 0 | **Цифровой слепок — как ищет MCP** | Продуктовый эксплейнер | 85 с | [#102977](https://zvukogram.com/zvuk/102977/) Солнечный луч + [#91661](https://zvukogram.com/zvuk/91661/) Чувствуй Ритм + [#98595](https://zvukogram.com/zvuk/98595/) | 32 |
| 1 | Nova Cluster 4.0 | Hi-Tech презентация | 21 с | [#98636](https://zvukogram.com/zvuk/98636/) Радарный импульс (107 BPM) | 8 |
| 2 | Клубный дом «Сосны Резиденс» | Премиум-реклама | 70 с | [#149077](https://zvukogram.com/zvuk/149077/) Пианино в свежести утра (73 BPM) | 10 |
| 3 | Инфляция и сложный процент | YouTube-эксплейнер | 61 с | [#96790](https://zvukogram.com/zvuk/96790/) Резонанс Алгоритмов (100 BPM) | 7 |
| 4 | Утро в маленькой кофейне | Уютный Lifestyle | 65 с | [#99438](https://zvukogram.com/zvuk/99438/) Аромат утреннего кофе (98 BPM) | 16 |
| 5 | Почему коты всегда падают на лапы? | Мульт / научпоп | 58 с | [#144549](https://zvukogram.com/zvuk/144549/) Парижский полдень за столиком (80 BPM) | 13 |
| 6 | Дело маяка №7 | Трукрайм / детектив | 62 с | [#147523](https://zvukogram.com/zvuk/147523/) Кларнет в дымке архива (82 BPM) | 12 |

---

## Структура репозитория

```text
├── bin/zvukogram-mcp.js           # 0-dep Node.js stdio <-> Streamable HTTP бридж (+ --check)
├── configs/                       # Готовые конфиги для 8+ MCP-клиентов
├── docs/
│   ├── setup.md                   # Инструкция подключения для AI-агентов (RU)
│   └── setup.en.md                # Инструкция подключения для AI-агентов (EN)
├── skills/zvukogram-audio/
│   └── SKILL.md                   # Скилл саунд-дизайна и споттинга для AI-агентов
├── .claude-plugin/                # Манифесты плагина для Claude Code
├── .mcp.json                      # Готовый конфиг удалённого MCP
├── server.json                    # Манифест для Official MCP Registry (schema 2025-12-11)
└── test/bridge.test.js            # Автотесты бриджа (офлайн + опциональный --live)
```

---

## Проверка и тесты

```bash
# Офлайн unit-тесты (NDJSON, Content-Length, SSE, CLI-флаги, мок-сервер)
npm test

# Бесплатная проверка подключения и квоты на https://zvukogram.com/mcp/ (0 квоты)
npm run check

# Полный прогон включая живой рукопожатие-тест
npm run test:live
```

---

## Тарифы и квоты

| Тариф | Поиск звуков | Поиск музыки | Скачать звуки | Скачать музыку | Макс. `limit` | Батч сцен | Частота (RPM / burst) |
|---|---:|---:|---:|---:|---:|---:|---:|
| **Гость** (без ключа) | 50 разово | 20 разово | 50 разово | 20 разово | 3 | — | 6 / 4 |
| **Бесплатный аккаунт** ([API-ключ](https://zvukogram.com/profile/)) | **50 в день** | **20 в день** | **50 в день** | **20 в день** | 5 | — | 12 / 6 |
| **Pro** ([299 ₽/мес](https://zvukogram.com/index.php?r=kassaV2/pro)) | 150 / 1 500 | 50 / 500 | 150 / 1 500 | 50 / 500 | 5 | — *(Архив: 5)* | 20 / 8 |
| **Pro+** ([599 ₽/мес](https://zvukogram.com/index.php?r=kassaV2/pro)) | 500 / 5 000 | 200 / 3 000 | 500 / 5 000 | 150 / 2 000 | 10 | **8** | 40 / 12 |
| **Studio** ([1 490 ₽/мес](https://zvukogram.com/index.php?r=kassaV2/pro)) | 2 000 / 30 000 | 1 000 / 15 000 | 1 500 / 15 000 | 500 / 5 000 | 10 | **20** | 60 / 20 (приоритет) |

- Цифры в паре означают **сутки / месяц подписки** (дневные обновляются в `00:00 мск`). На архивном Pro (`downloads.shared_with_search: true`) поиск и скачивание делят одну суточную квоту внутри раздела.
- Повторы того же поиска за 5 минут, пустые ответы, ошибки сервера и повторные скачивания `(site_id, format)` в тот же день **не списывают квоту (`0`)**.
- Параллельные пачки вызовов агента аккуратно проходят через очередь без ошибок `busy`; скачивания используют отдельный rate-limit bucket от поиска.

---

## Лицензия

MIT © [Звукограм](https://zvukogram.com)
