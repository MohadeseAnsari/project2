# 03 — Motion Design Specification

Depends on: `02-design-system.md` (tokens), `04-workspace-architecture.md` (surfaces)
Motion tokens in machine form: `design-tokens.json` → `motion`

---

## 1. Motion principles

1. **Motion explains, never decorates.** Every animation maps to a state change: scroll progress, module activation, panel resize, data update, step completion.
2. **One spatial language.** The homepage diorama assembles and docks modules; product visuals use the same isometric slabs, connective paths, and module colors; UI panels slide along their real axis (RTL-aware).
3. **Quiet by default.** No idle bobbing, auto-rotating 3D, looping particles, or carousels. Motion happens in response to the user, or once when a section enters view.
4. **Native scroll is sacred.** No scroll hijacking, no smooth-scroll library, no scroll snapping in the story. ScrollTrigger only reads native scroll progress and scrubs a timeline.
5. **Two engines, clear ownership.**
   - **GSAP + ScrollTrigger** → scroll-linked homepage story (scenes 1–8), scrub timelines, scroll reveals on marketing sections.
   - **Framer Motion** → discrete UI state transitions (mega menu, mobile drawer, accordion, tabs, assistant panel, config transition, sidebar collapse, message entrance, shared layout indicators).
   - **CSS transitions** → hover/focus/pressed micro-states only.
6. **Budgeted.** Animate `transform` and `opacity` only (exceptions: grid column width for the assistant dock and sidebar — single element each; accordion height via CSS grid rows). Nothing animates continuously off-screen.
7. **Accessible by construction.** `prefers-reduced-motion: reduce` is a first-class mode, not an afterthought; motion never carries information alone.

---

## 2. Motion tokens

| Token | Value | Usage |
|---|---|---|
| `duration.instant` | `90ms` | Hover/press feedback on dense controls |
| `duration.fast` | `140ms` | Fades, tooltips, small exits |
| `duration.base` | `200ms` | Accordion, tabs, menu, standard UI |
| `duration.moderate` | `280ms` | Sidebar width, page reveal, drawers |
| `duration.slow` | `420ms` | Chart data change, larger panels |
| `duration.scene` | `700ms` | Scene copy / visual crossfade windows |
| `duration.cinematic` | `1800ms` | Full workspace assembly transition (total) |
| `easing.standard` | `cubic-bezier(0.2, 0, 0, 1)` | Most UI transitions, panels, width |
| `easing.enter` | `cubic-bezier(0.22, 1, 0.36, 1)` | Elements entering (decelerate) |
| `easing.exit` | `cubic-bezier(0.4, 0, 1, 1)` | Elements leaving (accelerate) |
| `easing.scrub` | GSAP `scrub: 0.5` | Scroll-linked story damping |
| `spring.ui` | Framer `{ type: "spring", stiffness: 320, damping: 34, mass: 0.8 }` | Active indicators, toggles (no bounce) |
| `spring.panel` | Framer `{ type: "spring", stiffness: 260, damping: 32, mass: 0.9 }` | Assistant panel, drawer (critically damped feel) |
| `stagger.item` | `40ms` | Lists/messages/grid items (max 6 items) |
| `stagger.scene` | `60ms` | Copy lines within a scene |
| `distance.micro` | `4px` | Tab content, tooltip offset |
| `distance.small` | `8px` | Menu, dialog, page reveal, messages |
| `distance.medium` | `16px` | Scene copy, scroll reveals |
| `distance.large` | `24px` | Hero/editorial reveals (once) |

Hard rules:
- Enter transitions use `easing.enter`; exits use `easing.exit` and are 30–40% shorter.
- No bounce/elastic easing on layout or panels. Icon micro-scale (0.92 → 1) may use `spring.ui`.
- Exit animation must never delay navigation: route transitions enter-only, max 220ms.
- Framer `Transition` defaults come from a shared `src/lib/motion.ts`; no inline magic numbers scattered in components.

---

## 3. Homepage scroll storytelling (Scenes 1–8)

### 3.1 Structure & scroll mechanics

