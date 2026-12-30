# 05 — Component Inventory

Depends on: `02-design-system.md`, `04-workspace-architecture.md`, `06-technical-architecture.md`, `07-project-structure.md`
Paths are relative to `src/` (proposed in doc 07). Every interactive component is a client component; everything else defaults to server components.

Legend: **SC** server component · **CC** client component · **DS** design-system primitive · **IS** interactive island (CC loaded inside server page).

---

## 1. Foundation & providers

| Component | Path | Type | Responsibility / notes |
|---|---|---|---|
| RootLayout | `app/layout.tsx` | SC | `<html lang="fa" dir="rtl">`, font variables, metadata defaults, viewport, imports `styles/globals.css`, wraps `AppProviders`. |
| AppProviders | `components/providers/AppProviders.tsx` | CC | `<MotionConfig reducedMotion="user">`, ToastProvider, TooltipProvider (Radix). Loaded once at root. |
| SkipLink | `components/layout/SkipLink.tsx` | SC | First focusable link «رفتن به محتوای اصلی» → `#main-content`. |
| MarketingLayout | `app/(marketing)/layout.tsx` | SC | SkipLink + FloatingHeader + `<main id="main-content">` + SiteFooter. |
| MarketingTemplate | `app/(marketing)/template.tsx` | CC | Enter-only page transition (opacity + 8px y, 220ms; none under reduced motion). |
| WorkspaceProviders | `app/workspace/layout.tsx` | CC | Hosts `WorkspaceProvider` (config/UI/chat) around setup + shell routes. |
| ErrorBoundary (route) | `app/error.tsx` | CC | Persian recovery UI; logs nothing external. |
| NotFound | `app/not-found.tsx` | SC | Persian 404 with links to خانه/محصولات/محیط کار. |
| Sitemap / Robots | `app/sitemap.ts`, `app/robots.ts` | SC | Public routes; `/workspace/setup` excluded from sitemap. |
| Token check script | `scripts/check-tokens.mjs` | Node | Verifies `styles/tokens.css` matches `design-tokens.json` (dev check). |

---

## 2. Brand & icons (`components/brand/`)

| Component | Type | Notes |
|---|---|---|
| `Logo` | SC | TETRA SVG mark + wordmark; props: `variant: "full" \| "mark"`, `tone: "ink" \| "light"`, `size`; `aria-label="تترا"` (decorative when adjacent text). |
| `ModuleGlyph` | SC | One SVG component for four modules: `id: ServiceId`; 24px grid, 1.75 stroke; exported `moduleMeta` (name, color token). |
| `InfraGlyph` | SC | Layered slabs icon for infrastructure & models. |
| `AssistantGlyph` | CC (optional animation wrapper) | TETRA assistant mark; static SVG in SC contexts, animated state classes when `state="idle" \| "listening" \| "thinking" \| "open"`. |
| `ServiceQr`? | — | Not needed; no QR features in scope. |
| `IconTile` | SC | Rounded module-tinted tile wrapping a glyph (used in setup, sidebar, cards). |

Utility icons come from `lucide-react` (tree-shaken), size 20/24, stroke 1.75; never duplicated as raw inline paths unless custom.

---

## 3. Design-system primitives (`components/ui/`)

