# 06 — Technical Architecture

Depends on: `03-motion-design.md`, `04-workspace-architecture.md`, `05-component-inventory.md`, `07-project-structure.md`
Missing-info handling: `08-assumptions-and-open-questions.md`

---

## 1. Architecture at a glance

- **One Next.js App Router application**, two surfaces:
  - Public marketing routes: predominantly **server components / static HTML**, with small client islands for header/menu, scroll story, and interactive demos.
  - Workspace routes: client-interactive demo environment with a persistent shell, local persistence, and deterministic scripted assistant. No backend.
- **Static-first delivery**: marketing pages and Workspace shells can be statically generated/prerendered; no API routes, no server actions, no database, no auth in the prototype.
- **No runtime external requests** beyond the app's own origin: self-hosted fonts, no CDN scripts, no analytics, no model APIs. Assistant replies, demo data, and form submission are local and explicitly labelled as demo.
- **Single source of visual truth**: `docs/phase-0/design-tokens.json` mirrors into `src/styles/tokens.css` (CSS custom properties) and Tailwind v4 theme variables; a token-check script prevents drift.

```mermaid
flowchart TB
  subgraph Browser["Browser (RTL Persian UI)"]
    M["Marketing pages<br/>Server Components / static HTML"]
    H["Client islands<br/>Header, Mega menu, Product demos, Demo form"]
    S["StoryExperience<br/>GSAP ScrollTrigger + progress store"]
    R3F["Lazy chunk: R3F Canvas<br/>(Tier A only, demand rendering)"]
    SVG["Inline SVG fallback<br/>Tier B/C (SSR)"]
    W["WorkspaceProvider (client)<br/>config · UI · chat"]
    WS["Workspace shell + services<br/>pages and components"]
    A["MockAssistantEngine<br/>deterministic, 500–800ms latency"]
    LS[("localStorage<br/>config v1 · ui v1")]
    SS[("Session memory<br/>chat thread")]
  end
  M --> H
  M --> S
  S --> R3F
  S --> SVG
  H --> W
  W --> WS
  WS --> A
  W <--> LS
  A <--> SS
```

---

## 2. Stack decisions

Pin exact versions in Phase 1 from the registry; target compatibility noted.

| Concern | Choice | Rationale / constraints |
|---|---|---|
| Framework | **Next.js (App Router)** with React 19 + TypeScript strict | Static marketing routes, route groups, next/font, next/dynamic; server components keep JS light. No Pages Router. |
| Styling | **Tailwind CSS v4** + CSS custom properties | Tokens from `tokens.css` mapped via `@theme inline`; utility-first with a few semantic component classes; no CSS-in-JS runtime. |
| Animation (scroll) | **GSAP 3 + ScrollTrigger** (free plugins only) | Homepage story scrubbing, scroll reveals; loaded dynamically in the story chunk. No paid GSAP plugins (no SplitText/MorphSVG). |
| Animation (UI) | **Framer Motion** (`motion/react` or `framer-motion` alias) | Mega menu, drawer, sidebar, assistant dock, config transition, shared layout indicators. `MotionConfig reducedMotion="user"`. |
| 3D | **three.js + @react-three/fiber** (React 19-compatible v9) | One orthographic canvas, procedural geometry; no drei/postprocessing dependencies; lazy-loaded client-only. |
| Accessible primitives | **Radix UI** (`react-accordion`, `react-tabs`, `react-tooltip`, `react-dialog`, `react-popover`, `react-radio-group`, `react-switch`, `react-checkbox`, `react-slot`) | Unstyled correct behavior (focus trap, roving tabindex, dismiss); styled with design system. Tree-shaken per component. |
| Icons | **lucide-react** + custom module/brand SVGs | Consistent 1.75 stroke; tree-shaken. |
| Forms | **React Hook Form + Zod** (+ `@hookform/resolvers`) | One demo form; schema-validated, accessible errors; no server call. |
| Fonts | **next/font/local** for IRANSans + **@fontsource-variable/vazirmatn** fallback (self-hosted) | No runtime CDN; preload 400/700; fallback metrics for CLS. |
| State | React Context + reducer | Workspace config/UI/chat only; no Redux/Zustand/Jotai. URL search params for service tabs; localStorage for config/collapsed state. |
| Charts | Custom inline SVG + shared helpers | No Recharts/Chart.js; smaller, accessible, on-brand. |
| CSV export | Native Blob + URL.createObjectURL | Client-only demo export with UTF-8 BOM for Excel/Persian. |
| Testing (Phase 1+) | TypeScript, ESLint, Next build; optional Playwright/axe smoke if browser available | No test framework in product bundle. |
| Explicitly excluded | Chart.js/Recharts, MUI/Chakra/shadcn CLI, Lenis/smooth-scroll libs, Redux/Zustand, SWR/React Query, next-auth, any backend/DB/LLM SDK, analytics SDKs | Unnecessary weight or implies unbuilt capabilities. |

