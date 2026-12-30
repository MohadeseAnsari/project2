# 04 — Workspace Information Architecture

Depends on: `01-information-architecture.md`, `02-design-system.md`, `03-motion-design.md`
Related: `05-component-inventory.md` (workspace components), `08-assumptions-and-open-questions.md`

---

## 1. Principles

1. **Assistant-first, not dashboard-first.** Default screen is a calm conversational input. No KPI cards, no chart grid, no analytics widgets on home.
2. **One environment, activated modules.** The shell never changes between services; only the central content area changes. Four services are modules of TETRA, not four apps.
3. **Modular by configuration.** First visit configures services with four independent Yes/No questions. Any combination (including none, including all) is valid. Selection changes later in settings without rebuilding.
4. **Assistant never overlays content.** The quick-access panel is a docked layout column that resizes the main area. Mobile uses a dedicated view swap, still never overlaying.
5. **Content-driven navigation.** Sidebar holds only Home («گفتگو») + activated services + settings/collapse. Service sub-navigation (tabs) lives inside each service's central page. No nested service submenus in the sidebar.
6. **Honest prototype.** All data is fictional and badged «داده نمایشی»; assistant output is deterministic scripted content badged «پاسخ نمایشی»; no backend, no real integrations, no invented capabilities. Where information is missing, follow `08-assumptions-and-open-questions.md` rather than inventing.

---

## 2. Route map

| Route | View | Shell | Notes |
|---|---|---|---|
| `/workspace/setup` | First-visit configuration | Standalone (no sidebar/topbar) | Only place with config questions; if config already exists, allow access only via «بازنشانی محیط کار» / «تغییر سرویس‌ها»? → Settings handles later changes; direct visit with existing config redirects to `/workspace` (unless `?edit=1` from settings). |
| `/workspace` | Assistant-first home (گفتگو) | Full workspace shell | Default landing after setup; conversation continues here after first message. |
| `/workspace/asiyab` | آسیاب service workspace | Workspace shell | Internal tabs via `?tab=library\|pipeline\|search` (default `library`). Guard: requires `services.asiyab`. |
| `/workspace/bejoor` | بجور service workspace | Workspace shell | Tabs: `?tab=sources\|pipeline\|outputs` (default `sources`). Guard: `services.bejoor`. |
| `/workspace/ravi` | راوی service workspace | Workspace shell | Tabs: `?tab=ask\|databases` (default `ask`). Guard: `services.ravi`. |
| `/workspace/sepidar` | دستیار سپیدار service workspace | Workspace shell | Tabs: `?tab=goods\|customers\|proforma\|reports\|sync` (default `goods`); `reports` requires role مدیر/مدیر سیستم, `sync` requires مدیر سیستم. Guard: `services.sepidar`. |
| `/workspace/assistant` | Full conversation page | Workspace shell (no docked panel) | Same thread as dock; expand/back controls; mobile assistant target. |
| `/workspace/settings` | Services & prototype settings | Workspace shell | Toggle services, reset demo data, prototype notes. |

Legacy/unknown workspace paths → redirect `/workspace`. All routes are static-friendly client pages; guard logic runs client-side after config hydration (render a minimal shell splash until hydrated — no flash of sidebar).

---

## 3. First-visit flow (`/workspace/setup`)

### 3.1 Entry logic
1. Read persisted config (`tetra.workspace.config.v1`, validated with Zod-like guard).
2. No config → render setup (or `/workspace` redirects `replace` to `/workspace/setup`).
3. Valid config exists → `/workspace/setup` redirects to `/workspace` (unless `/workspace/setup?edit=1` from settings shortcut? Decision: edits happen inline in `/workspace/settings`; setup is first-visit only. Keep simple: no `edit` param).
4. Config storage errors (corrupt JSON/localStorage unavailable) → treat as no config, show setup; on submit if storage write fails, keep in-memory config for session and show subtle notice «ذخیره‌سازی محلی در دسترس نیست؛ تنظیمات تا پایان این نشست نگه داشته می‌شود.»

### 3.2 Page composition (single screen, no wizard)
- Canvas: `--color-canvas-soft` full viewport with subtle brand halo; centered column max-width 760px; vertically centered when height allows, natural scroll on short screens.
- Minimal header: TETRA mark + wordmark (no marketing nav), chip «پیش‌نمایش نمایشی».
- H1 (`display-lg` / `h1`): «محیط کار تترا را بسازید»
- Lead: «به کدام قابلیت‌ها نیاز دارید؟ هر زمان خواستید می‌توانید این انتخاب‌ها را از تنظیمات محیط کار تغییر دهید.»
- Helper: «برای شروع، همه سرویس‌ها فعال‌اند. هر کدام را لازم ندارید، «خیر» را انتخاب کنید.» + badge «وضعیت پیش‌فرض نمایشی: همه فعال».
- Four question rows (opaque white surface, 1px border, radius 20px, padding 20–24px; gap 12px). Each row:
  - Right (start): module glyph in module-tinted tile (44px) + question label (`h2`-like 18px Medium) + one-line helper (14px ink-600).
  - Left (end): Yes/No segmented control with two options **بله** / **خیر** (`role="radiogroup"`, `aria-labelledby` question id, arrow-key navigation, visible selected state; 44px tall, each option ≥ 64px wide). Yes shows module chip with service name (e.g. «آسیاب») as supporting mapping.
  - Row tint changes to module-50 when «بله», stays white when «خیر» (160ms).
- Mapping table (wording used in UI):

| # | Question label (exact) | Helper text (proposed) | Service | Default |
|---|---|---|---|---|
| 1 | مدیریت اسناد | «فایل‌ها و اسناد سازمان را استخراج، سازمان‌دهی و قابل جست‌وجو کنید.» → آسیاب | آسیاب | بله |
| 2 | پایش منابع | «منابع بیرونی را طبق زمان‌بندی دنبال کنید و خروجی قابل استفاده بگیرید.» → بجور | بجور | بله |
| 3 | پرسش و تحلیل داده | «با زبان طبیعی از پایگاه‌های داده سؤال بپرسید و نتیجه را ببینید.» → راوی | راوی | بله |
| 4 | عملیات کسب‌وکار | «دسترسی ساده‌تر به اطلاعات سپیدار و ساخت پیش‌فاکتور.» → دستیار سپیدار | دستیار سپیدار | بله |