- **Desktop / Tier A-B, no reduced motion:** `StoryExperience` renders two columns (CSS grid, 12 cols):
  - **Copy column (RTL start, right):** 5 cols. Scenes 1–8 stacked; each scene block `min-height: 85svh`, vertically centered content, max-width ~28rem. Natural document flow — no pinning of text.
  - **Visual column (RTL end, left):** 7 cols. Sticky container `position: sticky; top: 0; height: 100svh` containing `StoryCanvasHost` (R3F canvas Tier A, or SVG isometric fallback Tier B). Copy scrolls beside a stationary visual; the visual *evolves* with scroll.
  - Wrapper bottom includes a **hold segment** (~50svh) so Scene 8 ecosystem state lingers before Scene 9.
- **Master timeline:** one ScrollTrigger on the wrapper (`start: "top top"`, `end: "bottom bottom"`, `scrub: 0.5`). Master progress `0→1` is mapped to scene-local progress: `local = clamp(progress * 8 - sceneIndex, 0, 1)`; scene boundaries get a 20% crossfade window. The ScrollTrigger writes to a shared mutable progress store (`useStoryProgress` ref + subscription) — **no React state update per scroll frame**.
- **Copy transitions:** each scene copy block gets its own ScrollTrigger (`start: "top 65%"`, `end: "bottom 35%"`, `toggleActions: "play reverse play reverse"` or scrub) controlling opacity `0 → 1 → 1 → 0` and `y: 16px → 0 → 0 → -12px`. Headline and body stagger 60ms; CTA link appears last. No characters/split-text animation; no per-word animation.
- **Scene visual transitions:** inside the canvas timeline, each scene's visual "rig" (platform arrangement, layer stack, module apparatus) is driven as a pure function of damped master progress. Transitions between scenes are **assemblies/morphs** of the same objects (layers rise, paths extend, modules dock), never hard cuts.
- **Progress rail:** slim vertical rail fixed at the RTL start edge (outside content, desktop ≥1200 only), 8 dots + labels on hover/focus. Active dot follows current scene with `layoutId` (Framer). Clicking an anchor scrolls natively (`scrollIntoView({behavior: reduced ? 'auto' : 'smooth'})`) — no custom scroll hijack. `aria-current="step"` on active anchor.
- **Mobile / reduced motion / Tier C:** no sticky canvas or scrubbed timeline: scenes stack normally; each scene shows a static SVG visual (same isometric composition for that stage) above/below its copy. Reveal = single opacity fade (or none under reduced motion). Progress rail hidden on mobile.

### 3.2 Scene-by-scene visual choreography (local progress 0→1)