---

## 3. Rendering & route strategy

| Route | Rendering | Client boundaries |
|---|---|---|
| `/` | Static (RSC) | `FloatingHeader`, `StoryExperience` (GSAP + lazy canvas), `Reveal` wrappers, `StoryProgressRail` |
| `/products`, `/products/*` | Static RSC | Header, `Reveal`, product demo islands (`AsiyabFlowDemo`, `BejoorWorkflowDemo`, `RaviQueryDemo`, `SepidarRoleDemo`, `InfraStackDiagram`-like on infra), accordions via CC wrappers |
| `/infrastructure`, `/solutions`, `/about` | Static RSC | Header, `InfraStackDiagram`, `SolutionsExplorer` |
| `/demo` | Static RSC + CC form | Header, `DemoRequestForm` |
| `/workspace/setup` | Client route inside `WorkspaceProviders` | `SetupScreen`, `SetupTransition` |
| `/workspace/*` | Client shell over static prerender | `WorkspaceProvider`, `WorkspaceShell`, all services/assistant components |
| `sitemap.xml`, `robots.txt` | Metadata routes | Exclude `/workspace/setup`; include public + workspace demo routes |

Rules:
- `"use client"` only at leaf islands (or providers); content modules and most page composition stay RSC.
- No `next/dynamic` for everything; only for: story canvas host, GSAP story chunk, R3F chunk, heavy product demo islands when below the fold.
- Metadata via Next Metadata API per route (`title`, `description`, `openGraph`, `alternates.canonical`); root `<html lang="fa" dir="rtl">`; `metadataBase` placeholder relative/absolute site URL via env with safe default (assumption; no production domain provided).
- Marketing `template.tsx` provides enter-only transition; Workspace shell persists across its sub-routes.

---

## 4. Story & 3D subsystem

### 4.1 Data & control flow
```
Content (home scenes) ──► StoryExperience (CC)
                            │  gsap.matchMedia("(prefers-reduced-motion: no-preference)")
                            ├─ ScrollTrigger (master, scrub 0.5) ──► StoryProgressStore (ref)
                            ├─ per-scene copy triggers (toggle classes / gsap tweens)
                            ├─ Tier C: static stacked scenes, no canvas
                            ├─ Tier B: inline SVG stage + lightweight transforms
                            └─ Tier A: StoryCanvasHost (lazy) ──► IsometricSceneCanvas
                                                         subscribes store; damp; invalidate()
```
- `StoryProgressStore` lives in a module/context; `set(sceneFloat)` + `subscribe(cb)`; canvas reads via subscription and uses `invalidate()` on rAF (throttled). React state updated only when `sceneIndex` integer changes (progress rail, a11y `aria-current`).
- Scene weights: `sceneIndex = floor(p * 8)`, local `l = clamp(p*8 - i, 0, 1)`; crossfade weights for neighboring scenes (smoothstep over boundary 12%). Rig functions map each scene's local progress to object positions/opacities; everything is deterministic (no random per-frame).
- Camera table: one entry per scene (position, target, zoom); blend with smoothstep weights; pointer parallax only Tier A desktop, damped, ±0.15 units, off on touch/reduced motion.
- Memory: geometries/materials created once at module/diorama scope; no allocations in `useFrame`; dispose on unmount. R3F event system not used (no pointer picking on 3D; labels are DOM/SVG overlays).
- Visibility: `IntersectionObserver` on story wrapper + `document.visibilitychange` gate `invalidate()`; if hidden, skip renders.

