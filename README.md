# TETRA — از داده تا تصمیم

Premium Persian (RTL) website and interactive workspace prototype for **TETRA**, an enterprise AI ecosystem:
AI infrastructure & LLM deployment + four connected modules — **آسیاب**, **بجور**, **راوی**, **دستیار سپیدار**.

> Frontend prototype only. No backend, no real LLM, no live integrations. All datasets are fictional and labelled «داده نمایشی»; assistant replies are deterministic and labelled «پاسخ نمایشی».

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
npm run verify     # tokens + claims + typecheck + lint + production build
```

Node ≥ 20.9 (built and verified on Node 26 / Next.js 16.5 / React 19.3 / TypeScript 5.9 / Tailwind CSS 4.3).

## Routes

| Route | Persian label | Purpose |
|---|---|---|
| `/` | خانه | 9-scene scroll story: one evolving isometric diorama (SVG + lazy R3F) + conversion finale |
| `/products` | محصولات | Ecosystem overview; four modules on one shared foundation |
| `/products/asiyab` | آسیاب | Document processing story + interactive file-type extraction pipeline + preview |
| `/products/bejoor` | بجور | External monitoring story + 4-stage workflow demo with Human-in-the-Loop toggle |
| `/products/ravi` | راوی | Natural-language analytics story + live demo (trace, SQL, chart/table, CSV, scenario) |
| `/products/sepidar-assistant` | دستیار سپیدار | Sepidar access story + role matrix, goods search, proforma preview |
| `/infrastructure` | زیرساخت تترا | Interactive 4-layer infrastructure diagram, deployment path, environment control |
| `/solutions` | راهکارها | Problem-first master-detail explorer with recommended module combinations |
| `/about` | درباره تترا | Belief, five ecosystem layers, principles |
| `/demo` | درخواست دمو | Validated Persian form (local simulated submit, no network) |
| `/workspace/setup` | ساخت محیط کار | First-visit Yes/No configuration; default all on in the prototype |
| `/workspace` | گفتگو | Assistant-first home (minimal, no dashboard widgets) |
| `/workspace/asiyab` | آسیاب | Document library, processing queue, semantic search (demo data) |
| `/workspace/bejoor` | بجور | Sources, 4-stage pipeline, outputs with approval |
| `/workspace/ravi` | راوی | Query & analysis + demo databases |
| `/workspace/sepidar` | دستیار سپیدار | Role-gated goods, customers/invoices, proforma, reports, sync & access |
| `/workspace/assistant` | دستیار تترا | Full conversation page (shared thread with docked panel) |
| `/workspace/settings` | سرویس‌ها و تنظیمات | Toggle services live, new conversation, reset demo, prototype notes |

## Key behaviour

- **Persian RTL foundation**: `<html lang="fa" dir="rtl">`, logical CSS properties, `<bdi>` for Latin technical terms, Persian digits and punctuation.
- **IRANSans**: local woff2 files in `public/fonts/iransans/` loaded via `next/font/local`; self-hosted Vazirmatn variable fallback (`@fontsource-variable/vazirmatn`). No external font/CDN requests.
- **Design tokens**: canonical values in `docs/phase-0/design-tokens.json` mirrored in `src/styles/tokens.css` and checked by `scripts/check-tokens.mjs`.
- **Homepage story**: GSAP ScrollTrigger scrubs a ref-based progress store; the sticky isometric diorama evolves across 8 scenes (copy column scrolls natively, no scroll hijack). Tier A desktops lazily load an R3F orthographic diorama; mobile/low-power/reduced-motion use inline SVG stages (static or animated).
- **Workspace shell**: sidebar holds only activated services (expand/collapse, tooltips, mobile drawer, no submenus). Selecting a service changes only the central area.
- **Assistant**: available everywhere via topbar trigger (`Alt+A`), docked in-flow panel that resizes the main column (never overlays), and a dedicated full page. Contexts: عمومی تترا + activated services only. 500–800 ms deterministic scripted engine in `src/lib/assistant/mock-engine.ts`.
- **Persistence**: config + sidebar state in versioned `localStorage` (`tetra.workspace.config.v1`, `tetra.workspace.ui.v1`); chat lives in memory for the session. Reset from settings clears all and returns to setup.

## Architecture & documentation

- `docs/phase-0/` — full design & architecture pack (sitemap, journeys, design system, color/typography tokens, motion spec, Workspace IA, component inventory, technical architecture, file structure, assumptions register, design tokens JSON).
- `src/app/` — App Router routes; `(marketing)` route group for public pages, `workspace` for the app shell.
- `src/components/` — brand, ui primitives, layout chrome, story (SVG + `scene3d/`), products (shared + per-product demos), infrastructure, solutions, charts, workspace (provider, setup, shell, assistant, services, settings).
- `src/content/` — all Persian copy and fictional demo datasets (no JSX).
- `src/lib/` — formatting (Persian digits, CSV), motion tokens, device tier detection, story progress store, workspace storage/config, mock assistant engine, demo-request schema.

## Honesty & accessibility

- Excluded products never appear in `src/` (`npm run check:claims` enforces this and blocks absolute security/compliance claims).
- «داده نمایشی» badges on service screens/previews; «پاسخ نمایشی» on assistant replies; explicit prototype notices on the demo form, workspace, and setup.
- No naming of LLM vendors/GPU models, no benchmarks, no security certifications, no customer logos/testimonials/statistics/pricing.
- Radix primitives for Accordion, Tabs, Dialog, Popover, Tooltip, RadioGroup, Switch, Checkbox; keyboard flows, visible focus rings, skip links, ARIA tabs/radiogroups, reduced-motion support (`prefers-reduced-motion`), 44px touch targets, contrast AA palette.

## Assumptions (summary)

See `docs/phase-0/08-assumptions-and-open-questions.md`. Highlights: no backend/auth; IRANSans files sourced from npm `iransans@1.0.0` (confirm license before production); sample data/datasets fictional; Sepidar role model illustrative; scenario analysis is illustrative only; no real integrations or registrations occur.