| Scene | Visual evolution (same isometric diorama) | Camera / motion budget | Copy motion |
|---|---|---|---|
| **1 — Organization** | Platform eases from `y -24px` fade-in on first reveal (once), or scrubbed 0–0.4. Six department/source nodes (مدیریت، مالی، فروش، اسناد، پایگاه داده، منابع بیرونی) settle around central core; connective paths faint, unconnected. Labels fade in α 0→1 (0.3–0.7). | Orthographic, 30° elevation; slow dolly-in equivalent (scale 0.96→1.0) driven by scroll; no rotation. | Eyebrow + headline + one line, stagger 60ms. |
| **2 — Problem** | Paths retract/fade to dotted (`0–0.6`); node clusters drift apart outward by 6–10%; a soft cool-gray veil slightly desaturates the scene; central core tile shows a subtle “؟” marker / empty decision table. | Camera holds; separation distance tied to progress (scrub). | Mandated question rises as headline; body dims problem framing. `h2` uses `quote`/display sizing. |
| **3 — Infrastructure** | Foundation slabs slide in under core from below staggered (زیرساخت پردازشی → مدل‌های زبانی → لایه سرویس): `y +32 → 0`, α 0→1, 0.15 stagger (scrub). Navy/blue edge lighting ignites bottom-up; loose nodes align toward core. | Small lift toward foundation (camera target y down slightly) to reveal layers; ≤ 6° yaw. | Headline: «هوش مصنوعی، در محیط خودتان.» + body + small trust line «در محیط مورد توافق شما؛ در صورت نیاز، در شبکه داخلی سازمان». |
| **4 — آسیاب** | Turquoise dock arm extends from core toward Asiyab station (`0–0.25`). Document sheets (PDF/Word/Excel/تصویر/صوت glyph tiles) slide along path into a 3-step extraction gate (`0.25–0.75`); sheets lose “raw” outline and emerge as structured cards with text lines; structured cards settle into a database cylinder node with turquoise band; dust/particles? none. | Pan/rotate slightly toward Asiyab station (≤ 7° yaw), hold. | Headline + 1–2 lines + text link «مشاهده آسیاب». |
| **5 — بجور** | Teal-green outer ring/satellites (RSS, خبری, کانال) become visible at scene edge; incoming feed tokens travel through 4 mini-gates (دریافت → استخراج → پردازش و تولید محتوا → انتشار) and exit as a single tidy digest card toward core/database. Duplicate tokens fade out at gate 2 (dedup). | Camera pans opposite side toward external ring; slight pull-back. | Headline + 2 lines + «مشاهده بجور». |
| **6 — راوی** | Violet connector links DB cluster nodes (PostgreSQL، SQL Server، SQLite mini-plinths). A Persian question tile lifts from core → passes a “schema/ساختار داده” prism → becomes a clean SQL slab (rendered as abstract lines, not readable code) → result slab rises with three bar columns and a small KPI ring, table grid hint. Optional scenario branch = second faint path with dashed line and neutral label chip «سناریوسازی (در صورت پشتیبانی)». | Camera tilts lower toward DB cluster; chart bars grow with local 0.55–0.85 progress (scrub, once per scroll direction). | Headline + 2 lines + «مشاهده راوی». |
| **7 — دستیار سپیدار** | Amber bridge extends to a Sepidar terminal plinth (ledger window + stock boxes + proforma card). Three small exchange pulses travel bridge both ways (request/response), then a proforma slip lifts with a check notch. No continuous loop — pulses tied to 0.2–0.7 progress. | Pan to Sepidar station, gentle return; ≤ 7° yaw. | Headline + 2 lines + «مشاهده دستیار سپیدار». |
| **8 — Ecosystem** | All four module stations/bands dock symmetrically into the central 5-layer stack: زیرساخت → مدل → گردآوری و آماده‌سازی (آسیاب، بجور) → تحلیل (راوی) → عملیات (دستیار سپیدار). Paths connect into a clean orbital loop. A single **modularity beat** (local 0.55–0.8): each module segment brightens then dims in sequence once (60ms stagger), conveying on/off modularity without dismantling the scene. | Camera pulls back to overview (scale 1.08→1.0); settle; no rotation. | Headline «یک محیط یکپارچه؛ به‌اندازه نیاز شما.» + body + supporting line. Hold ~50svh before Scene 9. |

**Scene 9 (conversion):** outside the story track; static composed layout (brand lockup / calm isometric vignette SVG), entered with a single viewport reveal (`Reveal`, 16px y, 420ms, once). Two CTAs: primary «درخواست دمو» → `/demo`; secondary «آشنایی با محیط کار تترا» → `/workspace`. No canvas, no looping motion.

### 3.3 3D motion rules (Tier A R3F canvas)

- **Frameloop:** `frameloop="demand"`. Scroll progress calls `invalidate()` (throttled to rAF). No continuous render loop. Pause when `document.hidden` or story wrapper off-screen via `IntersectionObserver`; resume + `invalidate()` on re-entry.
- **Damping:** scene-local progress is smoothed in `useFrame` with `THREE.MathUtils.damp(current, target, 4, delta)` before applying transforms; idle frames stop because demand rendering ends once settled.
- **Animated properties:** group positions/rotations, material opacity/emissive intensity (bounded), path draw progress (`line.geometry.setDrawRange` or scaled segments), bar scaleY, camera position/target. No per-frame geometry/material allocations (pre-allocate vectors/colors).
- **Camera:** one orthographic camera; per-scene target position/zoom defined in a lookup table; interpolated by scene weights (smoothstep windows), never free-orbit. Optional tiny pointer parallax on desktop Tier A only: camera offset ±0.15 units, damped, disabled on touch/reduced motion — purely secondary.
- **Initial load:** canvas fades in over the SVG fallback (opacity 0→1, 350ms) once first frame is ready, so LCP is the server-rendered copy/fallback, never a blank canvas.
- **SSR/fallback parity:** SVG fallback exposes the same 8 scene states (`sceneIndex` prop) with static isometric illustrations; swapping tiers never changes layout dimensions (same aspect ratio container).

