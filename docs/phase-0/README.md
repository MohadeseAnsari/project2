# TETRA — Phase 0: Product & Design Architecture

Status: **complete for review** · Scope: before application code
Inputs: Master Design & Development Brief + `tetra_story.docx` (Persian narrative source)

This folder is the single source of truth for what will be built in later phases: routes, narratives, design tokens, motion behavior, Workspace IA, components, and the technical/project structure. No product code is written in Phase 0.

---

## 1. Deliverables

| # | Deliverable | Document |
|---|---|---|
| 1 | Complete sitemap, page hierarchy, user journeys, navigation | [01-information-architecture.md](./01-information-architecture.md) |
| 2 | Design system proposal, color tokens, typography system | [02-design-system.md](./02-design-system.md) |
| 3 | Motion design specification | [03-motion-design.md](./03-motion-design.md) |
| 4 | Workspace information architecture | [04-workspace-architecture.md](./04-workspace-architecture.md) |
| 5 | Component inventory | [05-component-inventory.md](./05-component-inventory.md) |
| 6 | Technical architecture | [06-technical-architecture.md](./06-technical-architecture.md) |
| 7 | Project file structure | [07-project-structure.md](./07-project-structure.md) |
| 8 | Missing information, assumptions & open questions register | [08-assumptions-and-open-questions.md](./08-assumptions-and-open-questions.md) |
| 9 | Canonical machine-readable tokens | [design-tokens.json](./design-tokens.json) |

---

## 2. Non-negotiables (from the brief)

**Product scope**
- Four products only: **آسیاب**, **بجور**, **راوی**, **دستیار سپیدار** — plus TETRA AI infrastructure & LLM deployment.
- **Excluded everywhere** (marketing, workspace, data fixtures, assistant responses): Arbat, Parto, MemoSim.
- No invented products, capabilities, integrations, customer logos, testimonials, or statistics.

**Language & direction**
- Entire public site and Workspace in natural, professional Persian.
- RTL document (`<html lang="fa" dir="rtl">`); Latin technical terms isolated with `<bdi lang="en">`.
- IRANSans primary (Bold 700 / Medium 500 / Regular 400 / Light 300), Persian digits in UI, Persian punctuation (`، ؛ ؟ «»`).

**Art direction**
- Editorial storytelling + premium technology minimalism + subtle glassmorphism + isometric 3D.
- Predominantly white, generous whitespace, layered translucent surfaces, restrained module color coding:
  - Infrastructure & models → navy/blue
  - آسیاب → turquoise
  - بجور → teal-green
  - راوی → soft violet
  - دستیار سپیدار → subtle amber

**Narrative**
- One evolving isometric scene across the homepage story; never unrelated illustrations per section.
- One central idea per viewport; native scrolling only; no scroll hijacking.
- Products are four connected modules of one platform: unified experience + modular selection.

**Workspace**
- Assistant-first unified environment, not a KPI dashboard.
- First visit = one short configuration page with four independent Yes/No questions; prototype default = all four on; any combination (including none) allowed.
- Sidebar = activated services only, collapsible with icon-only mode + tooltips, no nested service submenus.
- Global assistant: quick-access docked panel that **resizes** main content (never overlays), plus a dedicated full conversation page and context modes.
- Service selection changeable later without rebuilding the environment.

**Honesty & accessibility**
- Demo data is always labelled «داده نمایشی»; scripted assistant output is labelled «پاسخ نمایشی».
- No backend claims, no real Sepidar connection, no unsupported security/compliance claims.
- **Missing information is recorded as an assumption (`08-assumptions-and-open-questions.md`), never filled by inventing product capabilities.** UI copy and demos stay within documented capabilities; illustrative interactions are labelled «نمایشی».
- Keyboard navigable, visible focus, WCAG 2.2 AA contrast, full `prefers-reduced-motion` support, lightweight 3D fallback tier.

---

## 3. Key architectural decisions

