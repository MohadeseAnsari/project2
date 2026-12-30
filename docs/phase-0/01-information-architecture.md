# 01 — Sitemap, Page Hierarchy & User Journeys

Depends on: `README.md` · Feeds: components (05), technical architecture (06), Workspace IA (04)

---

## 1. Experience model

Two clearly separated surfaces under one brand:

1. **Public website** — editorial storytelling and business-value communication for CEOs, owners and senior managers. Floating glass header, calm white canvas, cinematic story.
2. **Workspace (`/workspace`)** — assistant-first interactive demo environment with its own application shell. It never reuses the marketing header/footer.

Primary conversion goal: **درخواست دمو** (`/demo`).
Secondary conversion goal: **آشنایی با محیط کار تترا** (`/workspace`).

Language: Persian / RTL everywhere. URLs are stable Latin slugs; visible labels are Persian.

---

## 2. Sitemap

```mermaid
flowchart TD
  H["/ — خانه"] --> P["/products — محصولات"]
  P --> A["/products/asiyab — آسیاب"]
  P --> B["/products/bejoor — بجور"]
  P --> R["/products/ravi — راوی"]
  P --> S["/products/sepidar-assistant — دستیار سپیدار"]
  H --> I["/infrastructure — زیرساخت تترا"]
  H --> So["/solutions — راهکارها"]
  H --> Ab["/about — درباره تترا"]
  H --> D["/demo — درخواست دمو"]
  H --> W["/workspace — محیط کار تترا"]
  W --> Wu["/workspace/setup — ساخت محیط کار"]
  W --> Wa["/workspace/assistant — گفتگوی کامل"]
  W --> Ws["/workspace/asiyab | bejoor | ravi | sepidar"]
  W --> Wset["/workspace/settings — سرویس‌ها و تنظیمات"]
```

| # | Route | Persian label | Primary purpose | Primary CTA | Notes |
|---|---|---|---|---|---|
| 1 | `/` | خانه | Cinematic 9-scene narrative from scattered data to decision | درخواست دمو | Secondary CTA: آشنایی با محیط کار تترا (Scene 9) |
| 2 | `/products` | محصولات | Ecosystem overview; show four modules as one platform, not four apps | درخواست دمو | Each module links to its page |
| 3 | `/products/asiyab` | آسیاب | Internal documents → structured, searchable information | درخواست دمو | Distinct narrative + interactive pipeline demo |
| 4 | `/products/bejoor` | بجور | External sources → monitored, summarized, publishable intelligence | درخواست دمو | Distinct narrative + 4-stage workflow demo |
| 5 | `/products/ravi` | راوی | Natural-language querying & analysis of databases | درخواست دمو | Distinct narrative + question→answer demo |
| 6 | `/products/sepidar-assistant` | دستیار سپیدار | Easier access to Sepidar business data and proforma workflows | درخواست دمو | Distinct narrative + role-based demo |
| 7 | `/infrastructure` | زیرساخت تترا | Compute, internal-network deployment, LLM selection & deployment, link to products | درخواست دمو | Technical credibility without docs-style density |
| 8 | `/solutions` | راهکارها | Problem-first entry: org problem → recommended module combination | درخواست دمو | Not product-first; combinations are suggestions |
| 9 | `/workspace` (+ sub-routes) | محیط کار تترا | Interactive assistant-first prototype demo | درخواست دمو (inside Workspace) | Own app shell; routes in doc 04 |
| 10 | `/about` | درباره تترا | Belief, approach, principles; human-in-command positioning | درخواست دمو | No fake team/stats/testimonials |
| 11 | `/demo` | درخواست دمو | Persian demo request form + clear prototype disclosure | ارسال درخواست | Client-side simulated submit in prototype |

Utility routes: `not-found` (Persian 404 with links), `error` (Persian recovery), `loading` skeleton only where needed. No `/blog`, `/pricing`, `/careers`, `/login` in scope.

### Header links (desktop, RTL — logo at right)
1. **محصولات** (mega menu trigger) → `/products`
2. **زیرساخت** → `/infrastructure`
3. **راهکارها** → `/solutions`
4. **درباره تترا** → `/about`
5. Primary CTA button: **درخواست دمو** → `/demo`