---

## 4. Product page & marketing choreography

All scroll-triggered demos play **once** when their visual enters viewport (`amount: 0.35`); re-entering does not replay unless the user interacts. All are pure SVG/CSS/DOM (no WebGL). Each demo also works fully by click/keyboard without waiting for animation.

| Surface | Sequence (on first in-view) | Interaction | Reduced motion |
|---|---|---|---|
| **Asiyab workflow demo** | File-type chips (PDF، Word، Excel، تصویر، صوت) settle in a row (stagger 40ms) → active sample tile travels into extraction block (280ms) → 4 stages light sequentially: استخراج/OCR/رونویسی → پاک‌سازی → برداری‌سازی → ذخیره (160ms each) → output snippet/cards fade+y 8px (stagger 40ms). Total ≈ 1.6s. | Selecting a file-type chip crossfades the sample preview (input → extracted text snippet → status) 180ms; never auto-cycles. | Final state rendered immediately; chip changes crossfade 0–90ms. |
| **Bejoor 4-stage workflow** | Connector line draws through 4 stages (دریافت → استخراج → پردازش و تولید محتوا → انتشار), 180ms per stage, stage cards activate with tint; ends on digest preview card fade (220ms). Total ≈ 1.2s. | Clicking/keyboard-focusing stage sets active detail panel (fade 140ms). Toggle «انتشار خودکار / تأیید کارشناس» slides thumb 160ms and morphs the publication path between solid and dashed (200ms). | All stages active, no line draw; toggle changes instantly + label. |
| **Ravi query demo** | On run (or first in-view for default question): question card → schema chips highlight (3×100ms) → SQL block lines reveal stagger 35ms (≤ 350ms) → result panel enters + chart bars grow `scaleY 0→1` 480ms stagger 30ms. Total ≈ 1.5s. | Choosing a sample question or pressing «اجرای پرسش»: old result fades 120ms, steps replay (fast 900ms max), chart updates; table/chart switch crossfades 160ms; CSV download is immediate. Scenario slider/selector updates values with 140ms fade (no animated counters). | All steps and final results shown instantly; switching views opacity 90ms; CSV untouched. |
| **Sepidar role & proforma demo** | Role controls slide active pill (`layoutId`, 200ms); permission-dependent panel crossfades + y 6px (160ms), allowed rows stagger 30ms. Proforma: added line item expands 200ms (grid rows + opacity); total updates with 120ms fade. Sync status bar fills once 500ms when visible (never loops). | Role switch (کارشناس فروش / مدیر / مدیر سیستم) updates permitted tabs/actions; add/remove demo line item; simulate «ارسال برای ثبت» → status chip morphs to «آماده ثبت (نمایشی)» 200ms. | Instant panel swap; no bar fill; status changes only. |
| **Infrastructure layer diagram** | Layer stack rises in sequence (bottom→top) stagger 80ms, y 16px, connective lines draw 400ms, once. | Hover/focus on a layer highlights linked product links; click pins detail (keyboard accessible). | Static diagram, all layers visible; selection only changes highlight. |
| **Solutions master-detail** | Detail panel content enters y 6px + opacity 160ms on selection; list items reveal once on view (stagger 40ms, max 6). | Arrow keys / click change problem; mobile uses accordion (grid-rows 200ms). | No reveal/stagger; panel swap opacity 0–90ms or instant. |
| **Accordions** | Expand/collapse height `grid-template-rows: 0fr ↔ 1fr` 200ms `standard` + content opacity 0→1 160ms; chevron rotates 180° 160ms. | Full keyboard support via Radix Accordion (`Enter/Space`, `ArrowUp/Down`, `Home/End`). | Instant expand/collapse (no height animation). |
| **Generic section reveals** | `Reveal` wrapper: opacity 0→1, y 16→0, 420ms `enter`, `once: true`, viewport margin `-10%`. Headlines/body stagger 60ms. Never applied to content already in first viewport (hero renders visible in SSR for LCP). | — | Nothing revealed by motion; content always visible. |
| **Charts** | Bar grow 480ms once; line path draw `stroke-dashoffset` 600ms; KPI numbers appear with content (no count-up). On data change: 280ms crossfade + bar transform. | View switcher (chart/table); tooltips fade 120ms; focus/keyboard reveals tooltip. | Final chart immediately; updates instant. |
| **Images / media** | Only opacity fade after load if lazy; no Ken Burns/zoom; hover scale ≤ 1.02 on editorial thumbnails (160ms). | — | No transform. |