| Component | Type | Props / variants | A11y & motion notes |
|---|---|---|---|
| `Container` | SC | `size: "default" \| "narrow" \| "wide"` | Max-width 1240 / 780 / 1440 + fluid padding. |
| `Section` | SC | `tone: "white" \| "soft" \| "module"`, `id`, padding scale | `scroll-margin-top` for anchors. |
| `SectionHeading` | SC | `eyebrow`, `title (h2)`, `lead`, `align` | Consistent eyebrow (12 Medium, module/ink color) + h2 + lead; enforces heading order with `as` prop. |
| `Button` | SC (+`asChild` Slot) | `variant: primary \| secondary \| quiet \| module \| ghost`; `size: sm \| md \| lg`; `href` renders Next `Link`; `iconStart/iconEnd`; `loading` | Pill radius; focus-visible ring; loading sets `aria-busy`; press scale via CSS. |
| `IconButton` | SC/CC | `label` (required), `tooltip?`, `size`, `variant`, `pressed?` | Always `aria-label`; tooltip uses DS Tooltip; 44px touch target. |
| `Badge` | SC | `tone: neutral \| brand \| module \| success \| warning \| error \| info`, `size`, `dot?` | Text always present; no color-only meaning. |
| `Chip` | SC/CC | `selected?`, `interactive?`, `module`, `onDismiss?` | Used for filters/context/service chips; selected state includes border + check, not only tint; toggle chips expose `aria-pressed`. |
| `Accordion` | CC wrapper over Radix | `items: {id, question, content}[]`, `type="single" collapsible` | Keyboard built-in; height animation 200ms via CSS grid rows; reduced motion instant; chevron rotates. |
| `Tabs` | CC wrapper over Radix | `tabs: {id, label, icon?}[]`, `value`, `onValueChange` | `?tab=` sync done by service workspace (controlled); roving tabindex; arrow keys; horizontal scroll, no wrap. |
| `SegmentedControl` | CC (Radix RadioGroup) | `options: {value,label,icon?}[]`, `value`, `onChange`, `ariaLabel`, `size` | Shared `layoutId` thumb for selected option; keyboard arrows; selection not color-only (thumb + weight). |
| `Tooltip` | DS wrapper (Radix) | `content`, `side`, `delay=150` | Hover + focus, Escape dismiss, portal; no essential-only content. |
| `Dialog` | DS wrapper (Radix) | `open`, `onOpenChange`, `title`, `description`, `children` | Focus trap, restore focus, scroll lock, scrim; used by reset confirm + mobile menu if not custom drawer. |
| `Popover` | DS wrapper (Radix) | For context selector / mega menu optional | Used by AssistantContextSelector (could be custom listbox; prefer Radix Popover + custom roving list for predictable a11y). |
| `Switch` | CC (Radix Switch) | `checked`, `onCheckedChange`, `label` | Used for source enable in Bejoor; label association; thumb motion 160ms. |
| `Field` | SC | Wraps label, control, helper, error; `id`, `required`, `error` | Generates ids, `aria-describedby`, `aria-invalid`; error icon + text; never placeholder-only. |
| `Input` / `Textarea` / `Select` | SC (styled native or Radix Select) | Sizes, `dir` override for phone/email/SQL, `invalid` | Focus ring; RTL default; phone/email `dir="ltr"` + `inputMode`. |
| `Checkbox` | CC (Radix Checkbox) | label, description, checked, onChange | Used in demo form problem/product chips and consent. |
| `EmptyState` | SC | icon, title, description, action | Used in workspace lists/search/no-service home hint. |
| `Toast` + `ToastProvider` | CC context | `toast({title, description?, tone?})`, auto-dismiss 3200ms, pause on hover/focus | `role="status"` polite live region; max 3 stacked; action optional. |
| `VisuallyHidden` | SC | sr-only helper | For captions/labels. |
| `LatinTerm` | SC | `<bdi lang="en" dir="ltr">` wrapper + mono/medium styling option | All English technical terms in Persian text. |
| `Skeleton` | SC | static blocks; shimmer only when reduced motion not set | Avoid layout shift (match final dimensions). |
| `Breadcrumbs` | SC | items {label, href?} | `aria-label="مسیر صفحه"`, current page `aria-current="page"`. |
| `Kbd` | SC | key hint chip | e.g. `Alt+A`. |

---

## 4. Marketing chrome (`components/layout/`)

| Component | Type | Responsibility / notes |
|---|---|---|
| `FloatingHeader` | CC island | Sticky fixed glass pill; scroll state attribute (`data-scrolled`), skip-link precedes; manages mega menu open state + mobile drawer state. |
| `PrimaryNav` | CC child | Nav links `محصولات (trigger)`, `زیرساخت`, `راهکارها`, `درباره تترا`, CTA. Active route underline (`aria-current`). |
| `ProductsMegaMenu` | CC child | `AnimatePresence` panel: editorial intro, 2×2 module previews (mini SVG visual + name + one-line + micro capabilities), infrastructure highlight, workspace link. Hover intent 120ms; focus/Escape/outside close; `aria-expanded` + `aria-controls`; focus returns to trigger. |
| `MobileNavDrawer` | CC child | Radix Dialog styled as RTL right drawer; accordion products, nav links, CTAs, workspace link; focus trap + scroll lock. |
| `HeaderCta` | SC | Primary CTA «درخواست دمو» → `/demo`; compact on mobile (visible label or icon+label; keep label). |
| `SiteFooter` | SC | Brand block + three link columns + legal line; quiet module-color hairline accent. |
| `PageHero` | SC | Reusable page intro: eyebrow, H1, lead, optional CTAs, optional visual slot; used on products overview/infra/solutions/about/demo. |
| `CtaBand` | SC | End-of-page conversion band with primary/secondary CTAs; quiet editorial treatment (not a gradient card). |