Workspace entry is intentionally not a fifth top-level item (keeps nav minimal): it lives in the mega menu footer, Scene 9 secondary CTA, footer, and direct URL `/workspace`. Mobile drawer mirrors this + adds a visible «محیط کار تترا» link.

### Mega menu content
- Right column: short editorial intro («چهار ماژول، یک اکوسیستم») + link «همه محصولات».
- Center: 2×2 grid of product previews; each item has module-colored mini visual, Persian name, one-line role, and micro-list of 2 capabilities.
- Left/footer strip: «زیرساخت و مدل‌ها» highlight link + «آشنایی با محیط کار تترا».
- No Arbat/Parto/MemoSim anywhere.

### Footer
- Brand block: TETRA mark, «از داده تا تصمیم», one-line positioning.
- Column «محصولات»: آسیاب، بجور، راوی، دستیار سپیدار.
- Column «تترا»: زیرساخت، راهکارها، درباره تترا، درخواست دمو.
- Column «محیط کار»: آشنایی با محیط کار تترا، ساخت محیط کار.
- Bottom line: copyright (Persian year via `Intl` at render or neutral «© تترا»), no fabricated social/contact details. Contact channel = demo form.

---

## 3. Page hierarchy

Each page: one `h1`, ordered `h2` sections, at most one central idea per viewport. Marketing pages are static/server-rendered; only interactive islands are client components.

### 3.1 Homepage `/` — 9 scenes

| Scene | Anchor | H2 / primary copy | Visual state (same isometric diorama) | CTA |
|---|---|---|---|---|
| 1 | `organization` | «هر سازمان، هر روز حجم عظیمی از اطلاعات تولید و دریافت می‌کند.» | Clean isometric organization: مدیریت، مالی، فروش، اسناد، پایگاه‌های داده، سامانه‌های داخلی، منابع بیرونی. Calm, separated platforms. | — |
| 2 | `problem` | H2: «اطلاعات دارید؛ اما آیا می‌توانید به‌موقع به آن دسترسی پیدا کنید و از آن استفاده کنید؟» Eyebrow: «مسئله» | Connections between platforms dim; information islands separate slightly; muted navy-gray tone. | — |
| 3 | `infrastructure` | «هوش مصنوعی، در محیط خودتان.» + «زیرساخت پردازشی و مدل‌های زبانی را متناسب با نیاز سازمان، در محیط مورد توافق شما مستقر می‌کنیم؛ در صورت نیاز، در شبکه داخلی سازمان.» | Layered foundation assembles under central core: تجهیزات پردازشی → مدل‌های زبانی → لایه سرویس تترا. Navy/blue accent. | — |
| 4 | `asiyab` | «آسیاب؛ اطلاعاتی که در اسناد پنهان مانده، قابل جست‌وجو می‌شود.» + «از PDF و Word و Excel تا تصویر و صوت: استخراج، پاک‌سازی و آماده‌سازی برای بازیابی.» | Turquoise dock lights; document sheets flow through extraction/OCR/embedding pipeline into structured DB nodes. | متنی: مشاهده آسیاب → |
| 5 | `bejoor` | «بجور؛ آنچه بیرون سازمان اتفاق می‌افتد، از دست نمی‌رود.» + «منابع وب را طبق زمان‌بندی تعریف‌شده دریافت، پالایش و به گزارش قابل استفاده تبدیل می‌کند.» | Teal-green outer satellites (RSS، خبری، کانال) feed a 4-stage gate: دریافت → استخراج → تولید محتوا → انتشار. | مشاهده بجور → |
| 6 | `ravi` | «راوی؛ سؤال را به زبان خودت بپرس، پاسخ را از داده‌ها بگیر.» + «پرسش طبیعی شما به کوئری روی پایگاه داده تبدیل می‌شود؛ نتیجه را به شکل متن، جدول، نمودار یا شاخص ببینید.» | Violet connection to DB cluster; Persian question bubble → SQL slab → chart/table panel rises. Optional scenario branch shown with caption «سناریوسازی، نه پیش‌بینی قطعی». | مشاهده راوی → |
| 7 | `sepidar` | «دستیار سپیدار؛ اطلاعات کسب‌وکار در دسترس تیم‌ها.» + «جست‌وجوی کالا، موجودی، مشتریان و ساخت پیش‌فاکتور، از یک محیط وب فارسی؛ سپیدار همچنان سامانه اصلی ثبت اطلاعات می‌ماند.» | Amber bridge extends to Sepidar terminal tile (proforma, stock, customer). | مشاهده دستیار سپیدار → |
| 8 | `ecosystem` | «یک محیط یکپارچه؛ به‌اندازه نیاز شما.» + «چهار ماژول متصل روی یک زیرساخت مشترک. از هر نقطه شروع کنید و به‌مرور کاملش کنید.» | All modules dock around the core in 5 layers: زیرساخت → مدل → گردآوری و آماده‌سازی → تحلیل → عملیات. Brief modular highlight pass on each module. | — |
| 9 | `cta` | «از اطلاعات پراکنده تا تصمیم آگاهانه.» + «تترا را روی یک مسئله واقعی سازمانتان ببینید.» | Calm conversion section (no canvas): refined TETRA lockup / static vignette, soft module-color hairline. | **درخواست دمو** (primary) + **آشنایی با محیط کار تترا** (secondary) |