- Primary button: **«ساخت محیط کار»** (pill, brand-900, min-width 200px, height 52px). Always enabled — zero services selected is valid and builds an assistant-only workspace. Under it, quiet note: «انتخاب شما فقط در همین مرورگر ذخیره می‌شود.»
- No skip button on first visit (config takes 5 seconds by design); no multi-step wizard; no progressive questions.

### 3.3 Submit → assembly transition → home
1. Validate & persist config `{ version: 1, services: {asiyab, bejoor, ravi, sepidar}, configuredAt: ISO }`.
2. Play `WorkspaceAssemblyTransition` (see motion doc §6.1): 0–1700ms, skippable via «رد شدن» / Escape; reduced motion → skip. Zero selected → core-only resolve with «محیط کار پایه آماده است».
3. On finish/skip: `router.replace('/workspace')`; shell mounts with sidebar built from selected services (stagger 40ms) and assistant home.
4. Reload mid-transition: config exists → `/workspace` home directly (transition never re-plays).

---

## 4. Workspace shell

### 4.1 Desktop layout (≥1200px)

```
RTL inline direction →
┌──────────────────────────────────────────────────────────────────────────────┐
│ [Sidebar: inline-start = RIGHT] │ [Main area]              │ [Assistant dock]│
│ 248px expanded / 72px collapsed │ minmax(0, 1fr)           │ clamp(360–420px)│
│ ┌─────────────────────────────┐ │ ┌──────────────────────┐ │ ┌─────────────┐ │
│ │ TETRA mark + wordmark       │ │ │ App topbar (60px)    │ │ │ Dock header │ │
│ │ ─────────────────────────── │ │ │ page title · badge · │ │ │ title, ctx, │ │
│ │ گفتگو (home)                │ │ │ assistant trigger    │ │ │ expand,close│ │
│ │                             │ │ ├──────────────────────┤ │ ├─────────────┤ │
│ │ سرویس‌ها                    │ │ │                      │ │ │ thread      │ │
│ │  • آسیاب                    │ │ │  scrollable content  │ │ │ (scrolls)   │ │
│ │  • بجور                    │ │ │  (container queries) │ │ │             │ │
│ │  • راوی                    │ │ │                      │ │ ├─────────────┤ │
│ │  • دستیار سپیدار            │ │ │                      │ │ │ composer    │ │
│ │ ─────────────────────────── │ │ └──────────────────────┘ │ └─────────────┘ │
│ │ سرویس‌ها و تنظیمات          │ │                          │                 │
│ │ جمع‌کردن نوار کناری         │ │                          │                 │
│ └─────────────────────────────┘ │                          │                 │
└──────────────────────────────────────────────────────────────────────────────┘
```

- Root shell: `height: 100dvh; overflow: hidden; display: grid; grid-template-columns: var(--sidebar-w) minmax(0,1fr) var(--assistant-w); transition: grid-template-columns 220–260ms;` (assistant `--assistant-w: 0px` when closed; sidebar 248/72). RTL places first column on the right automatically. `dir="rtl"` on shell.
- Sidebar and main each scroll internally? **Sidebar**: fixed full height, no scroll unless very short viewport (then nav region scrolls). **Main**: its own scroll container (`overflow-y: auto; overscroll-behavior: contain`); topbar sticky at top of main. **Assistant dock**: its own header/thread/composer, full height of shell.
- Main content max-width: 1080px for service pages, 780px for assistant home/full page; padding `clamp(20px, 3vw, 36px)`; `container-type: inline-size` so cards/tables reflow when the dock opens (e.g. 2-column stats/panels collapse to 1 column below ~680px main width) rather than squishing.
- Visual separation: 1px `border-subtle` between columns; white surfaces; `canvas-soft` behind content benches. No glass except assistant composer bar / popovers.

### 4.2 Persistent sidebar spec

| Region | Expanded (248px) | Collapsed (72px) |
|---|---|---|
| Brand header | TETRA mark + wordmark; link to `/workspace` | TETRA mark icon only; link to `/workspace` |
| Primary nav | «گفتگو» with assistant glyph; active when on `/workspace` or `/workspace/assistant` | icon only, tooltip «گفتگو» |
| Section label | «سرویس‌ها» (caption, ink-600); hidden if zero services? Keep label hidden when none, show subtle line «سرویسی فعال نیست» + link to settings in expanded mode | hidden |
| Service items | Only `services[id] === true`, fixed order آسیاب، بجور، راوی، دستیار سپیدار. Module glyph 22px + Persian name; 44px row height; radius 14px; active = module-50 bg + module-700 text + 3px inline-start rail + shared layout pill. Hover `canvas-soft`. | 44px icon buttons centered; module-tinted active tile; tooltip with service name on hover/focus |
| Bottom utilities | «سرویس‌ها و تنظیمات» → `/workspace/settings` (sliders icon); collapse toggle with label «جمعکردن نوار کناری» / «باز کردن نوار کناری» (`aria-expanded`); caption «نسخه نمایشی» | Settings icon + collapse/expand icon; tooltips |
| No submenus | Never render service tabs in sidebar | — |

- Collapsed state persisted in `tetra.workspace.ui.v1`; smooth width transition (motion doc §6.2).
- Active route detection: `/workspace` home exact; `/workspace/assistant` highlights گفتگو; service pages highlight matching service; `/workspace/settings` highlights settings row.
- Keyboard: `<nav aria-label="ناوبری محیط کار">`; `aria-current="page"`; roving not needed (plain links/buttons); collapse toggle `aria-label` reflects action; tooltips appear on hover and focus.
- Collapsed mode keeps 44px hit areas; no horizontal scrollbar; icons aligned to same center axis as expanded (prevent layout jump).