---

## 5. Header, navigation & page transitions

### 5.1 Floating header
- **Initial mount:** y `-8px → 0`, opacity `0 → 1`, 300ms `enter`, once after hydration; header space is reserved (no layout shift).
- **Scroll state:** at `scrollY > 24px`, header height 68→62px (padding), background opacity 0.72→0.88, shadow `sm→glass`, 200ms CSS transition. Driven by a single passive scroll listener / ScrollTrigger; toggles a `data-scrolled` attribute, no re-render per frame.
- **Active link:** underline/indicator shared via Framer `layoutId` on route change (200ms). Hover: text color ink-900 + subtle pill background 140ms.
- **Mega menu:** `AnimatePresence`; enter opacity 0→1, y 8→0, scale 0.985→1, 180ms `enter`; product items stagger 30ms (max 4); exit opacity→0, y 4, 120ms `exit`. Hover intent open 120ms on fine pointers; keyboard opens immediately on `Enter/Space/ArrowDown`; `Escape` closes and returns focus to trigger. No scrim on desktop (menu floats; click outside closes). Content is pre-rendered in DOM (hidden) or loaded on first intent — avoid fetching at open.
- **Mobile drawer:** slides from inline-start (right) via `x: 100% → 0` (or logical transform), 260ms `spring.panel`; scrim fades 180ms; closes 200ms. Focus trapped; body scroll locked; product group expands via accordion (200ms).
- **Header hide-on-scroll:** not used; header remains available for accessibility and trust. Only height/background changes.

### 5.2 Page transitions
- Marketing route changes: scroll resets to top; main content enters opacity 0→1 + y 8px, 220ms `enter`. No exit wait. Implement via route-group `template.tsx` (Framer) — server-rendered content still appears without JS.
- Workspace internal service navigation: main content crossfade 160ms + y 4px; shell/sidebar never remount. Active sidebar indicator animates with `layoutId` 220ms.
- Browser back/forward restores state per Next.js defaults; no custom intercept.

---

## 6. Workspace motion

### 6.1 First-visit configuration & assembly transition
Config page controls: Yes/No segmented control thumb slides 160ms `spring.ui`; card border/tint 160ms; no page-level entrance animation beyond a single 320ms fade+y 8px of the card. CTA «ساخت محیط کار» enabled always; press scale 0.985 → 1 (90ms); disabled until at least config valid (always valid).

**Assembly transition overlay** (`WorkspaceAssemblyTransition`, client-only, full-viewport opaque white with canvas wash; total **≤ 1700ms**; skippable at any time via visible «رد شدن» button or `Escape`):

| Time | Stage | What happens |
|---|---|---|
| 0–160ms | Lift | Selected service tiles (from config) highlight; unselected tiles dim/omit. Core TETRA mark appears center. |
| 160–900ms | Assemble | Each selected module tile travels along a curved SVG path (Framer `animate` on transform/opacity) into its slot around the core; slot ring ignites in module color on arrival. Slots arrive in fixed order: آسیاب (turquoise) → بجور (teal) → راوی (violet) → دستیار سپیدار (amber), 120ms apart. If 0 selected, only core settles. |
| 900–1300ms | Resolve | Core settles with a single soft ring pulse (no infinite pulse); headline «محیط کار شما آماده است» fades in (180ms); thin progress hairline completes. |
| 1300–1700ms | Reveal | Overlay fades out (opacity 260ms); workspace shell is mounted underneath; sidebar service items stagger in 40ms; main home fades+y 8px (200ms). |
| Any time | Skip | «رد شدن» / `Escape` cancels timelines, unmounts overlay immediately, navigates to `/workspace` with a 160ms fade. Reduced motion: transition is skipped entirely (direct navigation + 90ms opacity). |