Structural notes:
- Scenes 1–8 live in the pinned `StoryExperience` (copy column + sticky visual canvas). Scene 9 is a normal full-width section after the track.
- A slim scene progress indicator (`StoryProgressRail`) appears on desktop only; it is an anchor list with accessible names, not a scroll-jack control.
- After Scene 9, a compact trust/approach strip is allowed only if it adds real information: 3 principles (بدون ادعای جایگزینی مدیر / شروع از یک مسئله واقعی / استقرار در محیط مورد توافق). No logo walls, no testimonials, no counters.
- Homepage ends with footer; no modal on load.

### 3.2 Products overview `/products`
1. Hero H1: «یک اکوسیستم، چهار ماژول کاربردی» + lead.
2. Ecosystem strip: the 5-layer stack (infra + models as base, four modules above) — small isometric/SVG diagram.
3. Module index: four large editorial rows (not generic cards) with module color, role, 2 capabilities, link to page.
4. «ترکیب ماژول‌ها» — short examples of how modules connect (e.g. خروجی آسیاب و بجور → پایگاه داده → پرسش با راوی).
5. CTA band (دمو + محیط کار).

### 3.3 Product pages (shared skeleton, distinct narratives)
Shared order per brief: introduction → problem → how it works → visual workflow → main capabilities → interface preview → demo CTA. Secondary details use accordions; no long paragraphs. Each page has a distinct hero visual, workflow visualization, and interactive demo.