### 4.2 Tier detection (`detectStoryTier()` — client only)
```ts
type StoryTier = "canvas" | "svg-animated" | "svg-static";
// 1. prefers-reduced-motion: reduce        → "svg-static"
// 2. WebGL2 context unavailable            → "svg-static" (or svg-animated if no reduced motion)
// 3. coarse pointer || innerWidth < 1024   → "svg-animated"
// 4. navigator.hardwareConcurrency <= 4 || (navigator as any).deviceMemory <= 4 → "svg-animated"
// 5. otherwise                             → "canvas" (Tier A)
```
- Detection runs after hydration; SSR always renders `StorySvgStage` + copy (LCP-safe). If Tier A, dynamic import loads after `requestIdleCallback` (timeout 1200ms) and only when the story wrapper is within 1 viewport; canvas fades in 350ms over the SVG fallback (same aspect box).
- WebGL context creation wrapped in try/catch; any error falls back to SVG without user-visible break.
- Canvas settings: `orthographic`, `dpr={[1, 1.75]}`, `gl={{ antialias: true, powerPreference: "high-performance", alpha: true }}`, `frameloop="demand"`, no shadows on Tier B-like hardware; adaptive DPR downgrade if rolling frame time > 20ms.
- `three` colors/materials mirrors tokens; keep a small mapping in `scene3d/materials.ts`.

### 4.3 3D asset policy
- Phase 1–5: **no external 3D assets**; all geometry procedural (rounded boxes via extruded rounded rects, cylinders, low-poly planes, tubes), flat matte materials, emissive strips; text labels as DOM overlays. Zero network payload for 3D besides the JS chunk.
- If later art direction adds GLB assets: compressed GLB (Draco/meshoptimizer) ≤ 300KB each, lazy requested only on Tier A after idle, preloaded geometry budget counted; never used for LCP.

---

## 5. Styling & token pipeline

1. `docs/phase-0/design-tokens.json` — canonical values (colors, module scales, typography scale, spacing, radii, shadows, glass, motion, breakpoints, z-index).
2. `src/styles/tokens.css` — CSS custom properties (`:root`) mirroring JSON; includes semantic aliases (e.g. `--color-text-primary`, `--module-asiyab-ink`).
3. `src/styles/globals.css` — Tailwind v4 import, `@theme inline` mapping tokens to utilities (`bg-surface`, `text-ink`, `rounded-card`, …), base resets (RTL-aware), focus-visible defaults, selection, reduced-motion rules, scrollbar minimal, `::selection`.
4. Tailwind config: v4 CSS-first (`@theme`) — no JS config unless needed; content detection automatic.
5. `scripts/check-tokens.mjs` — reads JSON + CSS, checks required custom properties equal JSON values; run via `npm run check:tokens` (and optionally in `prebuild`).
6. Utility conflicts composed with `cn()` (`clsx` + `tailwind-merge`).
7. Dark theme: not implemented (light only). `color-scheme: light`.

CSS layout notes:
- HTML `dir="rtl"`; use logical properties (`margin-inline-start`, `inset-inline`, `border-inline-end`) and Tailwind logical utilities (`ms-*`, `ps-*`, `text-start`) — never left/right hardcoding except intentional LTR blocks (`dir="ltr"` for SQL/phone/email).
- Fonts: `src/styles/fonts.css` declares IRANSans faces (files under `public/fonts/iransans/`) with `font-display: swap`; fallback Vazirmatn imported from package CSS (`@fontsource-variable/vazirmatn`) with metric fallback stack. If IRANSans files are absent, names simply fall through to Vazirmatn (no broken requests? — implement conditional: Phase 1 checks existence at build time or ships `local()` sources + optional files; see §6).
- Fixed header offset via `--header-offset`; anchor `scroll-margin-top`.

---

## 6. Font strategy (IRANSans not present in repo)

- **Requirement:** IRANSans primary (300/400/500/700); fallback proper local strategy.
- **Implementation:**
  - `public/fonts/iransans/` is the drop-in folder (`Light/Regular/Medium/Bold` woff2, documented naming in `public/fonts/iransans/README.md`). Font files are **not currently supplied** → assumption A1.
  - `next/font/local` requires the files at build time, so Phase 1 uses a guarded approach: a small build-time check (`scripts/check-fonts.mjs` or `fs.existsSync` in `fonts.ts`) decides whether to register local IRANSans faces; until files exist, `--font-sans` = `"IRANSans", "Vazirmatn", ...` and Vazirmatn is self-hosted through `@fontsource-variable/vazirmatn` (imported in root layout), guaranteeing a polished Persian typeface with no runtime external requests and no failed 404 font requests.
  - When IRANSans files are added, Phase 2 enables `next/font/local` (or `@font-face`) with preload for 400/700 only and `adjustFontFallback`, keeping the same CSS variable and scale.
  - Weights map: 300 Light, 400 Regular, 500 Medium, 700 Bold. Typography tokens reference weights numerically only.