No WebGL in the transition; all SVG + DOM transforms. Returning visitors never see it again unless they reset. Config is persisted before the transition starts, so a refresh mid-transition lands on the ready workspace.

### 6.2 Sidebar
- Collapse/expand: width 248px ↔ 72px, 220ms `easing.standard` on the grid column; labels fade out 90ms (collapse) / fade in 140ms after 60ms delay (expand). Icons stay fixed at 24px with centered alignment so there is no horizontal jitter during width change.
- Tooltips (collapsed): 150ms hover/focus delay, 120ms fade+y 4px enter, auto-flip placement, `role="tooltip"`, `aria-describedby`; hidden on touch (tap targets still 44px).
- Active indicator: module-tinted rounded pill behind the item, shared `layoutId="sidebar-active"`, 220ms `spring.ui`; small module-color rail at the inline-start edge. Active label weight 500.
- Icon micro-animation (state-driven, not idle): on activation, the module glyph plays a single subtle path nudge/draw (180–220ms, e.g. آسیاب lines extend, بجور ring emits one dot, راوی query bar fills, سپیدار node links, گفتگو bubble dot pulses once). No looping icon animations.
- Settings/menu row hover: background `canvas-soft`, 120ms CSS.

### 6.3 Assistant dock & full page
- **Open dock:** assistant grid column width `0 → clamp(360px, 28vw, 420px)` via Framer `animate` on a measured CSS variable or grid template, 260ms `easing.standard`; panel inner content opacity 0→1 180ms with 60ms delay. **The main column resizes in the same transition — the panel never overlays content.** The transition is interrupted cleanly if toggled mid-flight (`AnimatePresence` + layout).
- **Close dock:** width→0 220ms `easing.exit`; content fades 100ms. Focus returns to the trigger icon.
- **Open focus:** when opened via click/keyboard, move focus to the assistant composer (or context selector if thread empty); `Escape` closes dock and restores focus to trigger (unless focus is inside a nested popover; popover closes first).
- **Context selector popover:** opacity 0→1 + y 6px, 140ms enter; 100ms exit; chevron rotates 160ms; keyboard listbox/roving focus.
- **Messages:** user message enters opacity 0→1 + y 6px, 160ms; assistant reply same after mock delay; stagger 40ms for grouped suggestion chips (max 4). Auto-scroll to newest message smoothly (or instant under reduced motion). «گفتگوی جدید» clears with 140ms crossfade to empty-state hero.
- **Mock thinking state:** three small dots with a gentle sequential opacity pulse (900ms cycle) **only while mock latency runs (500–800ms)**; replaced under reduced motion by a static «در حال آماده‌سازی پاسخ نمایشی…» line. No looping animation otherwise.
- **Assistant trigger icon (topbar):** stateful, not continuously animated. Idle: static with a tiny brand dot. Hover/focus: icon draw/stroke nudge 200ms. Panel open: filled brand tint + pressed state. Mock reply arriving while panel closed (edge case) triggers one 400ms ring pulse + badge; stops. When dock opens, `aria-expanded="true"`.
- **Expand to full page `/workspace/assistant`:** 180ms fade+y 6px; docked panel closes without exit delay (same thread store). Back to workspace returns to previous service route.
- **Mobile assistant:** opens as a full-view replacement (no overlay) with a 220ms slide-in from inline-end within the main scroll region; back button returns to previous view; composer anchored above safe-area bottom.

### 6.4 Service page transitions
- Tab switch: old panel opacity→0 90ms, new panel opacity 0→1 + y 4px 140ms; URL search param updated (`?tab=`) without remounting shell. Under reduced motion: instant content swap (≤ 90ms opacity).
- Filter/chip changes (Asiyab/Bejoor): list items crossfade + 4px y stagger 25ms (cap 8); no layout jump using stable row heights.
- Proforma add-row: 200ms expand + opacity; remove-row collapses 160ms; totals fade 120ms.
- Settings toggle: 160ms thumb/check; when disabling the currently open service, route to `/workspace` with 180ms main fade + inline toast (3200ms auto-dismiss, pause on hover/focus, `role="status"`).
- Toast: enter y 8→0 + opacity 200ms; exit 140ms.