### 4.3 App topbar (inside main column)
- Height 60px; white background, bottom hairline; sticky top; padding inline 20–28px.
- Start side: on mobile `<768` a menu button («باز کردن ناوبری», 44px) + current page title; on desktop a subtle breadcrumb-like title: «محیط کار / آسیاب» or just page title in `body-sm` Medium (ink-700).
- End side: `DemoDataBadge` «داده نمایشی» (workspace service pages) or «پیشنمایش نمایشی» (home/assistant); **AssistantTriggerIcon** button (36–40px, brand mark glyph, `aria-label="باز کردن دستیار تترا"`, `aria-expanded`, tooltip «دستیار تترا (Alt+A)»); when on `/workspace/assistant`, trigger is replaced by a back link «بازگشت به محیط کار» or hidden.
- On mobile, topbar also shows menu button (opens sidebar drawer — drawer over content is acceptable for navigation; only the assistant panel must not overlay).
- Primary CTA inside workspace: add a subtle outlined button «درخواست دمو» in sidebar bottom area or topbar? Requirement: Workspace should own appropriate app nav; conversion path still needed. Decision: place a compact secondary button «درخواست دمو» at the bottom of the expanded sidebar (above settings) and as a menu item in the mobile drawer + a quiet link in settings; not in topbar to avoid crowding. Under 768, topbar has assistant trigger; drawer contains «درخواست دمو» link to `/demo`.

### 4.4 Mobile / compact behavior

| Breakpoint | Sidebar | Main | Assistant |
|---|---|---|---|
| Desktop `≥1200` | Persistent, 248/72px, in grid | Resizes when dock opens | Docked column `clamp(360px, 28vw, 420px)`, never overlays |
| Compact `768–1199` | Persistent, **icon-only by default** (72px); expand toggle overlays? No — allow expand to 248px in-grid, main shrinks; default collapsed persisted. | Container queries reflow; tables horizontal scroll within their panel. | Docked column `360px` (clamp lower bound); main shrinks; if main width would fall below 420px, dock switches to full-view replacement mode. |
| Mobile `<768` | Off-canvas drawer from RTL start (right), 300px wide, focus-trapped, closes on route select/Escape/scrim; topbar menu button opens it | Full width | **Full-view replacement** inside main region (route `/workspace/assistant` or internal view state); never overlays content; back returns to previous view. Opening assistant navigates/animates view swap 220ms. Composer respects `env(safe-area-inset-bottom)`. |

- Tables in Workspace: wrapper with `overflow-x: auto` + sticky first meaningful column? Keep simple horizontal scroll with visible scrollbar and `tabindex="0"` region labelled; on narrow container switch some tables to stacked definition rows (Ravi result table, Sepidar goods) via container queries. No page-level horizontal overflow at 320px.
- Service tab bars: horizontal scroll with fade edge if overflowing; never wrap into two messy rows on mobile; `role="tablist"` with arrow keys + automatic activation.

---

## 5. Assistant-first home (`/workspace`)

### 5.1 Empty state (no messages yet)
- Centered vertically in main scroll area with generous whitespace; max-width 720px.
- Small animated-but-quiet assistant glyph above (state-driven; no idle loop); H1 (`h2`-scale display): «سلام. امروز چه سؤالی از اطلاعات سازمانتان دارید؟»
- Lead: «می‌توانید مستقیم بپرسید، یا از یکی از سرویس‌های فعال شروع کنید.» If zero services: «هنوز سرویسی فعال نیست؛ از «سرویس‌ها و تنظیمات» می‌توانید سرویسهای موردنیازتان را فعال کنید.」
- **Context chips** row: «عمومی تترا» + each active service (module glyph + name); selected chip has module tint/border; this sets the conversation context for the composer (same context store as dock). Default: عمومی تترا.
- **Composer:** large rounded (24px) white surface, hairline border, `shadow-sm`, focus-within brand ring; auto-growing textarea (2 rows initial, max 6 rows) placeholder «سؤال خود را بنویسید…»; end-side circular send button (`aria-label="ارسال پیام"`, disabled when trimmed empty); helper line below: «Enter برای ارسال · Shift+Enter برای خط جدید» (hidden on touch where Enter inserts newline and the button sends). No attachment, mic, or web-search controls (not documented → omitted).
- **Suggestion chips** (max 4, wrap; filtered to active services; click sends the prompt as user message):
  - General: «تترا چطور به تصمیمگیری کمک میکند؟»
  - آسیاب: «از قراردادهای تأمینکنندگان چه نکات مهمی در اسناد هست؟»
  - بجور: «مهمترین خبرهای این هفته درباره رقبا چیست؟»
  - راوی: «روند فروش شش ماه گذشته را نشان بده»
  - دستیار سپیدار: «قیمت و موجودی یک کالای نمونه چقدر است؟»
- Tiny footer note: «این محیط یک نسخه نمایشی است؛ پاسخها از پیش تعیین شدهاند و به داده واقعی متصل نیست.»
- No KPI cards, no charts, no dashboard widgets, no activity feed.

### 5.2 Conversing on home
- On first send: hero block collapses upward (height/opacity 200ms; instant reduced motion) and converts to a thread layout (max-width 780px) with composer docked at bottom of main scroll region (sticky bottom with white fade above; not fixed over whole viewport).
- Messages: user bubble aligned to inline-start (right in RTL) brand-900 bg/white text; assistant aligned inline-start as well? For readability in RTL assistant-first UIs, both groups start at the right with distinct surfaces: user message = brand-900 tinted surface (`brand-50` border brand-200, ink-900 text) OR solid brand-900 with white text; assistant = white surface with hairline border and a small TETRA glyph avatar, plus meta row «دستیار تترا · پاسخ نمایشی» and context chip. Decision: user = brand-900 bg / white text (max-width 78%); assistant = white surface + border (max-width 88%) with avatar. System/context line uses caption ink-600.
- Mock assistant latency 500–800ms with thinking indicator; reply text can include a structured `DemoBlock` (e.g., small ordered steps, link chips to the relevant service page, or a tiny mock result table clearly labelled). No fake citations to real sources.
- After reply, follow-up suggestions (≤ 3) related to the context; clicking sends.
- Thread actions in a slim row above composer: context chips (same as empty state, compact), «گفتگوی جدید» (clears thread with confirm? simple immediate clear + rotate icon; no modal needed), expand icon «باز کردن در صفحه گفتگو» → `/workspace/assistant` (carries thread).
- Thread persists in memory across workspace navigation (React context) and survives resolving to `/workspace/assistant`; **not** persisted to storage (refresh resets chat; config persists). Document clearly in assumptions.