| Section | آسیاب | بجور | راوی | دستیار سپیدار |
|---|---|---|---|---|
| Hero H1 | «اسناد سازمان را به دانش قابل جست‌وجو تبدیل کنید.» | «دنیای بیرون را هوشمندانه رصد کنید.» | «با داده‌هایتان به زبان خودتان گفت‌وگو کنید.» | «سپیدار را در دسترس همه تیم‌ها بگذارید.» |
| Problem | «اطلاعات ارزشمند در فایل‌ها و بایگانی‌ها پنهان مانده‌اند.» | «دنبال‌کردن دستی ده‌ها منبع، زمان‌بر و ناقص است.» | «پرسیدن سؤال از داده‌ها معمولاً به SQL و کارشناس نیاز دارد.» | «پیدا کردن قیمت، موجودی و سابقه مشتری میان بخش‌های سپیدار وقت‌گیر است.» |
| Signal visual | File-type constellation (PDF، Word، Excel، تصویر، صوت) | Outer-source orbit (RSS، خبری، کانال) | Schema + question bubble | Sepidar terminal + bridge |
| Workflow | دریافت فایل → شناسایی نوع → استخراج/OCR/رونویسی → پاک‌سازی → برداری‌سازی و دسته‌بندی → ذخیره در پایگاه داده | دریافت → استخراج → پردازش و تولید محتوا → انتشار (با انتخاب خودکار یا تأیید انسانی) | پرسش طبیعی → فهم ساختار و فرهنگ معنایی → تولید SQL → اجرای کنترل‌شده → پاسخ متنی/جدول/نمودار/CSV | اتصال‌دهنده در شبکه داخلی → همگام‌سازی دوره‌ای → محیط وب فارسی با سطح دسترسی → پیش‌فاکتور و ارسال به سپیدار |
| Interactive demo | Choose sample file type → watch extracted result + searchable snippet | Step through 4 stages → toggle «انتشار خودکار / تأیید کارشناس» → see digest | Pick sample question → question→SQL→result with table/chart toggle; scenario card (with disclaimer) | Switch role (کارشناس فروش / مدیر / مدیر سیستم) → see allowed view; build sample پیش‌فاکتور |
| Capabilities accordion | استخراج متن، OCR، صوت به متن، پاک‌سازی، Embedding، دسته‌بندی، ذخیره در پایگاه داده | منابع RSS/وب/کانال، زمان‌بندی، حذف تکراری، امتیاز ارتباط و اهمیت، خلاصه/بازنویسی/ترجمه، مقصدهای انتشار، تأیید انسانی | پرسش طبیعی، Semantic Model، حافظه برداری و نمونه‌پرس‌وجوها، خروجی متن/جدول/نمودار/شاخص/CSV، SQLite/PostgreSQL/SQL Server، چند پایگاه داده، کنترل‌های اجرا (محدودیت رکورد و زمان، دسترسی فقط‌خواندنی در پیکربندی مستندشده) | جست‌وجوی کالا و قیمت، موجودی، مشتریان و فاکتورها، گزارش‌های مدیریتی، پیش‌فاکتور و ارسال برای ثبت، مدیریت کاربران و دسترسی، وضعیت همگام‌سازی و سابقه فعالیت |
| Interface preview | Library + processing queue + semantic search mock | Sources + pipeline + digest preview mock | Question composer + SQL step + chart/table panel mock | Goods search + proforma builder + sync card mock |
| Honesty guardrails | OCR/صوت به‌عنوان قابلیت پشتیبانی‌شده طبق روایت؛ بدون درصد دقت ساختگی | بدون ادعای پوشش «همه» منابع؛ «منابع قابل اتصال» | سناریوسازی «در صورت پشتیبانی» و نه پیش‌بینی قطعی؛ کیفیت پاسخ وابسته به داده و تعاریف | «سپیدار سامانه اصلی ثبت است»؛ بدون ادعای جایگزینی یا پوشش همه فرایندهای حسابداری |

Deep links from homepage scenes 4–7 land on the matching product hero.

### 3.4 Infrastructure `/infrastructure`
1. Hero H1: «زیرساختی که هوش مصنوعی سازمان شما روی آن می‌ایستد.» Lead: محاسبات، مدل‌ها و محیط استقرار متناسب با سازمان.
2. Layered diagram (3D/SVG): تجهیزات پردازشی (سرور، GPU) → مدل‌های زبانی → سرویس‌های تترا → محصولات.
3. «مسیر استقرار» — 5 steps: بررسی وضعیت و نیازها → طراحی و استقرار زیرساخت → انتخاب و راه‌اندازی مدل زبانی → آزمایش و ارزیابی پیش از بهره‌برداری → بهره‌برداری و توسعه.
4. «کنترل در محیط مورد توافق» — narrative from docx: داده‌های سازمان ارزشمندند؛ زیرساخت در محیط مورد توافق و در صورت نیاز شبکه داخلی مستقر می‌شود؛ از ادعای امنیتی اثبات‌نشده پرهیز شود.
5. «مدل‌ها چه کارهایی می‌توانند انجام دهند» — خواندن متن، خلاصه‌سازی گزارش‌ها، پاسخ فارسی، جست‌وجو در اسناد، کمک به ابزارهای تخصصی.
6. «ارتباط با محصولات تترا» — a diagram showing modules running on the shared infra/model layer; link to each product + CTA.