---

## 5. Homepage storytelling (`components/story/`)

| Component | Type | Responsibility / notes |
|---|---|---|
| `StoryExperience` | CC island | Owns the story wrapper, GSAP ScrollTrigger master timeline, responsive/reduced-motion branching (`gsap.matchMedia`), progress store; dynamically imports GSAP + canvas host. Renders copy scenes (server-provided content props) + visual column. |
| `StoryCopyScenes` | SC (dummy children inside CC wrapper) | Renders Scenes 1–8 semantic articles (`<section aria-labelledby>`), each with eyebrow, h2/headline, body, optional text link; data from `content/home.ts`. |
| `SceneCopyBlock` | SC | Presentational; hooks for per-scene ScrollTrigger via `data-scene` attributes. |
| `StoryCanvasHost` | CC client-only (`next/dynamic`, `ssr:false`) | Chooses runtime tier; mounts `IsometricSceneCanvas` (Tier A) or `StorySvgStage` (Tier B/C); crossfades canvas over SVG fallback; handles visibility/offscreen pause. |
| `StorySvgStage` | SC/CC | Server-renderable inline SVG fallback exposing 8 stage illustrations (`sceneIndex` prop) with light DOM/CSS transforms for Tier B; static for Tier C. Shared base composition for all scenes. |
| `scene3d/IsometricSceneCanvas` | CC lazy chunk | R3F `<Canvas orthographic frameloop="demand">`; lights, `Diorama` groups; subscribes to progress store; calls `invalidate()`. |
| `scene3d/Diorama` | CC (inside canvas) | Scene rig: `<CorePlinth>`, `<DeptNodes>`, `<InfraLayers>`, `<AsiyabStation>`, `<BejoorRing>`, `<RaviCluster>`, `<SepidarTerminal>`, `<EcosystemOrbit>`; pure functions of scene weights; shared materials/geometries via module-level constants. |
| `scene3d/scene-rig.ts` | pure TS | Camera table, scene weights computation, damping helpers — unit-testable without WebGL. |
| `scene3d/materials.ts` | pure TS | Palette colors for 3D from token values (mirrors CSS tokens). |
| `StoryProgressRail` | CC child | Desktop-only vertical scene anchors with labels; `aria-current="step"`; Framer `layoutId` dot; scrollIntoView respecting reduced motion. |
| `StoryFinale` | SC | Scene 9 conversion block (outside `StoryExperience`): statement, two CTAs (درخواست دمو / آشنایی با محیط کار تترا), small approach principles strip (optional). |
| `useStoryProgress` | hook | Ref-based scroll progress store (get/set/subscribe) with no React re-render per frame. |

Explicitly not built: separate per-scene illustration components / per-section canvases.

---

## 6. Product page system (`components/products/`)

Shared (server unless noted):

| Component | Notes |
|---|---|
| `ProductHero` | Variant-driven hero: `module` prop; breadcrumbs; eyebrow/module chip; H1; lead; primary CTA «درخواست دمو» + secondary «آشنایی با محیط کار تترا»; visual slot (distinct per product). |
| `ProductProblem` | Editorial problem statement block (quote-style headline + 2 short columns max). |
| `ProductWorkflowSection` | Two-column sticky visual + step list; hosts the product-specific interactive demo. |
| `CapabilityAccordion` | `Accordion` wrapper fed from product content items (capability title + concise description + optional detail list). |
| `InterfacePreview` | Opaque app-frame mock (`InterfaceFrame`) + product-specific mock component; includes «داده نمایشی» badge. |
| `ProductCtaBand` | Module-tinted CTA section → `/demo` + workspace. |
| `RelatedModules` | Small cross-links to sibling products (shows ecosystem connection). |
| `InterfaceFrame` | Presentation-only app window chrome (title row with module chip + demo badge, content slot); no fake window controls. |
| `VisualCallout` | Small labelled annotation/caption used around diagrams. |

Distinct product demos:

| Product | Demo components (CC islands) | Contents |
|---|---|---|
| آسیاب | `AsiyabHeroVisual` (SC static SVG), `AsiyabFlowDemo` | File-type selector chips (PDF، Word، Excel، تصویر، صوت) + SVG/DOM conveyor: input tile → 4 processing stages (استخراج/OCR/رونویسی، پاکسازی، برداریسازی، ذخیره) → output snippet card + searchable highlight; per-type sample data; in-view one-shot choreography; keyboard operable chips. |
| بجور | `BejoorHeroVisual` (SC static SVG), `BejoorWorkflowDemo` | External-source ring + 4-stage path (دریافت، استخراج، پردازش و تولید محتوا، انتشار); stage selection; approval toggle (انتشار خودکار / تأیید کارشناس) morphing path; digest preview card; sample destinations. |
| راوی | `RaviHeroVisual` (SC static SVG), `RaviQueryDemo` | Sample question chips + step trace (فهم سؤال → ساختار داده → SQL → اجرا) + SQL block (`dir="ltr"`, demo) + result panel with chart/table toggle + KPIs + CSV button + scenario card with disclaimer + supported DB badges (SQLite، PostgreSQL، SQL Server). |
| دستیار سپیدار | `SepidarHeroVisual` (SC static SVG), `SepidarRoleDemo` (or `SepidarDemo`) | Role switch (کارشناس فروش / مدیر / مدیر سیستم) + permissions summary + mini goods search + proforma mini-builder + sync status card; note «سپیدار سامانه اصلی ثبت است». |

`src/content/products.ts` holds all copy/capability/steps/sample data for the four pages (typed `ProductContent`).

---

## 7. Infrastructure, solutions, about, demo

| Component | Type | Notes |
|---|---|---|
| `InfraStackDiagram` | CC island | Layered isometric SVG (تجهیزات پردازشی/GPU → مدلهای زبانی → سرویسهای تترا → محصولات); reveal on view once; focusable layers show detail; keyboard operable. |
| `DeploymentPath` | SC | 5-step استقرار timeline (numbered Persian digits, editorial list). |
| `EnvironmentControl` | SC | Narrative block on «محیط مورد توافق / شبکه داخلی» with qualitative trust points; no invented security claims. |
| `ModelCapabilities` | SC | Grid of model tasks from documented story (خواندن متن، خلاصهسازی، پاسخ فارسی، جستوجو در اسناد، کمک به ابزارهای تخصصی). |
| `InfraProductMap` | SC | Diagram/list linking infra layers to four products + infra CTA. |
| `SolutionsExplorer` | CC island | Desktop master-detail (problem list + detail panel) / mobile accordions; keyboard listbox-like roving or buttons; detail shows signs, recommended module chips (links), expected outcome, note «ترکیب پیشنهادی…»; CTA to `/demo?problem=<id>`. |
| `ManifestoBlock` | SC | About page belief/quote layout. |
| `PrincipleGrid` | SC | 4 principles editorial grid (no generic icon cards overload). |
| `EcosystemFiveLayers` | SC | 5-layer summary (with only four named products + infra; no excluded names). |
| `DemoRequestForm` | CC island | React Hook Form + Zod; fields per IA; Persian digits normalization; error summary + inline errors; problem preselection from `?problem=`; products chip group; consent; simulated submit (600ms) with explicit prototype disclosure; success state component; `aria-live`. |
| `FormSuccess` | SC | Confirmation panel + links. |
| `PhoneInput` | CC | Controlled input `dir="ltr"` `inputMode="tel"`, accepts Persian/English digits, +98/09 normalization. |

---

## 8. Charts & data primitives (`components/charts/`)

| Component | Type | Notes |
|---|---|---|
| `BarChart` | SC/CC | Accessible inline SVG: title, unit, bars with rounded tops, value labels, optional single-value grow animation (CSS transform, disabled reduced motion); `role="img"` with summary or hidden + table sibling. |
| `LineChart` | SC/CC | SVG polyline + points + area soft tint optional (module hue only); path draw animation once; labels. |
| `DataTable` | SC | Responsive wrapper (`overflow-x-auto`, `tabIndex=0`, `aria-label`), `<caption>`, `<th scope>`, Persian digits formatted. Props: columns, rows, caption, dense?, numeric cols. |
| `KpiBlock` | SC | Label + value + optional unit/trend note (no fake trend arrows unless data); used sparingly in Ravi results. |
| `ViewToggle` | CC | SegmentedControl chart/table; controls visible panel; keeps table DOM accessible. |
| `CsvDownloadButton` | CC | Generates CSV from demo rows (Latin digits, UTF-8 BOM for Excel Persian), triggers Blob download; no server. |
| `ChartLegend` | SC | Swatch + label. |