### 5.3 Scripted assistant engine (prototype)
- Deterministic keyword/intent router keyed by `context` + `activeServices`; no network, no model calls. Each reply is a typed `AssistantReply` with `text`, optional `blocks`, optional `followUps`.
- All assistant messages carry `demo: true` → UI renders «پاسخ نمایشی» badge.
- Out-of-scope/inactive-service handling:
  - Question about an inactive module → «این سرویس در محیط کار فعلی فعال نیست. می‌توانید از «سرویسها و تنظیمات» آن را فعال کنید.» + link chip to settings. Never simulate access to inactive data.
  - Unknown question → honest fallback: «در این نسخه نمایشی، پاسخ آمادهای برای این پرسش ندارم. می‌توانید یکی از پیشنهادهای زیر را امتحان کنید یا درباره قابلیتهای تترا بپرسید.» + suggestion chips. No hallucinated answer.
  - Anything touching unsupported capabilities (e.g., «فاکتور نهایی را ثبت کن», «به اینترنت وصل شو») → explains prototype scope + documented product capability boundary (e.g., Sepidar: پیشفاکتور آماده و برای ثبت ارسال میشود؛ ثبت نهایی در نسخه نمایشی انجام نمیشود).
- Canonical scripted intents (content lives in `src/content/workspace/assistant.ts` in implementation): general intro/what is TETRA/how to start/pricing? (pricing not provided → «اطلاعات قیمتگذاری در این نسخه ارائه نشده؛ در جلسه دمو بررسی میشود»), product overviews, each service's sample prompt(s), cross-service example («از اسناد و اخبار، خلاصهای برای تحلیل فروش بساز» → explains how آسیاب و بجور داده را آماده میکنند و راوی روی پایگاه داده پرسش میکند، با ارجاع به سرویسهای فعال), zero-service guidance.
- Engine interface (keeps future real backend swappable):
  ```ts
  type AssistantContext = "general" | ServiceId;
  interface AssistantRequest { text: string; context: AssistantContext; activeServices: ServiceId[]; history: AssistantMessage[]; }
  interface AssistantReply { text: string; blocks?: DemoBlock[]; followUps?: string[]; demo: true; }
  interface AssistantEngine { reply(req: AssistantRequest): Promise<AssistantReply>; }
  ```
  Mock latency via `setTimeout` 500–800ms; no real fetch; abortable on «گفتگوی جدید»/unmount.

---

## 6. Global assistant dock & full page

### 6.1 Trigger & access
- `AssistantTriggerIcon` in workspace topbar on every shell page (except `/workspace/assistant` where back/new controls exist). Tooltip «دستیار تترا (Alt+A)». Keyboard shortcut `Alt+A` toggles dock on desktop/compact; ignored while typing in inputs? Standard: allow `Alt+A` always (Alt modifier unlikely in Persian typing).
- Also contextual entry links on service pages («پرسش از دستیار درباره آسیاب») open the dock with that service context pre-selected.
- On mobile, trigger opens full-view assistant (`/workspace/assistant` or view state) with context carried.

### 6.2 Docked panel anatomy (compact & desktop)
1. **Header (56px, white + hairline bottom):** small assistant glyph + title «دستیار تترا»; context selector button showing current context chip + chevron (opens popover list with «عمومی تترا» + activated services, check on selected, description line; disabled/inactive services absent); expand icon button (`aria-label="باز کردن در صفحه گفتگو"` → `/workspace/assistant`); close icon (`aria-label="بستن دستیار"`, Escape equivalent).
2. **Context strip / notice:** if context is a service, thin module-tinted line with module icon + «حالت زمینه: آسیاب» (optional, keeps orientation clear). Context resets to «عمومی تترا» if that service is deactivated.
3. **Thread region** (`flex: 1; overflow-y: auto`): same message components as home/full page. Empty dock state: short welcome «چه کمکی از دست من برمیآید؟», current-context suggestions (≤ 3), notice «پاسخها نمایشیاند». Auto-scroll to bottom on new messages (instant if reduced motion).
4. **Composer (bottom, white/glass surface, safe-area padding mobile):** textarea auto-grow (1–4 rows), helper: current context shown as small chip inside composer top row (click opens context menu) — or rely on header; keep header selector + tiny chip label «زمینه: راوی»; send button; disclaimer microcopy «پاسخهای این نسخه نمایشی از پیش تعیینشدهاند.» (one line, 12px ink-500, can be hidden when panel height < 560 via container query? Keep visible but `title` if cramped; simpler keep one-line).

### 6.3 Layout resize guarantee
- Dock width toggles CSS variable `--assistant-w` on the shell grid; `main` column shares remaining space and reflows via container queries. **No `position: fixed/absolute` overlay of the panel.** Panel has its own scroll; main keeps its own scroll position.
- When dock opens on compact widths where remaining main width < 420px, automatically switch to mobile behavior: navigate to `/workspace/assistant` full-view (main content replaced, sidebar stays/icon rail) rather than squeezing content below usable width. Implementation: `ResizeObserver`/container query; threshold 420px main width.
- On `/workspace/assistant`, dock state is forced closed (`--assistant-w: 0`) so content is not duplicated; returning to a service reopens dock only if user had it open (persisted in session UI state).

### 6.4 Full conversation page (`/workspace/assistant`)
- Full main area (max-width 840px centered), topbar title «دستیار تترا» with «گفتگوی جدید» and back link «بازگشت» (history back or `/workspace`).
- Context chips row (same component), thread, composer anchored at bottom of main column with white gradient fade above (non-blocking, no content hidden under it: padding-bottom equals composer height).
- No dock on this route; opening assistant from another page while thread exists reuses it.
- Mobile: this is the canonical assistant view; back returns to previous route stored in session UI state (default `/workspace`).

### 6.5 Context modes
- Modes: `general` («عمومی تترا») + activated services only.
- General mode can answer cross-service questions and describe all TETRA products; it must not pretend to query inactive services. If the user asks a data question in general mode that a service could answer, reply may offer a link/chip «پرسش در زمینهٔ راوی» (switches context) when that service is active.
- Service context scopes suggestions and replies to that module; still aware of `activeServices` for cross-service guidance.
- Context selector never shows inactive services (except a settings hint link at bottom of popover: «مدیریت سرویسها» → `/workspace/settings`).

---

## 7. Service pages (central content IA)