### 3.5 Solutions `/solutions`
1. Hero H1: «از مسئله سازمان شما شروع می‌کنیم، نه از نام محصولات.»
2. Problem list (interactive master-detail on desktop, accordions on mobile). Each problem: نشانه‌ها / مسیر پیشنهادی (module chips) / نتیجه قابل انتظار / لینک محصولات مرتبط. No identical needs assumed; note: «ترکیب پیشنهادی است و بر اساس شرایط سازمان تنظیم می‌شود.»
3. Problems covered:
   - اطلاعات پراکنده سازمانی → آسیاب + راوی (+ بجور در صورت نیاز)
   - دسترسی دشوار به دانش داخلی → زیرساخت/مدل + آسیاب + دستیار تترا
   - پایش منابع بیرونی → بجور (+ راوی برای تحلیل روند)
   - گزارش‌گیری و تحلیل کند → راوی (+ آسیاب برای داده‌های سندی)
   - تعامل با پایگاه‌های داده کسب‌وکار → راوی
   - اتصال هوش مصنوعی به فرایندهای کاری → دستیار سپیدار (+ زیرساخت)
   - کنترل محیط پردازش اطلاعات → زیرساخت تترا + مدل‌های زبانی
4. CTA band: «مسئله‌تان را در جلسه دمو بررسی کنیم» → `/demo`.

### 3.6 About `/about`
1. Hero: «تترا؛ از داده تا تصمیم.» + belief statement from story source.
2. «چرا تترا» — problem framing: اطلاعات کم نیست؛ دسترسی و استفاده درست مسئله است.
3. «پنج بخش اکوسیستم» — زیرساخت، مدل، گردآوری و آماده‌سازی، تحلیل و شبیه‌سازی، مدیریت عملیات (only four named products + infra; exclude docx-mentioned Arbat/Parto/MemoSim).
4. «اصول ما» — 4 principles: شروع از مسئله واقعی؛ تدریجی و ماژولار؛ هوش مصنوعی جایگزین مدیر نیست؛ داده قابل اعتماد و منبع مشخص.
5. CTA band.

### 3.7 Demo request `/demo`
- Compact intro (H1 «درخواست دمو») + expectation setting: «در جلسه دمو، یکی از نیازهای واقعی سازمانتان را بررسی می‌کنیم؛ داده از کجا وارد می‌شود، چه پردازشی انجام می‌گیرد و چه خروجی‌ای می‌گیرید.»
- Form fields (all Persian labels, RTL, `dir="rtl"`, phone/email `dir="ltr"` inputs):
  - نام و نام خانوادگی (required)
  - نام سازمان (required)
  - سمت (required)
  - شماره تماس (required; accepts ۰۹xxxxxxxxx / +98, normalized Persian digits)
  - ایمیل سازمانی (optional, validated)
  - اندازه تیم / تعداد کاربران موردنظر (select, optional)
  - کدام مسئله برایتان مهم‌تر است؟ (checkbox chips from Solutions, multi-select + «موارد دیگر»)
  - محصولات موردعلاقه (optional chips: آسیاب، بجور، راوی، دستیار سپیدار، زیرساخت)
  - توضیح کوتاه مسئله (textarea, optional, max 600 chars, counter)
  - رضایت برای تماس (required checkbox)
- Prototype disclosure near submit: «این فرم در نسخه نمایشی فقط در مرورگر شما بررسی می‌شود و درخواست به سروری ارسال نمی‌شود.»
- Success state: confirmation panel + «بازگشت به خانه» + «آشنایی با محیط کار تترا». No fake SLA/response-time promise.
- Error handling: inline Persian errors with `aria-invalid` + `aria-describedby`; error summary at top on submit.

### 3.8 Workspace
Fully specified in `04-workspace-architecture.md`.

---

## 4. User journeys