No charting library; shared scale/format helpers in `lib/charts.ts` (pure functions).

---

## 9. Workspace: setup, shell, settings (`components/workspace/`)

| Component | Type | Notes |
|---|---|---|
| `WorkspaceProvider` | CC context | State per doc 04 §9; exposes config, activeServices, hydrated, UI state, chat, actions; localStorage sync. |
| `SetupScreen` | CC | First-visit config: header, H1, helper, 4 `ServiceQuestionRow`s, submit → save → play transition → route. Handles existing-config redirect and localStorage failure notice. |
| `ServiceQuestionRow` | CC | Presentational row: IconTile + question + helper + `SegmentedControl` (بله/خیر) as `fieldset`/`radiogroup`; module tint when yes; shows module chip label. |
| `SetupTransition` | CC | Full-viewport overlay; SVG/DOM/Framer assembly timeline ≤1700ms; skip button + Escape; reduced motion bypass; zero-service variant. |
| `WorkspaceSplash` | SC | Neutral mark + skeleton while provider hydrates; avoids flash. |
| `WorkspaceShell` | CC | Grid layout (`--sidebar-w`, `--assistant-w`), renders Sidebar, Topbar/main slot, AssistantDock (desktop/compact); mobile drawer + full-view assistant logic; route-change focus management. |
| `AppSidebar` | CC | Brand link, گفتگو item, service list from activeServices, settings link, CTA «درخواست دمو», collapse toggle; expanded/collapsed; tooltips; no submenus. |
| `SidebarNavItem` | CC | Link/button with icon, label, active pill (`layoutId`), module glyph animation trigger, tooltip when collapsed. |
| `AppTopbar` | CC | Mobile menu button, page title, demo badge, `AssistantTrigger`, back link on full assistant page. |
| `AssistantTrigger` | CC | Icon button with tooltip, `aria-expanded`, stateful animation, shortcut display. |
| `MobileSidebarDrawer` | CC | Radix Dialog as RTL drawer with nav + CTA + settings; focus trap; closes on navigation/Escape. |
| `ServiceGuard` | CC | Checks active service; redirects `/workspace` + toast if inactive; children render only when allowed. |
| `SettingsScreen` | CC | Service toggle list (same `ServiceQuestionRow` compact variant), chat section, reset dialog trigger, prototype note, CTA. |
| `ResetWorkspaceDialog` | CC | Radix Dialog confirm; clears storage/chat; routes `/workspace/setup`. |
| `ConfigHydrator`/guards | CC helpers | `useRequireConfig()`, `useRequireService(id)`; route effects. |

---

## 10. Workspace: assistant (`components/workspace/assistant/`)

| Component | Type | Notes |
|---|---|---|
| `AssistantHome` | CC | Assistant-first home: centered greeting, `AssistantContextChips`, `AssistantComposer`, `AssistantSuggestions`; converts to thread after first message; sticky-bottom composer. |
| `AssistantDock` | CC | Docked aside panel (in-grid, never overlay): header, context selector, thread, suggestions, composer, notice; uses shared thread store. |
| `AssistantFullPage` | CC | `/workspace/assistant` content: header actions (بازگشت، گفتگوی جدید), context chips, thread, composer. |
| `AssistantPanelHeader` | CC | Title + glyph + context selector + expand/close buttons. |
| `AssistantContextSelector` | CC | Popover with listbox of «عمومی تترا» + active services; keyboard navigation; check indicator; settings link. |
| `AssistantContextChips` | CC | Inline chip row (home/full page) / compact variant; selected state `aria-pressed` or radiogroup semantics. |
| `AssistantThread` | CC | Scrollable message list, `aria-live` completion announcements, empty state, auto-scroll; renders `AssistantMessage`s + `ThinkingIndicator`. |
| `AssistantMessage` | CC | Role-specific bubble, context chip, «پاسخ نمایشی» meta, optional `DemoBlock`s (mini steps/list, link chips, mini demo table), follow-up chips. |
| `AssistantComposer` | CC | Auto-grow textarea (1–6 rows), Enter/Shift+Enter behavior, send button, current context micro-label, disclaimer; disabled state when empty; loading disables re-send (or queues single). |
| `AssistantSuggestions` | CC | Chips (≤4) from context + activeServices; click sends prompt; stagger entrance once. |
| `ThinkingIndicator` | CC | 3-dot pulse during 500–800ms mock latency; static text under reduced motion; `aria-hidden` visuals + SR status text. |
| `useAssistantChat` | hook/context slice | Sends to `mockAssistantEngine`, appends messages, handles abort on new conversation/unmount, injects demo latency. |