### 7.0 Shared service page chrome
- Content header block: module chip (glyph + name, module-50 bg/700 text) + «داده نمایشی» badge; H1 (24–28px Medium): page title; one-line description; optional quiet action «پرسش از دستیار» (opens dock with context = service).
- Internal tab bar (`role="tablist"`, underline/pill indicator with `layoutId`, horizontal scroll on narrow containers, keyboard arrow navigation). Tabs control only the panel below; URL query `?tab=` synced with `router.replace(..., { scroll: false })` (or `window.history.replaceState` to avoid server round-trip; App Router `replace` with `scroll:false` acceptable).
- Panel content on white cards/benches; all tables have text alternatives; every page shows a persistent micro-notice footer: «این صفحه یک نمایش تعاملی با دادههای نمایشی است؛ به سامانه واقعی متصل نیست.»
- All content is deterministic sample data; interactions update local component state (reset on reload), no network.

### 7.1 آسیاب — `/workspace/asiyab`

Tabs: **کتابخانه اسناد** (`library`, default) · **پردازش** (`pipeline`) · **جستوجوی مفهومی** (`search`)

| Tab | Content & layout | Demo interactions | Empty/edge states |
|---|---|---|---|
| کتابخانه اسناد | Header stats line (not KPI cards): «۸ سند نمایشی · ۵ نوع فایل». Search input «جستوجو در نام و متن اسناد…»; filter chips by type: همه، PDF، Word، Excel، تصویر، صوت. Document list (rows): type glyph tile, title, type chip, size/pages or duration, date (Persian), status badge (پردازششده / در صف / نیاز به بازبینی OCR). Selecting a row opens inline detail panel (split layout on wide container: list start, detail end; stacked on narrow) showing metadata grid, extracted-text excerpt (RTL, line-clamped with «مشاهده متن کامل» expand), tags, and «پرسش از دستیار درباره این سند» link. | Search filters list as typed (client-side); type chips filter; row selection updates detail panel (fade 140ms); excerpt expands/collapses (200ms). No upload button (not in demo scope; note if needed: «افزودن سند در نسخه نمایشی غیرفعال است»). | No results → EmptyState «سندی با این مشخصات پیدا نشد» + clear-filter action. |
| پردازش | Pipeline status summary as a horizontal 5-stage strip matching product workflow: شناسایی نوع → استخراج / OCR / رونویسی → پاکسازی → برداریسازی و دستهبندی → ذخیره در پایگاه داده. Below: queue of 4 demo items with stage progress (e.g., مصاحبه با مشتری.mp3 at «رونویسی»، اسکن فاکتور خرید.jpg at «OCR»، گزارش بازار.png در صف، قرارداد تأمین قطعات.pdf تکمیلشده). Selecting an item shows per-file step timeline with statuses (انجامشده / در حال انجام / در انتظار) and output summary. | Selecting queue item switches step detail (160ms); «شبیهسازی پردازش نمایشی» button on a queued item advances it one stage once (state only, no loop) — clearly labelled نمایشی. | All done → summary line «همه موارد نمونه پردازش شدهاند (نمایشی)». |
| جستوجوی مفهومی | Search composer: input + example query chips («شرایط پرداخت قراردادهای تأمین», «تعهدات مربوط به گارانتی», «تصمیمهای جلسه فروش»). Results list: document title + matched excerpt with highlighted phrase + relevance chip (بسیار مرتبط / مرتبط) + tag; footer note «نتایج و امتیازها نمایشیاند». | Submit query or chip → prepends query to sample results filter; if query has no scripted match, show closest sample with label «نتیجه نمایشی نزدیک» or honest empty state; never fabricate beyond sample. | No query yet → guidance + sample chips; no match → honest empty state with suggestions. |

Sample data seed (fictional, all «نمایشی»): 8 documents listed above with statuses, types, sizes (`۲.۴ مگابایت`، `۱۸ صفحه`، `۰۴:۳۲ دقیقه`)، dates in ۱۴۰۵، tags. Extracted excerpts are short invented business-document snippets clearly demo (e.g., «ماده ۴ — شرایط پرداخت: ۳۰٪ پیشپرداخت…»).

### 7.2 بجور — `/workspace/bejoor`

Tabs: **منابع** (`sources`, default) · **جریان پردازش** (`pipeline`) · **خروجیها** (`outputs`)

| Tab | Content & layout | Demo interactions | Empty/edge states |
|---|---|---|---|
| منابع | Summary line «۴ منبع نمونه · بازههای زمانی نمایشی». Source list rows: source icon, name (e.g. «خوراک RSS خبرگزاری اقتصادی نمونه», «سایت رقبای صنعت — نمونه», «کانال تخصصی بازار — نمونه», «سامانه اطلاعرسانی مقررات — نمونه»), type chip (RSS / وب / کانال), interval chip (هر ۶ ساعت / روزانه / هفتگی), last check (relative Persian time مثل «۲ ساعت پیش»), status badge (فعال / متوقف). Row expands inline (accordion/disclosure) showing filters/keywords and destination chips (پایگاه داده، وبسایت، کانال بله، Google Sheets — labelled نمونه). | Expand/collapse row (200ms); toggle «فعال/متوقف» per source (local state, 160ms switch; does not claim real scheduling). No «افزودن منبع» form in prototype (not specified) — a quiet note: «افزودن و تنظیم منابع در نسخه نمایشی شبیهسازی نشده است.» | All paused → note in pipeline tab «همه منابع متوقفاند (نمایشی)». |
| جریان پردازش | Four-stage board horizontal (wraps to 2×2 on narrow container): ۱ دریافت → ۲ استخراج → ۳ پردازش و تولید محتوا → ۴ انتشار. Each stage card: title, one-line description from documented workflow, count of demo items at that stage, 2 sample items. Clicking a stage opens detail strip below with capabilities (e.g., استخراج: «متن اصلی مطالب و شناسایی موارد تکراری»؛ پردازش: «فیلتر بر اساس کلیدواژه و ارتباط مفهومی، امتیازدهی، خلاصه/ترجمه»؛ انتشار: «ارسال به مقصدهای تعیینشده، خودکار یا با تأیید کارشناس»). | Select stage (140ms detail swap). No auto-advancing simulation loops; a single «نمایش گام بعدی (نمایشی)» button moves one sample item to next stage, up to publication; resets on reload. | — |
| خروجیها | Digest cards (3–4 demo items): title, summary (2 sentences), source count, relative time, destination chips, status badge («در انتظار تأیید کارشناس» / «منتشرشده»). Top control: segmented «انتشار خودکار / تأیید کارشناس» (illustrative setting, local state) with helper text «در حالت تأیید کارشناس، خروجی پیش از انتشار برای بررسی شما آماده میشود.» Note: not a real global switch; label as نمایشی. | Approve pending digest («تأیید و انتشار (نمایشی)») → status changes to «منتشرشده» with 200ms chip morph; toggle model changes description and status hint (not retroactive fake history). | No pending items → «همه خروجیهای نمونه بررسی شدهاند». |