### J1 — CEO evaluating TETRA (primary)
Goal: decide whether TETRA solves fragmented-information problem, then request a demo.
1. Lands on `/` (organic/paid/referral) → Scene 1–2 resonate with organizational pain.
2. Scrolls story: Scene 3 explains own-environment AI; Scenes 4–7 introduce products in business terms; Scene 8 clarifies modular + unified.
3. Scene 9 → primary CTA «درخواست دمو» (or opens a product page first).
4. `/demo` → short form → explicit prototype confirmation.
Design responses: one idea per viewport, business value before tech, no jargon walls, every scene offers a relevant next step, CTA repeated in header + Scene 9 + footer.
Success signal (prototype): CTA click-through to `/demo`, form completion.

### J2 — Product-first evaluator
1. From homepage/header opens mega menu → sees four previews + infrastructure link.
2. Visits a product page → problem, distinct workflow visual, capability accordion, interface preview.
3. Follows related-module links to ecosystem or `/solutions`; opens `/workspace` to try.
4. Requests demo.
Design responses: mega menu previews communicate role at a glance; product pages are visually distinct but consistent; workspace entry visible in mega menu footer and product CTAs.

### J3 — Problem-first evaluator
1. Lands on `/solutions` from search/referral.
2. Scans problem list, opens the closest organizational problem, sees recommended combination and why.
3. Jumps to a module page or `/demo` with problem preselected via query (`/demo?problem=external-monitoring`).
4. Submits demo request.
Design responses: master-detail with keyboard support; module chips link to pages; `/demo` preselects matching problem chip.

### J4 — Workspace demo visitor (secondary conversion)
1. Clicks «آشنایی با محیط کار تترا» (Scene 9, mega menu, footer, product CTA) → `/workspace`.
2. First visit → `/workspace/setup`: four Yes/No questions (default all on in prototype), builds environment.
3. Short cinematic assembly (≤ 1.8s, skippable) → `/workspace` assistant-first home.
4. Tries service pages from sidebar; opens global assistant panel (content resizes), switches context, optionally expands to full conversation page.
5. Opens settings, turns a service off/on; sidebar updates immediately; returns to home.
6. CTA «درخواست دمو» → `/demo`.
Design responses: config is one short page, transition skippable/reduced-motion aware, assistant never overlays, service changes non-destructive.

### J5 — Mobile visitor
1. Homepage story switches to scroll-scrubbed SVG isometric stages (no WebGL) or static scenes under reduced motion; copy remains readable.
2. Header collapses to logo + menu button + compact CTA; drawer contains products (accordion list), زیرساخت, راهکارها, درباره تترا, محیط کار, CTA.
3. Product demos remain usable stacked/tabbed; no horizontal overflow; accordions replace master-detail.
4. Workspace: sidebar becomes drawer; assistant panel becomes full view; service tabs scroll horizontally or wrap.

### J6 — Demo form completion & error recovery
1. Submits empty/short phone → focus moves to error summary; each field shows Persian error.
2. Corrects phone with Persian digits → normalized; submit → disabled/loading (short) → success panel.
3. With `prefers-reduced-motion`, state change is immediate/opacity only.

---

## 5. Navigation & wayfinding rules

- **Floating header:** fixed/sticky top with 16px offset on desktop (12px mobile), height 68px desktop / 60px mobile, max-width 1240px centered, pill/24px radius glass surface (`--glass-bg`, blur 18px, hairline outline, soft shadow). Slightly denser background after 24px scroll; never hides on focus; optional soft hide on downward scroll only after Scene 1 and re-shown on upward scroll/focus (marketing only) — decided: keep always visible for simplicity and trust; reduce padding + increase opacity after scroll.
- RTL order: logo at right, nav center/right after logo, CTA at left (end). Active route indicated by subtle underline + color, `aria-current="page"`.
- Mega menu: opens on click/Enter/Space, also hover with 120ms intent on pointer-fine devices; closes on Escape, outside click, route change, focus out; focus returns to trigger; full keyboard traversal; on <1024px replaced by drawer accordion.
- **Skip link** first focusable element: «رفتن به محتوای اصلی».
- Breadcrumbs only on product detail pages (`خانه / محصولات / آسیاب`) with `aria-label="مسیر صفحه"`.
- Footer links mirror sitemap; no dead links; links without pages (e.g. social) are omitted.
- Workspace uses its own app topbar/sidebar; public header/footer absent.