- No CDN links; no Google Fonts runtime fetch.

---

## 7. Workspace state & data architecture

### 7.1 Provider & state slices
```
WorkspaceProvider (client)
├─ config: WorkspaceConfig | null        (localStorage "tetra.workspace.config.v1")
├─ hydrated: boolean                     (first effect reads storage)
├─ ui: { sidebarCollapsed, assistantOpen, assistantContext }  (sidebarCollapsed persisted "tetra.workspace.ui.v1")
├─ chat: { messages, isReplying, conversationId }             (memory only)
└─ actions: completeSetup, setServices, toggleService, resetWorkspace,
            setSidebarCollapsed, openAssistant, closeAssistant, setAssistantContext,
            sendMessage, newConversation, abortReply
```
- Pure helpers in `lib/workspace/config.ts`: defaults (`all true`), validation, canonical ordering `["asiyab","bejoor","ravi","sepidar"]`, sanitization.
- Storage wrapper `lib/workspace/storage.ts` handles SSR (`typeof window`), JSON parse errors, quota exceptions; writes are best-effort with a returned boolean (setup shows storage-unavailable notice if false).
- Route guards as client hooks in shell/setup/ServiceGuard; redirects use `router.replace`; no middleware needed.
- Service tab state from `useSearchParams`; updates via `router.replace(pathname + "?tab=" + tab, { scroll: false })`; invalid tab falls back to default.
- Chat store: messages in provider state; sending appends user message, sets `isReplying`, calls `mockAssistantEngine.reply({...})` with abort signal; on resolve appends assistant message; `newConversation` aborts and clears. On provider unmount, abort.
- Assistant context: stored in UI state (memory); if its service becomes inactive → reset to `"general"`.

### 7.2 Mock engine architecture
- `lib/assistant/types.ts` — `AssistantContext`, `AssistantRequest`, `AssistantReply`, `DemoBlock`, `AssistantEngine`.
- `lib/assistant/mock-engine.ts` — implements `reply()`: validates context against active services, matches normalized Persian text (remove ZWNJ/diacritics, Persian→Latin digits, trim) against intent keywords from `content/workspace/assistant.ts`, returns first/best intent with latency 500–800ms via abortable `setTimeout`; default fallback reply + suggestions.
- Intent shape:
  ```ts
  interface AssistantIntent {
    id: string;
    contexts: AssistantContext[];        // allowed contexts
    requiresServices?: ServiceId[];      // only matched if active
    keywords: string[][];                // each inner array = all-of group; groups are any-of
    reply: (ctx: { activeServices: ServiceId[]; context: AssistantContext }) => AssistantReply;
  }
  ```
- Replies never claim live data, never invent product capabilities; inactive-service questions return the documented activation guidance; unsupported requests return scope explanation (see doc 04 §5.3, doc 08).
- No randomness beyond latency range; deterministic content → stable demo.

### 7.3 Demo request flow
- `lib/demo-request.ts`: Zod schema; normalization (`toEnglishDigits`, trim, phone regex `^(?:\+98|0)?9\d{9}$` after normalization); `submitDemoRequest(payload)` returns `Promise<{ok: true}>` after ~600ms local delay; no network call; comment marks replacement point. Form warns before submit that nothing is sent.
- Query param `?problem=<solutionId>` preselects matching problem chip when valid.
- Persist nothing after success (no localStorage PII).

### 7.4 CSV export
- Pure `toCsv(columns, rows)` in `lib/format.ts`: escapes quotes/commas/newlines, prepends UTF-8 BOM, Latin digits; `downloadCsv(filename, csv)` uses Blob + anchor click + revokeObjectURL. No server.

---

## 8. Performance architecture

### 8.1 Budgets