All source names/items are clearly fictional with «نمونه» suffix or «داده نمایشی» badge; no real news headlines presented as fact.

### 7.3 راوی — `/workspace/ravi`

Tabs: **پرسش و تحلیل** (`ask`, default) · **پایگاههای داده** (`databases`)

| Tab | Content & layout | Demo interactions | Empty/edge states |
|---|---|---|---|
| پرسش و تحلیل | Top: question composer («سؤال خود را درباره دادهها بنویسید…») + sample question chips (3): «فروش شش ماه گذشته چه روندی داشته؟» / «کدام دسته محصول بیشترین سهم فروش را دارد؟» / «مقایسه فروش دو فصل اخیر». Run button «اجرای پرسش (نمایشی)». Below: **Step trace** (4 compact steps): فهم سؤال و ساختار داده → تولید کوئری → اجرای کنترلشده → پاسخ. Step 2 expands to SQL preview block (LTR monospace, `dir="ltr"`, sample valid-looking SQL over demo tables) with caption «کوئری نمایشی». Result panel: header + view switcher «نمودار / جدول»; KPI strip (3 items max, e.g. جمع فروش، میانگین ماهانه، بیشترین دسته)، SVG chart (bar or line per sample question), data table alternative (switching view; table is also in DOM for screen readers with caption). Actions: «دریافت CSV» (client-side Blob download of demo rows, filename Persian/Latin-safe e.g. `ravi-demo-sales.csv`), «پرسش جدید». **Scenario card** below result (only when relevant to sample or always as a separate sub-card): title «سناریوسازی (در صورت پشتیبانی)» + badge «نمایشی»، selector «رشد فروش ماه آینده: ۰٪ / ۵٪ / ۱۰٪»، small result line/table «اثر بر جمع فروش در سناریوی نمایشی» + permanent disclaimer «این اعداد صرفاً برای نمایش نحوه سناریوسازیاند و پیشبینی قطعی نیستند.» | Choose sample chip → populates + runs; custom text → engine matches known keywords to nearest scripted question; if none, honest response: «در نسخه نمایشی فقط سؤالهای نمونه قابل اجرا هستند» + chips (never fake SQL/answer). Run sequence plays steps (~1.4s; reduced motion instant). Chart/table switch; CSV download real (demo rows); scenario selection updates numbers instantly/fade (no count-up). SQL shown as static demo string. | Initial state before any run: show default sample question preloaded with result? Decision: show default question chip selected and result rendered statically (so page has content on first load, no surprise animation loop); clicking run re-plays sequence once per action. Empty question → run disabled. |
| پایگاههای داده | List of 3 demo database cards: «پایگاه داده فروش — PostgreSQL» (فعال، نمایشی)، «پایگاه داده مالی — SQL Server» (فعال، نمایشی)، «پایگاه داده محلی — SQLite» (فعال، نمایشی). Each card shows: نوع پایگاه داده، وضعیت اتصال (نمایشی)، توضیح کوتاه کاربرد، and controls summary line: «دسترسی SQL در پیکربندی مستندشده فقطخواندنی؛ محدودیت تعداد رکورد و زمان اجرا قابل تنظیم.» Hover/focus hint of example tables (فروش، سفارشها، مشتریان) as static chips. No credentials, hostnames, connection forms; no «افزودن پایگاه داده» form. | Read-only info cards; expandable «جزئیات نمایشی» disclosure reveals table/column listing for the demo schema (display-only). | — |

SQL demo datasets (all labels نمایشی): monthly sales table (۶ ماه: فروردین تا شهریور ۱۴۰۵ or ماههای ۱ تا ۶; label months in Persian), category share (۴ categories), regional split optional. Values realistic but modest (e.g., میلیون تومان); numbers formatted Persian digits in UI, CSV uses Latin digits for portability.

### 7.4 دستیار سپیدار — `/workspace/sepidar`

**Role switch (نمایشی)** at top of service header: segmented control «کارشناس فروش» / «مدیر» / «مدیر سیستم» (default کارشناس فروش); caption «نقشها فقط برای نمایش سطح دسترسیاند و ورود واقعی وجود ندارد.» Role switch changes visible tabs/actions:

| Role | Tabs visible | Actions allowed (demo) |
|---|---|---|
| کارشناس فروش | کالاها و موجودی، مشتریان و فاکتورها، پیشفاکتور | Search/view goods, customers, invoices; build proforma and «ارسال برای ثبت (نمایشی)» |
| مدیر | + گزارشها | All sales actions + managerial report views (`reports`) |
| مدیر سیستم | + گزارشها + همگامسازی و دسترسی | All + sync status & user/access table (`sync`); proforma sending also allowed (assumption, see register) |

If current tab becomes unavailable after role switch, fall back to `goods` with 140ms fade.

Tabs: **کالاها و موجودی** (`goods`, default) · **مشتریان و فاکتورها** (`customers`) · **پیشفاکتور** (`proforma`) · **گزارشها** (`reports`, مدیر+) · **همگامسازی و دسترسی** (`sync`, مدیر سیستم)

