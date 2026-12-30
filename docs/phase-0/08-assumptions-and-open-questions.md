# 08 — Missing Information, Assumptions & Open Questions

Rules
1. **Never invent product capabilities to fill a gap.** If the brief/story does not state a capability, it is not claimed or simulated as a product feature.
2. Anything unspecified is recorded here as an **Assumption (A)**, **To confirm (Q)**, or **Out of scope (O)** with the exact prototype handling.
3. UI copy must stay within documented capabilities; demo behaviour that illustrates a documented capability is always labelled «نمایشی».
4. Adding a feature later requires a source (user confirmation or authoritative doc) plus an update to this register and the affected content files.

Sources used: Master Design & Development Brief (message) + `tetra_story.docx`. No other product documentation, backend, brand kit, or legal/company facts were provided.

---

## 1. Brand, assets & company facts

| ID | Missing / ambiguous | Type | Prototype handling |
|---|---|---|---|
| A1 | **IRANSans font files are not in the repository.** Brief says use actual files if provided, otherwise local fallback. | Assumption + Q | `--font-sans: "IRANSans", "Vazirmatn", "Segoe UI", Tahoma, Arial, sans-serif`. Self-host Vazirmatn via `@fontsource-variable/vazirmatn` as polished fallback; drop-in folder `public/fonts/iransans/` + documented wiring for when files arrive. No CDN. **Q:** provide licensed IRANSans woff2 (300/400/500/700). |
| A2 | No logo/wordmark or module glyph assets provided. | Assumption | Design inline SVG TETRA mark/wordmark and four custom module glyphs + infra/assistant marks per doc 02 art direction. |
| A3 | No company facts: founding year, size, location, team, contact info, social links. | Out of scope | Omit entirely. About page only contains philosophy/principles from the provided story. No contact details beyond the demo form. |
| A4 | No customer logos, testimonials, case studies, awards, certifications, partner list. | Out of scope | Never display or fabricate. |
| A5 | No pricing, packaging, licenses or SLA data. | Out of scope | No pricing page/section; assistant asked about pricing answers: «اطلاعات قیمت‌گذاری در این نسخه ارائه نشده؛ در جلسه دمو بررسی می‌شود.» |
| A6 | No production domain or social preview assets. | Assumption + Q | Metadata uses `NEXT_PUBLIC_SITE_URL` if set, else relative URLs; OG images generated later from brand system. **Q:** production URL. |
| A7 | No brand book beyond the color roles + IRANSans in the brief. | Assumption | Detailed tokens/typography/3D art direction in doc 02 serve as the design system until a brand book is provided. |

---

## 2. Product capability boundaries (do not exceed)