| Decision | Choice | Why |
|---|---|---|
| Frontend stack | Next.js (App Router) + React + TypeScript strict + Tailwind CSS + GSAP ScrollTrigger + Framer Motion + React Three Fiber | Matches brief; server components keep marketing pages light; client islands only where interaction exists. |
| Homepage visual system | **One** sticky evolving isometric diorama (Scenes 1–8) + calm conversion block (Scene 9) | Required narrative continuity; avoids unrelated illustrations and heavy per-section canvases. |
| 3D delivery | SVG-first render, progressive enhancement to one lazy R3F canvas | Preserves LCP, works without WebGL, low-power devices keep the same story with lighter SVG. |
| Scroll engine | GSAP ScrollTrigger on native scroll; no smooth-scroll library | No hijacking; one rAF loop; scrubbed scene progress. |
| UI motion | Framer Motion for discrete UI transitions only (mega menu, assistant, config, accordions) | Clear separation: scroll = GSAP, UI = Framer Motion. |
| Product pages | Four explicit routes sharing a design system but **distinct story visuals and interactive demos** | Brief forbids a single renamed template. |
| Workspace URL strategy | Real routes per service + assistant full page + setup + settings; persisted config in versioned `localStorage` | Shareable, refresh-safe, no router library needed. |
| Workspace assistant | Docked end-side column that changes the shell grid column width; full-page route for focus; mobile switches view instead of overlaying | Satisfies the “never overlay” rule at every breakpoint. |
| Assistant data | Typed scripted `MockAssistantEngine` behind a small interface, clearly labelled demo | No fake API, no backend; later replaceable with a real adapter. |
| Charts | Purpose-built SVG chart primitives + accessible data table + client CSV export | Tiny bundle, exact styling, accessible; no charting library. |
| Forms | React Hook Form + Zod; submit adapter simulated client-side with explicit prototype notice | Correct validation/a11y; no dishonest network call. |
| Fonts | IRANSans `@font-face` (local files when supplied) with self-hosted Vazirmatn fallback stack, 2 preloaded weights | Follows font instruction; avoids runtime external font requests. |
| No dark theme | Light-only marketing + Workspace | Brief mandates bright, white-dominant identity; light-only keeps contrast system tight. |
| Unknown product specifics | Assumption register (doc 08); omit or label «نمایشی» — never invent capabilities | User rule: identify missing information as assumptions rather than inventing product capabilities. |
| State | React Context + reducer; URL search params for service-internal tabs where useful | Sufficient for prototype; no state library. |

---

## 4. Canonical product vocabulary

| Product | Persian display name | Latin slug | Module color | One-line role |
|---|---|---|---|---|
| Document processing | آسیاب | `asiyab` | Turquoise | اطلاعات پنهان در اسناد را استخراج، بازیابی‌پذیر و قابل جست‌وجو می‌کند. |
| External monitoring | بجور | `bejoor` | Teal-green | منابع بیرونی را طبق برنامه جمع‌آوری، پالایش و به گزارش قابل استفاده تبدیل می‌کند. |
| NL analytics | راوی | `ravi` | Soft violet | با زبان طبیعی از پایگاه‌های داده سؤال می‌پرسد و پاسخ قابل فهم می‌سازد. |
| Business operations | دستیار سپیدار | `sepidar-assistant` (workspace: `sepidar`) | Subtle amber | دسترسی به اطلاعات سپیدار و فرایندهای پیش‌فاکتور را ساده‌تر می‌کند. |
| Platform | زیرساخت تترا | `infrastructure` | Navy/blue | زیرساخت پردازشی و مدل‌های زبانی را در محیط مورد توافق سازمان مستقر می‌کند. |

Brand line: **«از داده تا تصمیم»**.
Tagline variants in story source: «تترا؛ از داده تا تصمیم، در کنار سازمان تو» and «از زیرساخت تا کاربرد، از داده تا تصمیم».

---

## 5. Traceability to the brief

| Brief area | Covered in |
|---|---|
| Sitemap (11 pages + Workspace), header/nav, page hierarchy | 01 |
| User journeys & target-audience messaging | 01 |
| Color system, typography, layout, tokens, Persian copy rules | 02 + `design-tokens.json` |
| Scroll storytelling, 3D scene evolution, motion patterns, reduced motion, perf budgets | 03 + 06 |
| Workspace config, shell, sidebar, assistant-first home, global assistant, service IA | 04 |
| Reusable component inventory | 05 |
| Stack, rendering, state, 3D strategy, performance, test strategy | 06 |
| Folder layout, naming, import boundaries | 07 |
| Strict exclusions, demo labelling, no-fake-claim guardrails | README + 02 + 06 + 08 |

---

## 6. Assumptions & open inputs before Phase 1

The full register lives in [`08-assumptions-and-open-questions.md`](./08-assumptions-and-open-questions.md). Key blockers/assumptions before Phase 1:
1. **IRANSans font files are not present in the repository.** Phase 1 wires guarded IRANSans faces + drop-in folder `public/fonts/iransans/`; until files are supplied, the stack falls back to self-hosted Vazirmatn (local package, no runtime CDN) + system fallbacks. No blocking.
2. **No backend, no real integrations.** Demo request form, assistant, and all service screens are frontend prototypes with labelled sample data. Adapters are isolated for later replacement.
3. **No production analytics/CRM endpoints, domain, contact details, pricing, or legal pages** are assumed; none are invented.
4. **Brand marks:** TETRA wordmark and four module glyphs will be designed as inline SVG components (no external logo asset exists in repo).
5. **No unsupported product capabilities** (e.g., final invoice posting, tax, upload, live DB connection forms, named LLM vendors) appear in UI or assistant replies.
6. Any future asset (3D model, raster image) must respect the art direction + performance budgets in 02/03/06; default implementation is procedural geometry + SVG.