| Metric / asset | Target |
|---|---|
| LCP (mobile, simulated 4G) | ≤ 2.5s (server-rendered hero text or inline SVG) |
| CLS | ≤ 0.05 (font swap + lazy mounts) |
| INP | ≤ 200ms |
| Initial marketing JS (First Load JS, home, excluding lazy story/R3F chunks) | ≤ ~180KB gzip |
| Lazy GSAP+ScrollTrigger chunk | loaded only on story pages, after mount; ~35–45KB gzip expected |
| Lazy R3F chunk (three + fiber + diorama) | ≤ ~230KB gzip; only Tier A, story page, idle |
| Product page JS (excluding lazy demo near viewport) | ≤ ~120KB gzip |
| Workspace route JS | route-split; workspace shell shared chunk ≤ ~180KB gzip + per-service chunks |
| CSS | ≤ 40KB gzip (single global stylesheet, purged utilities) |
| Fonts | 2 preloaded woff2 (400/700), others `swap`; total ≤ ~180KB across used weights |
| 3D frame budget | draw calls ≤ 80; triangles ≤ 80k; no postprocessing |
| Images | AVIF/WebP via next/image when used; explicit width/height/sizes; `priority` only on actual LCP; none required for initial release except OG/favicon |
| External requests at runtime | 0 (no CDN, no analytics, no APIs) |

### 8.2 Techniques checklist
- RSC by default; `"use client"` only on islands listed in doc 05.
- Dynamic imports: `StoryCanvasHost` (`ssr:false`), GSAP/ScrollTrigger inside story effect, R3F diorama inside canvas host, product demos (viewport-proximity dynamic import with reserved min-height), workspace service panels (route-level).
- Fonts: `next/font` local/Vazirmatn self-hosted with `display: swap`, preload critical weights only, CSS variable; no layout shift via fallback metrics and matching line-heights.
- Images: prefer SVG/CSS visuals; any raster via `next/image` with AVIF/WebP, responsive `sizes`, lazy by default, priority only for above-fold LCP; OG image static.
- Scroll: single GSAP ticker; ScrollTrigger scrub; progress store avoids React renders; passive listeners; `will-change` scoped; no Framer Motion in story scroll path.
- 3D: frameloop demand; IntersectionObserver + visibility pause; DPR clamp + adaptive downgrade; module-level geometry/material reuse; dispose on unmount; no textures/models by default.
- CSS: Tailwind JIT; single stylesheet; no runtime CSS-in-JS; `content-visibility: auto` on below-fold long marketing sections (not story); `contain` on sandbox panels.
- Lists/tables: cap rendering (max 8–10 demo rows per dataset; no virtualization needed).
- Routing: prefetch only visible links (Next default); workspace services are small chunks; no prefetch of R3F from workspace.
- Third-party: zero analytics/tag managers/chat widgets.

### 8.3 Core Web Vitals risks & mitigations

| Risk | Mitigation |
|---|---|
| Canvas becomes LCP or blocks first paint | SSR inline SVG + server copy; canvas lazy idle + fade-in; reserved aspect box. |
| Font swap/CLS | Preload 400/700; fallback metrics; line-height boxes fixed; no late font-dependent measurement animations. |
| Long main-thread task on story init | GSAP chunk dynamic import after mount; ScrollTrigger created once; no per-frame React state; debounced refresh. |
| Large workspace bundle | Route-level split; no three/gsap imports in workspace; Radix per-component imports. |
| Mega menu/framer layout jank | `LazyMotion` `domAnimation` for menus; `layoutId` only on small indicators; no layout animations on grids. |
| Animated blurs/shadows | Glass blur static; only transform/opacity animated. |

---

## 9. Accessibility architecture

- Root `lang="fa" dir="rtl"`; skip link in marketing layout; workspace skip link inside shell to `#workspace-main`; route-change focus management (focus main heading container `tabIndex={-1}` on pathname change; preserve on query/tab change).
- Radix primitives for Accordion, Tabs, Tooltip, Dialog, Popover, RadioGroup, Switch, Checkbox → correct ARIA/focus/keyboard out of the box; styled to DS.
- Focus-visible standard: 2px solid `--color-focus-ring`, 2px offset; never `outline: none` without replacement; focus ring visible on module-tinted and dark surfaces (white offset).
- Reduced motion: `<MotionConfig reducedMotion="user">` + `useReducedMotion` guards for custom JS animations + `gsap.matchMedia` + CSS media query; 3D never mounts when reduced.
- Live regions: single polite route/status announcer in Workspace (`aria-live="polite"`), assistant reply completion, toasts, form errors/success; atomic false.
- Forms: labels + descriptions + errors linked; error summary focused on invalid submit; `dir="ltr"` for phone/email; `inputMode`; Persian digit normalization before validation.
- Charts: every chart paired with text summary and data table view; `DataTable` captions/scopes; color + labels; tooltips focusable.
- Contrast enforced by tokens (verified ratios in doc 02); automated check with axe (manual/dev) + token review; no color-only status.
- Keyboard: all flows operable without pointer (documented shortcuts; no keyboard traps; Escape hierarchy in Workspace: popover → dock/drawer/dialog).
- Touch: 44px minimum targets; workspace rows 44–48px; mobile drawer full-height with close button.