| ID | Missing / ambiguous | Type | Prototype handling |
|---|---|---|---|
| A8 | Asiyab supported formats: docx names Word، Excel، PDF، images/scanned (OCR)، audio; also “other supported formats” (not enumerated). | Assumption | Show only the named formats (Word، Excel، PDF، تصویر، صوت). Never list unknown extensions. |
| A9 | Asiyab pipeline internals: extraction, OCR, audio→text, cleaning, Embedding, categorization/clustering, DB storage. No database technology, accuracy numbers, languages, or limits stated. | Assumption | Marketing/demo show only those stages qualitatively. No accuracy claims, no storage tech names, no file-size/page limits invented. Workspace demo has no upload; shows preloaded fictional documents. |
| A10 | Bejoor source types: RSS, news websites, selected channels, “other connectable sources”; cadence examples every few hours/daily/weekly; destinations examples database, Google Sheets, Bale channel, website, email, Webhook. | Assumption | Show subset of named examples labelled «نمونه». No claim of universal source support or live connectors. Workspace demo uses 4 fictional sources and relative times; no add-source form. |
| A11 | Bejoor processing: filters by keywords/semantic relevance, dedup, relevance/importance scoring, summarize/rewrite/translate/draft, human-in-the-loop or automatic publication. No scoring scale, model, or language list specified. | Assumption | Show qualitative four stages and a labelled Human-in-the-Loop toggle; no numeric scores, no invented languages beyond Persian copy examples. |
| A12 | Ravi engines explicitly SQLite، PostgreSQL، SQL Server; multiple databases; read-only SQL “in documented configuration”; record limits and query timeouts mentioned without values. | Assumption | Show the three engines as demo cards. Never add MySQL/Oracle. Display controls as «محدودیت رکورد و زمان اجرا قابل تنظیم؛ دسترسی SQL در پیکربندی مستندشده فقط‌خواندنی» — no invented default numbers. |
| A13 | Ravi Semantic Model, vector memory/previous-query examples, outputs (text, table, charts, KPIs, CSV); exact chart types not enumerated; quality depends on data/schema/business definitions. | Assumption | Demo uses bar/line/KPI/table/CSV samples labelled demo; mention dependency on data quality in accordion. No accuracy guarantees. |
| A14 | Ravi scenario analysis: brief says “where supported” without specifying modelling method. | Assumption | Present as «سناریوسازی (در صورت پشتیبانی)» with simple illustrative selector and permanent disclaimer «نمایشی؛ پیش‌بینی قطعی نیست». Must not imply forecasting capability is always included. |
| A15 | Sepidar scope: goods/prices, stock/warehouse, customers/invoice history, managerial reports, proforma draft + send for registration, user/access management, sync status/activity log; some reports via direct read-only SQL Server. | Assumption | Only these capabilities appear. Explicitly exclude: final invoice posting, accounting journal entries, payments, tax/discount calculation, returns, payroll, etc. Proforma totals show only جمع اقلام with note «مالیات و تخفیف در این نمایش محاسبه نمی‌شود». |
| A16 | Sepidar role model: access levels exist but roles/permissions matrix not provided. | Assumption | Three illustrative demo roles (کارشناس فروش، مدیر، مدیر سیستم) with a transparent demo-only permission matrix (doc 04 §7.4). Caption says roles are illustrative and no real login exists. |
| A17 | Sepidar sync method: connector in internal network, intermediate/local DB, periodic sync; some reports direct read-only SQL Server. No protocols, intervals, or network topology details. | Assumption | Describe qualitatively in marketing and demo («اتصال‌دهنده در شبکه داخلی»، «همگام‌سازی دوره‌ای»). Sync times labelled نمایشی; no protocol/port/API names invented. |
| A18 | Infrastructure: compute/GPU servers, internal-network deployment “in agreed environment”, LLM selection/deployment, pre-deployment model testing. No GPU models, LLM vendors/model names, benchmarks, hardware sizing, deployment durations, certifications, SLAs, or specific security controls provided. | Assumption | Keep all infrastructure copy qualitative; never name hardware/models/vendors; no percentages/benchmarks; no compliance claims. |
| A19 | Security/compliance wording: “keep data within intended deployment environment” / internal network optionally. No certifications (e.g. ISO, SOC2) or guarantees. | Assumption | Use only «محیط مورد توافق شما؛ در صورت نیاز، در شبکه داخلی سازمان» and «کنترل محیط پردازش». Forbid «۱۰۰٪ امن»، «غیرقابل نفوذ»، «مطابق استانداردها». |
| A20 | Product naming spellings: brief uses بجور / Bejoo r; docx uses بجور consistently; exclude Arbat, Parto, MemoSim despite appearing in docx ecosystem summary. | Confirmed constraint | Only آسیاب، بجور، راوی، دستیار سپیدار + زیرساخت تترا/مدل‌های زبانی. Excluded names absent from all app code/content (QA grep). |

---

## 3. Assistant, workspace & backend

| ID | Missing / ambiguous | Type | Prototype handling |
|---|---|---|---|
| A21 | No LLM backend, API keys, model runtime, or integration endpoints exist in the repo. | Confirmed constraint (prototype) | Deterministic scripted `MockAssistantEngine`; replies badged «پاسخ نمایشی»; disclaimer on home/dock; honest fallback for unknown questions; no fake fetch. |
| A22 | Unified cross-service assistant behavior: brief says it may work across activated services “subject to permissions and available integrations” — no integration or permission model specified. | Assumption | General context answers product/ecosystem questions and cross-service guidance using active services; it never fetches or combines real data. Inactive services are declined with a link to settings. |
| A23 | Assistant inputs: file attachment, voice, image upload, web browsing not specified. | Out of scope | Composer has text only. No paperclip/mic buttons. |
| A24 | Workspace authentication/accounts/SSO: not specified. | Out of scope | No login; workspace is an open demo. Sepidar role switch is a simulation, not auth. |
| A25 | Persistence: no backend given; where should config/chat live? | Assumption | Config + sidebar-collapsed state in versioned `localStorage`; chat in memory only (resets on reload); clearly stated in settings UI. |
| A26 | First-visit default state: brief says prototype initial demo state has all four services selected. | Confirmed | All four default «بله»; any combination allowed incl. none. Zero-service workspace shows assistant home + guidance to settings. |
| A27 | Workspace “settings” scope: only modify service selections; other settings unspecified. | Assumption | Settings page: service toggles, گفتگوی جدید, بازنشانی محیط کار (reset), prototype note, demo CTA. No profile/security/billing/notification settings. |
| A28 | Mobile assistant layout: brief’s never-overlay rule; desktop resize specified, mobile not. | Assumption | `<768px`: assistant replaces main content full-view (route `/workspace/assistant` or view swap), with back navigation; sidebar remains separate. Compact widths where main would be <420px also switch to full-view. |
| A29 | Workspace sample data: none supplied. | Assumption | Fictional datasets in `content/workspace/*` (doc 04 §12), all labelled «داده نمایشی», fictional «شرکت بازرگانی نمونه آریا». No real personal data/emails/phones. |
| A30 | Assistant contexts: brief lists General TETRA + four services; mapping to inactive services unspecified. | Assumption | Context selector lists only «عمومی تترا» + activated services. Deactivating a service resets its context to general. |
| A31 | Ravi CSV export fields/filename. | Assumption | Export current demo result rows with Latin digits + UTF-8 BOM; filename `ravi-demo-<slug>.csv`. |
| A32 | Workspace URLs/slugs. | Assumption | Latin slugs `/workspace/asiyab|bejoor|ravi|sepidar|assistant|settings|setup`; Persian labels. Tabs via `?tab=` query. |
| A33 | Service internal navigation / features beyond general categories. | Assumption | Tabs defined in doc 04 §7 strictly mirror documented capabilities; no extra features (no upload, no source creation, no DB connection forms, no customer editing). |