| Tab | Content & layout | Demo interactions | Notes/guards |
|---|---|---|---|
| کالاها و موجودی | Search input «جستوجوی نام یا کد کالا…»; 6–8 demo goods table: کد کالا، نام کالا، واحد، قیمت واحد (تومان)، موجودی، وضعیت (موجود / موجودی کم / ناموجود). Summary line «۶ کالای نمونه · داده نمایشی». | Live client filter by name/code; row click expands stock detail line (warehouse + last movement demo) — no edit capability. | Prices formatted Persian digits + «تومان»؛ no tax or discount logic. |
| مشتریان و فاکتورها | Split or list+detail: 4 demo customers (e.g. «شرکت نمونه آریا», «فروشگاه نمونه پارس», «مجموعه نمونه مهر», «شرکت نمونه کاسپین») with city; selecting customer shows profile line (code, contact placeholder omitted) + invoice history table: شماره فاکتور، تاریخ، مبلغ کل، وضعیت (ثبتشده / تسویهشده — demo labels). | Select customer → invoice table updates (160ms). | No editable customer data; invoice details read-only; no accounting operations beyond viewing. |
| پیشفاکتور | Builder inside content: customer select (demo customers); line items list (rows: کالا select from demo goods, تعداد stepper ۱+, قیمت واحد auto-filled editable? Keep price auto-filled read-only for simplicity; remove row button); «افزودن ردیف» button; totals block «جمع اقلام» computed client-side from rows; note «مالیات و تخفیف در این نمایش محاسبه نمیشود.» Actions: «ذخیره پیشنویس (نمایشی)» and «ارسال برای ثبت در سپیدار (نمایشی)» (disabled for empty items; requires at least one item + customer). On send: status chip → «آماده ثبت در سپیدار (نمایشی)»; explanatory line «در نسخه نمایشی هیچ دادهای به سپیدار ارسال نمیشود؛ ثبت نهایی از مسیر اتصال واقعی انجام خواهد شد.» | Add/remove row (200/160ms); quantity stepper; totals update; save draft keeps local state and shows toast; send-for-registration swaps status + disables further edits until «ویرایش جدید». | No invoice number generated/claimed as registered; draft id like «پیشنویس نمایشی ۱». Tax omitted (assumption). |
| گزارشها (مدیر+) | 2–3 compact demo report cards/rows: «فروش بر اساس مشتری (نمایشی)» small bar chart + table toggle; «وضعیت موجودی (نمایشی)» list of low-stock items; note «برخی گزارشها در استقرار واقعی میتوانند از مسیر اتصال فقطخواندنی SQL Server سپیدار دریافت شوند.» | View chart/table toggle; no export needed (or CSV demo like Ravi). | Guarded by role/URL; accessing `?tab=reports` as کارشناس فروش → fallback goods + notice. |
| همگامسازی و دسترسی (مدیر سیستم) | **Sync card:** «آخرین همگامسازی نمایشی: امروز، ۱۰:۲۴» + interval «همگامسازی دورهای» + status «موفق (نمایشی)» + recent log list (۴ events: دریافت کالاها، بهروزرسانی قیمتها، همگامسازی مشتریان، بررسی موجودی) labelled demo; **Users & access table:** 3 demo users (نام نمونه، نقش، وضعیت فعال) reflecting the 3 roles; no add/edit user actions (only display of access levels). | Disclosure toggles for log details; «همگامسازی نمایشی» button triggers a one-shot status progress 600ms then appends a demo log row with current relative label? Use static «همین حالا (نمایشی)». | No real credentials/emails; fictional names only. |

All Sepidar wording reinforces: **«سپیدار همچنان سامانه اصلی ثبت اطلاعات است.»** Prototype only demonstrates access/usage layer; no accounting features beyond documented: goods/prices, stock/warehouse, customers/invoice history, managerial reports, proforma + send for registration, user/access management, sync status/activity log.

---

## 8. Settings (`/workspace/settings`)

- Page header: H1 «سرویسها و تنظیمات»; caption «محیط کار نمایشی · تغییرات فقط در همین مرورگر ذخیره میشود.»
- **Section 1 — سرویسهای فعال:** same 4 rows as setup (question label, helper, module chip, Yes/No segmented control) but compact list without hero; toggling applies immediately:
  - ON: add to sidebar (stagger 40ms), toast ««راوی» به محیط کار اضافه شد».
  - OFF: remove from sidebar; if current route belongs to that service → `router.replace('/workspace')` + toast ««راوی» از محیط کار برداشته شد؛ هر زمان بخواهید میتوانید دوباره فعالش کنید.» Assistant context falls back to «عمومی تترا» if it was that service. Thread history keeps old messages (tagged context) but new replies respect active services. If disabling the last service → sidebar shows only گفتگو/تنظیمات; home empty state shows zero-service guidance.
  - Persist immediately; no «ذخیره» button.
- **Section 2 — گفتگو:** «گفتگوی جدید» button clears thread (disabled when empty) + note «گفتگوها در حافظه همین نشست نگه داشته میشوند و با بازخوانی صفحه پاک میشوند.» (No other chat settings.)
- **Section 3 — داده نمایشی:** «بازنشانی محیط کار» opens accessible confirmation dialog: «همه تنظیمات و گفتگوها پاک میشوند و دوباره به صفحه ساخت محیط کار میروید.» Confirm → clears localStorage workspace keys + chat context → `/workspace/setup`. Cancel closes, focus returns.
- **Section 4 — درباره این نسخه:** short honest note (frontend prototype; no backend/LLM connection; all data fictional; demo request via `/demo`). Compact button/link «درخواست دمو» → `/demo`.
- No account/profile, password, security, billing, notification, or integration settings (not specified → omitted, register entry).

---

## 9. State model & persistence

```ts
type ServiceId = "asiyab" | "bejoor" | "ravi" | "sepidar";
type AssistantContext = "general" | ServiceId;

interface WorkspaceConfig {
  version: 1;
  services: Record<ServiceId, boolean>;
  configuredAt: string; // ISO
}

interface WorkspaceUIState {
  sidebarCollapsed: boolean;         // persisted
  assistantOpen: boolean;            // session only (in-memory)
  assistantContext: AssistantContext; // session only; reset to general if service inactive
}

interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  context: AssistantContext;
  text: string;
  blocks?: DemoBlock[];
  followUps?: string[];
  demo: boolean; // true for all scripted assistant replies
  createdAt: number;
}
```