---

## 7. Reduced-motion specification

Activation: OS `prefers-reduced-motion: reduce` via CSS media query + `useReducedMotion()` (Framer) + `gsap.matchMedia()` in the story. Also checked before mounting 3D (never mounts under reduced motion). No in-app override toggle (rely on OS setting; testable via DevTools emulation).

| Surface | Normal | Reduced motion |
|---|---|---|
| Homepage scroll story | Sticky canvas + scrubbed 8-scene timeline | No pin/scrub. Scenes stack in normal flow; each scene shows its static SVG stage + copy; no opacity-driven hiding (copy always visible); progress rail hidden. |
| 3D canvas | Tier A or B | Never loaded; static SVG per scene (Tier C). |
| Section reveals (`Reveal`) | Fade + 16px y | No transform, immediate visible (or ≤ 90ms opacity). |
| Mega menu / drawer / popover | Slide/fade/scale | Instant or ≤ 90ms opacity; no slide/scale. Focus behavior unchanged. |
| Page transitions | 220ms fade+y | None (instant). |
| Accordion | Height + chevron rotate 200ms | Instant open/close; chevron state changes without rotation. |
| Product demos (Asiyab/Bejoor/Ravi/Sepidar/Infra) | Multi-step choreography | All stages/results rendered in final state; user interactions swap content with ≤ 90ms opacity or instantly; no bar growth/path draw. |
| Charts | Grow/draw animations | Final state immediately. |
| Sidebar collapse | 220ms width + label fade | Width change instant (or 90ms), no label fade; active pill moves without spring (instant). |
| Tooltips | Fade + 4px y | Instant show/hide. |
| Assistant dock | 260ms width resize + content fade | Width change instant; content appears immediately (no fade delay). Main content still resizes (no overlay). |
| Assistant icon | Hover draw, 400ms ring pulse | Static icon; state conveyed by color/label only. |
| Mock thinking | Animated dots | Static text «در حال آماده‌سازی پاسخ…». |
| Messages / suggestions | Fade+y, stagger | Appear immediately. |
| Config assembly transition | 1700ms assembly | Skipped; direct route + instant workspace (90ms opacity max). |
| Form submit state | Spinner + success reveal | Brief static text change, no spinner rotation (text «در حال ثبت…» acceptable) / instant success. |
| Auto-scroll (chat) | Smooth | Instant jump. |

Implementation guarantees:
- Framer: wrap app in `<MotionConfig reducedMotion="user">`; CSS transitions gated by `@media (prefers-reduced-motion: no-preference)` or overridden in a `reduce` block.
- GSAP: build all scroll timelines inside `gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", ...)`; the reduced branch renders static/stacked content with no ScrollTrigger; cleanup via `mm.revert()`.
- CSS: global `@media (prefers-reduced-motion: reduce)` kills non-essential transitions/animations (`animation-duration: 0.01ms !important` scoped to decorative/utility classes only, not focus visibility).
- No auto-playing video/GIF; if any media added later, provide pause control and poster.

---

## 8. Performance & implementation constraints

**Frame budget**
- Target 60fps desktop (mid-tier integrated GPU), ≥ 30fps on Tier B mobile Safari/Chrome; no long task > 50ms during scroll scene transitions.
- Single rAF pipeline: GSAP ticker drives scroll progress; R3F demand loop renders only when invalidated. Never run independent `setInterval`/`requestAnimationFrame` loops for visuals.
- Avoid React re-renders on scroll: progress lives in a ref/store; only scene index changes (8 total) may trigger state updates for copy emphasis / progress rail.
- Animate only `transform` / `opacity`; `filter: blur` and `box-shadow` are static (glass blur never animated).
- `will-change: transform` only on actively animating elements (Framer/GSAP manage this); avoid permanent promotion of large lists.
- ScrollTrigger: `invalidateOnRefresh: true`, refresh debounced 150ms on resize; `ScrollTrigger.config({ ignoreMobileResize: true })`; all triggers killed on unmount; no ScrollTrigger on reduced-motion or when story is below fold and JS chunk not loaded.
- Framer Motion: use `LazyMotion` + `domAnimation` features where possible (except components requiring layout animations, which use `domMax` in a scoped provider loaded only in workspace/story rail); avoid `layout` animations on large grids; never animate layout inside the 3D story.
- Use `content-visibility: auto` + `contain-intrinsic-size` on below-fold marketing sections (not on the sticky story container or anything measured by ScrollTrigger); `contain: layout paint` on visual sandbox panels.
- IntersectionObserver pauses canvas/reveals when off-screen; `document.visibilitychange` suspends rendering.