---

## 6. Page metadata (Persian, examples for Phase 1)

| Route | `<title>` | Meta description (≤ 155 chars) |
|---|---|---|
| `/` | تترا؛ از داده تا تصمیم | اکوسیستم هوش مصنوعی سازمانی تترا: زیرساخت، مدل‌های زبانی و چهار ماژول متصل برای تبدیل اطلاعات پراکنده به تصمیم‌های آگاهانه. |
| `/products` | محصولات تترا | چهار ماژول متصل روی یک زیرساخت مشترک: آسیاب، بجور، راوی و دستیار سپیدار؛ ماژولار شروع کنید، یکپارچه کار کنید. |
| `/products/asiyab` | آسیاب؛ پردازش هوشمند اسناد | با آسیاب، متن اسناد، تصاویر و فایل‌های صوتی را استخراج و سازمان‌دهی کنید تا اطلاعات داخلی قابل جست‌وجو و استفاده شود. |
| `/products/bejoor` | بجور؛ پایش هوشمند منابع بیرونی | بجور منابع وب و RSS را طبق زمان‌بندی دریافت، پالایش و خلاصه می‌کند و خروجی قابل استفاده در اختیار تیم شما می‌گذارد. |
| `/products/ravi` | راوی؛ پرسش طبیعی از پایگاه داده | راوی سؤال فارسی شما را به کوئری روی پایگاه داده تبدیل می‌کند و پاسخ را به شکل متن، جدول، نمودار یا شاخص ارائه می‌دهد. |
| `/products/sepidar-assistant` | دستیار سپیدار | دسترسی ساده‌تر به کالاها، موجودی، مشتریان و پیش‌فاکتورهای سپیدار در یک محیط وب فارسی با سطح دسترسی مشخص. |
| `/infrastructure` | زیرساخت و مدل‌های زبانی تترا | زیرساخت پردازشی و مدل‌های زبانی را در محیط مورد توافق سازمان مستقر می‌کنیم؛ در صورت نیاز، در شبکه داخلی سازمان. |
| `/solutions` | راهکارهای تترا | از مسئله سازمان خود شروع کنید و ببینید کدام ترکیب از ماژول‌های تترا برای نیاز شما مناسب‌تر است. |
| `/about` | درباره تترا | تترا فاصله میان اطلاعات سازمان و استفاده واقعی از آن‌ها را کم می‌کند؛ از زیرساخت تا کاربرد، از داده تا تصمیم. |
| `/demo` | درخواست دمو تترا | در جلسه دمو، یکی از نیازهای واقعی سازمانتان را بررسی می‌کنیم و مسیر داده تا خروجی را نشان می‌دهیم. |
| `/workspace` | محیط کار تترا | محیط کار تعاملی تترا: سرویس‌های موردنیاز سازمان را انتخاب کنید و در یک محیط یکپارچه و دستیارمحور امتحان کنید. |

Open Graph/Twitter metadata reuse title/description; OG image generated later from brand system (1200×630 Persian RTL). `lang="fa" dir="rtl"` on root layout; `<link rel="canonical">` per route.

---

## 7. Responsive breakpoints for IA

| Breakpoint | Width | Navigation | Homepage story | Product demos |
|---|---|---|---|---|
| Mobile | `< 768px` | Drawer + accordion; compact CTA | SVG/flat stages, stacked copy; no pinned side column | Stacked; master-detail becomes accordions/tabs |
| Tablet | `768–1023px` | Drawer until 1024; CTA visible | SVG or Tier-B canvas; copy below/overlay | Two-column where room allows; controls wrap |
| Laptop | `1024–1199px` | Full nav + mega menu | Full pinned story (canvas Tier A if capable, else SVG) | Full interactive demos |
| Desktop | `≥ 1200px` | Full nav + mega menu | Full pinned story + progress rail | Full interactive demos + sticky preview |
| Wide | `≥ 1440px` | Container capped at 1240px centered | Same; extra whitespace | Same |

Workspace has its own breakpoints (see doc 04).