---

## 11. Workspace: service components (`components/workspace/services/`)

Shared:

| Component | Notes |
|---|---|
| `ServiceHeader` | Module chip + demo badge + H1 + description + ask-assistant link (opens dock with context). |
| `ServiceTabs` | Tabs primitive wired to URL `?tab=` and role guards. |
| `DemoNotice` | Persistent footer micro-notice «این صفحه یک نمایش تعاملی با دادههای نمایشی است…». |
| `DemoDataBadge` | «داده نمایشی» chip (also used in marketing previews). |
| `AskAssistantLink` | Opens dock with given context. |

Service-specific (all CC, local state, data from `content/workspace/*`):

| Service | Components | Key interactions |
|---|---|---|
| آسیاب | `AsiyabWorkspace`, `DocumentLibrary` (incl. `DocumentDetail`), `ProcessingBoard`, `SemanticSearchDemo` | Filter/search docs; select doc; expand excerpt; select queue item; advance one demo processing step; semantic query → sample results/empty state. |
| بجور | `BejoorWorkspace`, `SourcesList`, `PipelineBoard`, `OutputsList` | Expand source; toggle enabled; select stage detail; step one sample item forward; publishing mode toggle; approve pending digest. |
| راوی | `RaviWorkspace`, `AskPanel`, `QuerySteps`, `SqlPreview`, `ResultPanel`, `ScenarioCard`, `DatabasesList` | Sample/custom question matching; step trace; chart/table switch; CSV download; scenario parameter change; expand DB schema details. |
| دستیار سپیدار | `SepidarWorkspace`, `RoleSwitcher`, `GoodsTab`, `CustomersTab`, `ProformaTab`, `ReportsTab`, `SyncAccessTab` | Role switch (tab visibility guard); goods filter; customer select → invoices; add/remove proforma rows; totals; save draft toast; send-for-registration status; report chart/table toggle; demo sync button appended log. |

Chart primitives reused inside Ravi/Reports. All service data lives in `content/workspace/`.

---

## 12. Content & library modules (non-visual)

| Module | Responsibility |
|---|---|
| `content/site.ts` | Site name, tagline, nav items, footer columns, fixed CTA labels. |
| `content/home.ts` | Scenes 1–8 copy (eyebrow, heading, body, link), Scene 9 copy, principle strip, hero CTA labels. |
| `content/products.ts` | Typed `ProductContent` for four products: meta, hero, problem, how-it-works steps, workflow demo data, capabilities (accordion), preview mock data, related modules. |
| `content/infrastructure.ts`, `content/solutions.ts`, `content/about.ts`, `content/demo.ts` | Page copy + structured data (solutions problems, principles, form options). |
| `content/workspace/services.ts` | Service metadata (id, name, question label, helper, description, glyph, color token); canonical order. |
| `content/workspace/asiyab.ts` / `bejoor.ts` / `ravi.ts` / `sepidar.ts` | Typed demo datasets + copy per doc 04 §12 (all fictional, «نمایشی»). |
| `content/workspace/assistant.ts` | Scripted intents/replies + suggestion prompts per context. |
| `lib/assistant/mock-engine.ts` | Deterministic engine interface + keyword matching + abortable latency. |
| `lib/workspace/storage.ts` / `config.ts` | Config/UI storage read/write/validate, defaults (all true). |
| `lib/workspace/types.ts` | ServiceId, WorkspaceConfig, UIState, AssistantMessage, DemoBlock types. |
| `lib/demo-request.ts` | Zod schema, Persian digit normalization, phone validation, simulated submit adapter. |
| `lib/format.ts` | `toPersianDigits`, `formatToman`, `formatRelativeFa` (static labels or Intl), CSV escaping, id generator. |
| `lib/motion.ts` | Duration/easing/spring constants + shared variants (fadeUp, menu, message). |
| `lib/device-tier.ts` | `detectStoryTier()` heuristics for 3D/fallback. |
| `lib/story-progress.ts` | Progress store for story canvas. |
| `lib/charts.ts` | Scale, ticks, path helpers for SVG charts. |
| `lib/hooks/*` | `useReducedMotion` wrapper, `useMediaQuery`, `useScrollState`, `useOnClickOutside` (only where Radix doesn’t cover). |