**3D budgets (Tier A)**
- One canvas, one orthographic camera, ≤ 80 draw calls, ≤ 80k triangles, ≤ 6 active dynamic lights (prefer 2–3: hemisphere + directional + ambient), `antialias: true` on desktop, `antialias: false` on low-power; DPR clamp `[1, 1.75]` (lower to 1.25 if frame time > 20ms over 30 frames — adaptive quality hook).
- Shadows: at most one directional shadow map at 512px on Tier A only; can be disabled on Tier B-like hardware. No postprocessing/bloom/SSAO/DOF. No external 3D model/texture downloads in Phase 1; procedural geometry + flat materials. If models are added later, compressed GLB (Draco/meshopt), each ≤ 300KB, lazy-loaded.
- Pause rendering when off-screen/hidden; dispose geometries/materials/textures on unmount; `frameloop="demand"`.
- Tier B fallback SVG: inline (not data URI), ≤ 25KB per scene group (shared defs), animates only via transforms/opacity; no rasterization dependencies.

**Loading strategy**
- LCP element is server-rendered text + inline/static SVG fallback; never the canvas.
- 3D tier detection happens after hydration (`requestIdleCallback`, timeout 1200ms) and dynamic-imports the R3F chunk only when: story near viewport, Tier A, reduced-motion false.
- GSAP + ScrollTrigger chunk dynamically imported inside the story client component after mount; product demo components dynamically imported on viewport proximity (`next/dynamic` with same-size skeleton to avoid CLS).
- Route-level code splitting by Next.js App Router; no Framer Motion/Three.js in server components or shared layout bundles beyond what's needed.
- Fonts: preload only IRANSans Regular (400) + Bold (700) woff2; 300/500 load with `swap`; `size-adjust` fallback metrics to minimize CLS; no external font requests.

**Verification checklist (to run in implementation/QA phases)**
1. Scroll story at 1440×900 and 1280×720: no jank, copy readable, scene 8 holds before scene 9.
2. `prefers-reduced-motion: reduce`: story is plain stacked content, no canvas request in network panel, all demos static, assistant resize instant, config transition skipped.
3. Tier B simulation (coarse pointer/mobile viewport or low hardwareConcurrency): SVG stages replace canvas; no R3F chunk downloaded on product pages.
4. Off-screen/tab hidden: canvas invalidations stop (verify via performance profiler / counters).
5. Keyboard-only flow: header mega menu, mobile drawer, accordions, tabs, config radiogroups, assistant dock open/context/close (focus restoration), settings toggle, demo form.
6. Layout shift: CLS ≤ 0.05 during story lazy-load swap and font swap.
7. No animation runs on idle Workspace home or product pages (screenshots diff over 2s with no input, except active mock thinking dots during simulated latency).

---

## 9. Anti-patterns (explicitly forbidden)

- Scroll hijacking, scroll snap on the story, fake smooth scrolling, wheel event listeners altering scroll.
- Idle floating/rotating 3D, floating UI badges over content, perpetual shimmer/glow, bouncing buttons, confetti, page-load preloader curtains.
- Animating `width/height/top/left` beyond the two allowed layout slots (assistant/sidebar grid columns, accordion grid rows).
- Parallax on text blocks, scroll-triggered typewriter effects, character-by-character headline reveals, count-up numbers, auto-playing carousels.
- Motion-only status cues; hidden content that only appears via animation without reduced-motion fallback.
- Animated backdrop blur, animated box-shadows, large `filter: drop-shadow()` animations.
- Long exit transitions blocking navigation; multiple competing focal animations in one viewport.