---

## 4. Demo request form & contact

| ID | Missing / ambiguous | Type | Prototype handling |
|---|---|---|---|
| A34 | Form delivery endpoint/CRM/email service; response SLA; phone/email contact details. | Assumption + Q | Client-side simulated submit with explicit notice «در این نسخه نمایشی فقط در مرورگر شما بررسی می‌شود و به سروری ارسال نمی‌شود.» No SLA/response-time promises. **Q:** real endpoint + contact details for production. |
| A35 | Required fields and qualification questions not specified. | Assumption | Fields per doc 01 §3.7 (name, org, role, phone, optional email, team size, problem chips, product interest, short description, consent). Validated with React Hook Form + Zod; Persian/English digits accepted and normalized; no data persisted after success. |
| A36 | Problem pre-seeding from `/solutions` → `/demo`. | Assumption | `/demo?problem=<id>` preselects the matching chip; invalid ids ignored. |

---

## 5. Technical, performance & compliance

| ID | Missing / ambiguous | Type | Prototype handling |
|---|---|---|---|
| A37 | Browser/device support targets. | Assumption | Modern evergreen browsers (Chrome/Edge/Firefox/Safari current and previous major); no IE. Responsive from 320px. |
| A38 | Target hardware for 3D performance. | Assumption + Q | Tiers per doc 03/06: Tier A desktop WebGL2 with ≥6 logical cores / >4GB device memory; Tier B mobile/tablet/low-power gets SVG; Tier C reduced-motion/no-WebGL gets static SVG. **Q:** confirm minimum target devices. |
| A39 | Deployment/hosting environment (Vercel, static export, Node server). | Assumption + Q | Standard Next.js build (`next build` / `next start`) with no server runtime dependencies; static-friendly pages. **Q:** hosting target. |
| A40 | Analytics/tag manager/cookie consent. | Out of scope | No trackers, no cookies, no consent banner. **Q:** if analytics required later, specify tool + consent approach. |
| A41 | Accessibility target level. | Assumption | WCAG 2.2 AA self-imposed per brief’s a11y/performance instructions; verified via token contrast, keyboard walkthroughs, reduced-motion mode, semantic checks. No third-party audit implied. |
| A42 | SEO keyword strategy / structured data / legal pages. | Assumption | Persian titles/descriptions per doc 01 §6; no legal/privacy page beyond a footer note? Decision: no legal pages in sitemap; prototype stores nothing sensitive and sends nothing; add one-line note in workspace settings & demo form. **Q:** production legal copy required later. |
| A43 | RTL technical terms formatting. | Confirmed rule (brief) | Latin terms wrapped in `<bdi lang="en" dir="ltr">`; Persian digits in UI, Latin digits in CSV. |
| A44 | Font subset licensing/weights. | Assumption + Q | Fallback Vazirmatn weights 300–700 variable; IRANSans wiring expects 4 weights 300/400/500/700. **Q:** licensed files + subsetting permission. |
| A45 | Exact 3D style references / art direction beyond textual brief. | Assumption | Procedural light-clay isometric diorama per doc 02 §5; no external 3D assets. **Q:** share references if a different visual style is expected. |

---

## 6. Assumption review checklist (for every future phase)

- [ ] Does the copy/demo claim anything not present in the brief, `tetra_story.docx`, or this register? If yes → remove claim or add sourced assumption here first.
- [ ] Is every fictional number/date/name clearly labelled «نمایشی» / «داده نمایشی»? Are fictional organization names marked «نمونه»?
- [ ] Do excluded names (Arbat، Parto، MemoSim) appear anywhere in `src/`? Must be zero.
- [ ] Does any screen imply a real backend call, real Sepidar registration, real model inference, or live monitoring? Must not.
- [ ] Are unsupported operations (final invoice, tax, password/login, upload) absent from UI and assistant replies?
- [ ] Are security/environment statements limited to «محیط مورد توافق شما؛ در صورت نیاز، در شبکه داخلی سازمان» and qualitative process language?
- [ ] Are fonts, metadata URL, and hosting assumptions still accurate for the current phase?