| Key | Storage | Contents | Validation/fallback |
|---|---|---|---|
| `tetra.workspace.config.v1` | `localStorage` | `WorkspaceConfig` JSON | Schema guard; invalid/missing → treat unconfigured (redirect setup). Migrations keyed by `version` (only v1 now). |
| `tetra.workspace.ui.v1` | `localStorage` | `{ sidebarCollapsed: boolean }` only | Invalid → defaults `false`. |
| Chat thread & last route | React context (memory) | messages, active conversation, last non-assistant route for mobile back | Reset on full page reload; no storage (demo). |

- `WorkspaceProvider` (client): holds config + UI + chat + actions (`setServices`, `toggleService`, `resetWorkspace`, `setSidebarCollapsed`, `openAssistant`, `closeAssistant`, `setAssistantContext`, `sendMessage`, `newConversation`), derived `activeServices: ServiceId[]` in canonical order. Storage writes in actions (guarded try/catch).
- First-load guard: `hydrated` flag; before hydration render a neutral shell splash (white, centered small TETRA mark) — no sidebar flash. `/workspace/*` without config → replace to `/workspace/setup`; `/workspace/setup` with config → replace to `/workspace`; service route without that service enabled → replace to `/workspace` and set a transient notice toast.
- Tab state: service tabs live in URL `?tab=` when valid for role/config; invalid values fall back to default without error.

---

## 10. Responsive summary (Workspace)

| Element | ≥1200px | 768–1199px | <768px |
|---|---|---|---|
| Sidebar | Expanded 248px / collapsed 72px persisted | Icon-only 72px default; expandable to 248px in-grid | Drawer (300px) from right; topbar menu button; focus trap |
| Topbar | Title + demo badge + assistant trigger | Same, condensed | Menu button + title + assistant trigger |
| Assistant | Docked 360–420px grid column; main resizes | Docked 360px; if main < 420px → full-view swap | Full-view replacement (never overlay); back returns |
| Home composer | Centered 720px | Same, fluid | Full-width minus 16px padding; send button remains visible |
| Service tabs | Horizontal tab bar | Horizontal scroll | Horizontal scroll; active tab scrolled into view |
| Tables | Full columns | Scroll container inside panel | Scroll container or stacked rows; no page overflow |
| Setup page | Centered 760px | Same | Full width, controls stack under row title if < 420px |

---

## 11. Accessibility & keyboard map (Workspace)

- Landmarks: sidebar `<nav aria-label="ناوبری محیط کار">`, main `<main id="workspace-main">`, assistant dock `<aside aria-label="دستیار تترا">`; skip link «رفتن به محتوای اصلی» first focusable.
- Focus: on route change, focus moves to the main heading container (`tabIndex={-1}`) and scroll resets main; sidebar retains logical focus order. Drawer/dialog focus trap + restore. Assistant dock open focuses composer; close/Escape returns focus to trigger. Context popover: Escape closes popover first, then dock on second Escape.
- Shortcuts: `Alt+A` toggle dock (desktop/compact); `Escape` closes topmost layer (popover → dock / drawer / dialog); standard Arrow keys in tablists, radiogroups, selects; Enter sends in composer (Shift+Enter newline) on non-touch keyboards.
- Live regions: a single polite `aria-live` region announces assistant reply completion («پاسخ نمایشی دریافت شد»), form success, service toggles, toast messages; typing indicator is `aria-hidden` textual status for SR («در حال آمادهسازی پاسخ…»).
- Config radiogroups: each question is a `fieldset`/`radiogroup` with `legend`/`aria-labelledby`; «بله»/«خیر» radios; selected module name is helper text, not sole label.
- Tabs implement `aria-selected`, `aria-controls`, roving tabindex; panels `role="tabpanel"` labelled by tab; URL sync doesn't steal focus.
- Tables: `<caption>` (visible or sr-only), `scope="col"/"row"`, numeric cells aligned logically; chart views paired with table alternative.
- Tooltips: hover + focus, Escape dismiss, 150ms delay; never contain essential-only information; icon buttons have `aria-label`.
- Reduced motion: see motion doc §7 (dock resize instant, no assembly transition, messages immediate).
- Color: module colors never alone encode status; role/status chips include text. Focus rings visible on module-tinted surfaces (brand-600 ring with white offset).
- Touch targets ≥44px for sidebar, tabs, composer buttons, segmented controls; tables allow comfortable row height 44–48px.

---

## 12. Sample data inventory (all fictional, labelled نمایشی)

Central fictional context: «شرکت بازرگانی نمونه آریا» — explicitly demo; no real customer/company implied.

| Dataset | Count | Fields | Where used |
|---|---|---|---|
| Asiyab documents | 8 | id, title, type (PDF/Word/Excel/تصویر/صوت), size/pages/duration, date (۱۴۰۵), status, tags, excerpt (2–4 lines), pipeline stage | Library, Pipeline queue, Semantic search |
| Asiyab semantic queries | 3 | query, docIds, highlight phrase, relevance label | Search tab |
| Bejoor sources | 4 | name (with «نمونه»), type (RSS/وب/کانال), interval, lastCheckedLabel, status, keywords, destinations | Sources, Pipeline counts |
| Bejoor digest items | 4 | title, summary, sourceCount, timeLabel, destination chips, status (pending/published) | Outputs, Pipeline |
| Ravi databases | 3 | name, engine (PostgreSQL/SQL Server/SQLite), status, purpose, demo tables | Databases tab |
| Ravi sample questions | 3 | text, sql, kpis (3), chart spec, rows (table), insight sentence, scenario relevance | Ask tab |
| Sepidar goods | 6–8 | code, name, unit, unitPrice (تومان), stock, stockStatus, warehouse | Goods, Proforma, Reports |
| Sepidar customers | 4 | code, name, city, invoices[] | Customers, Proforma |
| Sepidar invoices | 8–10 | number, date (۱۴۰۵), customerId, total, status | Customer history |
| Sepidar demo users | 3 | displayName, role, active | Sync & access |
| Sync log events | 4 | label, timeLabel, status | Sync & access |
| Assistant scripted intents | ~14–18 | context, keywords, reply text, blocks, followUps | Mock engine |

Rules: Persian digits in UI strings, Latin digits in CSV exports; dates relative or ۱۴۰۵ demo; no real personal data (no phone numbers, emails, national IDs); all names include «نمونه» or are generic («کالای نمونه A»). Numbers in charts/tables must be internally consistent within their demo dataset (e.g., totals equal sum of rows).