---

## 10. Error handling, security & honesty guardrails

- **Error boundaries**: `app/error.tsx` (Persian retry + home link); workspace-specific error boundary around service panels so one failing service doesn't crash shell; WebGL fallback try/catch.
- **Storage failures**: corrupt JSON → re-init setup; write failure → in-memory session config + notice.
- **No secrets / no user data**: no env secrets required; `NEXT_PUBLIC_SITE_URL` optional for metadata canonical (fallback relative); demo form data never leaves browser; chat stored in memory only.
- **XSS**: no `dangerouslySetInnerHTML` with user input; assistant/user text rendered as text nodes; CSV formula-injection guard (prefix cells starting with `= + - @` with `'` in export? Demo data only, but implement safe helper).
- **Claims guardrails** (copy review checklist):
  - Allowed product claims only from docx + brief (see traceability table in README and content files).
  - No security/compliance absolutes; use qualitative «محیط مورد توافق شما؛ در صورت نیاز، در شبکه داخلی سازمان».
  - No performance/detection percentages; no named model vendors/benchmarks; no customer logos/testimonials/stats/pricing.
  - Scenario analysis labelled «در صورت پشتیبانی» + «نمایشی / نه پیشبینی قطعی».
  - Sepidar: «سپیدار سامانه اصلی ثبت اطلاعات است»; prototype never claims real registration.
  - Prototype labels: «داده نمایشی» on all service views and previews; «پاسخ نمایشی» on assistant replies; form disclosure; workspace prototype note.
  - Excluded names (Arbat، Parto، MemoSim) absent from all content and fixtures; add a grep check in QA: `rg -i "arbat|parto|memosim|آربات|پرتو|ممو"` returns none in `src/` (docs may mention them only as exclusions — keep code clean).
- **No fake integrations**: no fetch/XHR except none; no mock service worker mimicking live APIs; adapters (`submitDemoRequest`, `AssistantEngine`) isolated for future real implementation.

---

## 11. Verification plan (per phase, tools as available)

| Layer | Command / method | Gate |
|---|---|---|
| Types | `npm run typecheck` (`tsc --noEmit`) | zero errors |
| Lint | `npm run lint` (ESLint flat config + next rules) | zero errors |
| Tokens | `npm run check:tokens` | CSS ↔ JSON match |
| Build | `npm run build` (production) | success, route table verified |
| Runtime smoke | `npm run start` / dev server + HTTP checks for all 17 routes (200, `lang="fa"`, `dir="rtl"`), 404 route | pass |
| UI verification | Browser screenshots at 375 / 768 / 1024 / 1440 for key routes if browser tooling available; else report limitation | visual + responsive |
| Accessibility | Keyboard walkthrough (header/menu, accordions, tabs, config radiogroups, dock, form); reduced-motion emulation; contrast tokens | pass all flows |
| Edge cases | Setup: all selected, none selected, subset; settings toggle active service; assistant inactive-service question; invalid Ravi tab; Sepidar role guard; empty search/semantic query; phone digits Persian/English/normalization; invalid form submit; CSV download; chat reset; reload persistence | all handled per doc 04 |
| Performance | Lighthouse/Chrome perf if available; network panel: no R3F chunk on reduced-motion/workspace/product pages, no external requests | budgets in §8.1 |
| Honesty grep | Excluded product names absent in `src/`; demo badges present on service pages, previews, assistant messages, form notice | pass |

---

## 12. Known assumptions affecting architecture

See `08-assumptions-and-open-questions.md` for the full register. Top architectural assumptions:
1. No backend/API/LLM; everything local and labelled demo (A18, A19).
2. No auth/SSO; role switch in Sepidar is simulated (A16, A17).
3. IRANSans files pending; Vazirmatn fallback self-hosted (A1).
4. No production domain/analytics/contact data; metadata uses relative/site URL env fallback; footer has no fabricated contact (A3, A23, A31).
5. Workspace config persisted locally; chat session-memory only (A28).
6. Mobile assistant uses full-view replacement to honor never-overlay (A30).
7. Sample datasets and scenario numbers are fictional and labelled (A25–A27, A35).
