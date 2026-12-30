# 07 — Project File Structure

Status: proposed structure for Phases 1+. Repository root: `/root/projects/project2`.
Existing files (`tetra_story.docx`, `.gitattributes`, `docs/phase-0/*`) stay in place.

---

## 1. Tree

```text
project2/
├─ docs/
│  └─ phase-0/                          # Design & architecture source of truth (this folder)
│     ├─ README.md
│     ├─ 01-information-architecture.md
│     ├─ 02-design-system.md
│     ├─ 03-motion-design.md
│     ├─ 04-workspace-architecture.md
│     ├─ 05-component-inventory.md
│     ├─ 06-technical-architecture.md
│     ├─ 07-project-structure.md
│     ├─ 08-assumptions-and-open-questions.md
│     └─ design-tokens.json
├─ public/
│  ├─ fonts/
│  │  └─ iransans/                      # Drop-in folder: Light/Regular/Medium/Bold woff2 + README.md
│  ├─ images/
│  │  └─ og/                            # Static OG images (generated SVG/PNG) when produced
│  ├─ favicon.svg
│  └─ icon.svg
├─ scripts/
│  ├─ check-tokens.mjs                  # design-tokens.json ↔ src/styles/tokens.css consistency
│  └─ check-claims.mjs                  # optional QA grep: excluded names, demo labels present in required files
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                     # <html lang="fa" dir="rtl">, fonts, metadata, AppProviders
│  │  ├─ error.tsx                      # Persian route error boundary
│  │  ├─ not-found.tsx                  # Persian 404
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ (marketing)/
│  │  │  ├─ layout.tsx                  # SkipLink + FloatingHeader + main + SiteFooter
│  │  │  ├─ template.tsx                # Enter-only page transition (client)
│  │  │  ├─ page.tsx                    # Homepage (9 scenes)
│  │  │  ├─ products/
│  │  │  │  ├─ page.tsx                 # Products overview
│  │  │  │  ├─ asiyab/page.tsx
│  │  │  │  ├─ bejoor/page.tsx
│  │  │  │  ├─ ravi/page.tsx
│  │  │  │  └─ sepidar-assistant/page.tsx
│  │  │  ├─ infrastructure/page.tsx
│  │  │  ├─ solutions/page.tsx
│  │  │  ├─ about/page.tsx
│  │  │  └─ demo/page.tsx
│  │  └─ workspace/
│  │     ├─ layout.tsx                  # WorkspaceProvider only (no visual shell)
│  │     ├─ setup/page.tsx              # First-visit configuration (standalone screen)
│  │     └─ (shell)/
│  │        ├─ layout.tsx               # WorkspaceShell + config guard
│  │        ├─ page.tsx                 # Assistant-first home (گفتگو)
│  │        ├─ assistant/page.tsx       # Full conversation page
│  │        ├─ asiyab/page.tsx
│  │        ├─ bejoor/page.tsx
│  │        ├─ ravi/page.tsx
│  │        ├─ sepidar/page.tsx
│  │        └─ settings/page.tsx
│  ├─ components/
│  │  ├─ providers/
│  │  │  └─ AppProviders.tsx            # MotionConfig + ToastProvider + TooltipProvider
│  │  ├─ brand/
│  │  │  ├─ Logo.tsx
│  │  │  ├─ ModuleGlyph.tsx
│  │  │  ├─ InfraGlyph.tsx
│  │  │  ├─ AssistantGlyph.tsx
│  │  │  ├─ IconTile.tsx
│  │  │  └─ moduleMeta.ts               # id → name, colors, route, question mapping
│  │  ├─ ui/                            # Design-system primitives (doc 05 §3)
│  │  │  ├─ Button.tsx, IconButton.tsx, Badge.tsx, Chip.tsx
│  │  │  ├─ Container.tsx, Section.tsx, SectionHeading.tsx
│  │  │  ├─ Accordion.tsx, Tabs.tsx, SegmentedControl.tsx, Switch.tsx
│  │  │  ├─ Tooltip.tsx, Dialog.tsx, Popover.tsx
│  │  │  ├─ Field.tsx, Input.tsx, Textarea.tsx, Select.tsx, Checkbox.tsx
│  │  │  ├─ Toast.tsx, EmptyState.tsx, Skeleton.tsx, VisuallyHidden.tsx
│  │  │  ├─ Reveal.tsx, LatinTerm.tsx, Kbd.tsx, Breadcrumbs.tsx
│  │  │  └─ index.ts                    # Barrel export for DS primitives only
│  │  ├─ layout/
│  │  │  ├─ SkipLink.tsx
│  │  │  ├─ FloatingHeader.tsx
│  │  │  ├─ PrimaryNav.tsx
│  │  │  ├─ ProductsMegaMenu.tsx
│  │  │  ├─ MobileNavDrawer.tsx
│  │  │  ├─ SiteFooter.tsx
│  │  │  └─ CtaBand.tsx
│  │  ├─ marketing/
│  │  │  ├─ PageHero.tsx
│  │  │  ├─ ModuleRow.tsx
│  │  │  ├─ PrincipleList.tsx
│  │  │  └─ RelatedModules.tsx
│  │  ├─ story/
│  │  │  ├─ StoryExperience.tsx         # Client: GSAP ScrollTrigger + progress store orchestration
│  │  │  ├─ StoryCopyScenes.tsx
│  │  │  ├─ SceneCopyBlock.tsx
│  │  │  ├─ StoryCanvasHost.tsx         # Client dynamic: tier switch + lazy canvas
│  │  │  ├─ StorySvgStage.tsx           # Inline SVG fallback (8 stages)
│  │  │  ├─ StoryProgressRail.tsx
│  │  │  ├─ StoryFinale.tsx
│  │  │  ├─ useStoryProgress.ts
│  │  │  └─ scene3d/
│  │  │     ├─ IsometricSceneCanvas.tsx # Lazy R3F canvas
│  │  │     ├─ Diorama.tsx
│  │  │     ├─ scene-rig.ts             # Pure camera/scene weight math
│  │  │     └─ materials.ts             # Token-mirrored colors/materials
│  │  ├─ products/
│  │  │  ├─ shared/ (ProductHero, ProductProblem, ProductWorkflowSection, CapabilityAccordion,
│  │  │  │          InterfacePreview, InterfaceFrame, ProductCtaBand, VisualCallout)
│  │  │  ├─ asiyab/ (AsiyabHeroVisual, AsiyabFlowDemo)
│  │  │  ├─ bejoor/ (BejoorHeroVisual, BejoorWorkflowDemo)
│  │  │  ├─ ravi/ (RaviHeroVisual, RaviQueryDemo)
│  │  │  └─ sepidar/ (SepidarHeroVisual, SepidarRoleDemo)
│  │  ├─ infrastructure/
│  │  │  ├─ InfraStackDiagram.tsx
│  │  │  ├─ DeploymentPath.tsx
│  │  │  ├─ EnvironmentControl.tsx
│  │  │  ├─ ModelCapabilities.tsx
│  │  │  └─ InfraProductMap.tsx
│  │  ├─ solutions/
│  │  │  ├─ SolutionsExplorer.tsx
│  │  │  └─ SolutionDetail.tsx
│  │  ├─ about/
│  │  │  ├─ ManifestoBlock.tsx
│  │  │  ├─ EcosystemFiveLayers.tsx
│  │  │  └─ PrinciplesGrid.tsx
│  │  ├─ demo/
│  │  │  ├─ DemoRequestForm.tsx
│  │  │  ├─ PhoneInput.tsx
│  │  │  └─ FormSuccess.tsx
│  │  ├─ charts/
│  │  │  ├─ BarChart.tsx, LineChart.tsx, ChartLegend.tsx
│  │  │  ├─ KpiBlock.tsx, DataTable.tsx
│  │  │  └─ ViewToggle.tsx, CsvDownloadButton.tsx
│  │  └─ workspace/
│  │     ├─ WorkspaceProvider.tsx
│  │     ├─ setup/
│  │     │  ├─ SetupScreen.tsx
│  │     │  ├─ ServiceQuestionRow.tsx
│  │     │  └─ SetupTransition.tsx
│  │     ├─ shell/
│  │     │  ├─ WorkspaceShell.tsx
│  │     │  ├─ AppSidebar.tsx
│  │     │  ├─ SidebarNavItem.tsx
│  │     │  ├─ AppTopbar.tsx
│  │     │  ├─ AssistantTrigger.tsx
│  │     │  ├─ MobileSidebarDrawer.tsx
│  │     │  ├─ WorkspaceSplash.tsx
│  │     │  ├─ ServiceGuard.tsx
│  │     │  └─ useWorkspaceGuards.ts
│  │     ├─ assistant/
│  │     │  ├─ AssistantHome.tsx
│  │     │  ├─ AssistantDock.tsx
│  │     │  ├─ AssistantFullPage.tsx
│  │     │  ├─ AssistantPanelHeader.tsx
│  │     │  ├─ AssistantContextSelector.tsx
│  │     │  ├─ AssistantContextChips.tsx
│  │     │  ├─ AssistantThread.tsx
│  │     │  ├─ AssistantMessage.tsx
│  │     │  ├─ AssistantComposer.tsx
│  │     │  ├─ AssistantSuggestions.tsx
│  │     │  └─ ThinkingIndicator.tsx
│  │     ├─ settings/
│  │     │  ├─ SettingsScreen.tsx
│  │     │  ├─ ResetWorkspaceDialog.tsx
│  │     │  └─ AboutPrototype.tsx
│  │     └─ services/
│  │        ├─ shared/ (ServiceHeader, ServiceTabs, DemoDataBadge, DemoNotice, AskAssistantLink)
│  │        ├─ asiyab/ (AsiyabWorkspace, DocumentLibrary, DocumentDetail, ProcessingBoard, SemanticSearchDemo)
│  │        ├─ bejoor/ (BejoorWorkspace, SourcesList, PipelineBoard, OutputsList)
│  │        ├─ ravi/ (RaviWorkspace, AskPanel, QuerySteps, SqlPreview, ResultPanel, ScenarioCard, DatabasesList)
│  │        └─ sepidar/ (SepidarWorkspace, RoleSwitcher, GoodsTab, CustomersTab, ProformaTab, ReportsTab, SyncAccessTab)
│  ├─ content/
│  │  ├─ site.ts                        # Brand, nav, footer, fixed CTA labels
│  │  ├─ home.ts                        # 9-scene copy + principle strip
│  │  ├─ products.ts                    # Typed ProductContent for four products
│  │  ├─ infrastructure.ts
│  │  ├─ solutions.ts
│  │  ├─ about.ts
│  │  ├─ demo.ts                        # Form options (problems, products, team sizes)
│  │  └─ workspace/
│  │     ├─ services.ts                 # Service metadata, question mapping, order
│  │     ├─ setup.ts                    # Setup page copy
│  │     ├─ asiyab.ts                   # Demo docs, excerpts, semantic queries, pipeline seeds
│  │     ├─ bejoor.ts                   # Sources, stage data, digest items, destinations
│  │     ├─ ravi.ts                     # DB cards, sample questions, SQL, rows, KPIs, scenarios
│  │     ├─ sepidar.ts                  # Goods, customers, invoices, users, sync log
│  │     └─ assistant.ts                # Intents, replies, suggestions by context
│  ├─ lib/
│  │  ├─ utils/
│  │  │  ├─ cn.ts                       # clsx + tailwind-merge
│  │  │  └─ id.ts
│  │  ├─ format.ts                      # Persian digits, currency, CSV, safe download filename
│  │  ├─ charts.ts                      # SVG scale/ticks/path helpers (pure)
│  │  ├─ motion.ts                      # Durations, easings, springs, Framer variants
│  │  ├─ device-tier.ts                 # detectStoryTier()
│  │  ├─ story-progress.ts              # Progress store (ref + subscribers)
│  │  ├─ demo-request.ts                # Zod schema, normalization, simulated submit adapter
│  │  ├─ workspace/
│  │  │  ├─ types.ts                    # ServiceId, WorkspaceConfig, UIState, AssistantMessage, DemoBlock
│  │  │  ├─ config.ts                   # defaults (all true), validation, canonical order
│  │  │  └─ storage.ts                  # Versioned localStorage read/write, safe guards
│  │  ├─ assistant/
│  │  │  ├─ types.ts                    # AssistantEngine, AssistantRequest/Reply
│  │  │  └─ mock-engine.ts              # Deterministic keyword router + abortable latency
│  │  └─ hooks/
│  │     ├─ use-reduced-motion.ts       # Wrapper over Framer + matchMedia
│  │     ├─ use-media-query.ts
│  │     └─ use-scroll-state.ts         # Header scrolled attribute (passive listener)
│  ├─ styles/
│  │  ├─ tokens.css                     # CSS custom properties mirroring design-tokens.json
│  │  ├─ fonts.css                      # @font-face IRANSans (guarded) + Vazirmatn import
│  │  └─ globals.css                     # Tailwind import, @theme inline, base + utilities
│  └─ types/
│     └─ env.d.ts
├─ .gitignore
├─ .gitattributes
├─ eslint.config.mjs
├─ next.config.ts
├─ package.json
├─ postcss.config.mjs
├─ tsconfig.json
├─ README.md                            # Project overview, run scripts, demo disclosures, docs link
└─ tetra_story.docx                     # Existing source narrative (unchanged)
```

---

## 2. Naming & organization rules

- **Routes** = Latin kebab-case folders (`sepidar-assistant`). Visible labels Persian. Workspace service routes use short ids (`asiyab`, `bejoor`, `ravi`, `sepidar`) matching `ServiceId`.
- **Components**: PascalCase files, one primary export per file (small subcomponents may share a file only if purely presentational and < 60 lines). DS primitives barrel-exported from `components/ui/index.ts`; no other barrels.
- **Client boundaries**: `"use client"` only at the top of interactive islands/providers (list in doc 05). Content files and page files stay server unless they directly use hooks/browser APIs.
- **Content vs view**: all Persian copy and demo data live in `src/content/**` typed modules; components don't hardcode long strings (short UI labels/aria-labels may be local or in `content/site.ts`). Content modules must not import React/components.
- **Styling**: Tailwind utilities + token-backed arbitrary values only when a token has no utility; no inline `style` except computed CSS variables (e.g., chart bar height percentage, `--sidebar-w`, `--assistant-w`, progress transforms). CSS files only for tokens/base/global utilities/fonts.
- **Imports**: enforce alias `@/*` → `src/*`; import direction:
  - `app` → `components`, `content`, `lib`
  - `components/workspace/*` → `components/ui`, `components/brand`, `components/charts`, `components/workspace/*`, `lib`, `content/workspace`
  - `components/marketing|story|products|...` → `components/ui`, `components/brand`, `components/charts` (only where needed), `lib`, `content`
  - **`components/workspace/*` must never import `components/story/*`, `components/layout/*` (marketing), `gsap`, or `three`**; marketing components must never import `WorkspaceProvider` (except shared DS).
- **Naming**: hooks `use-*` files / `useX` exports; pure lib functions camelCase; types PascalCase; constants SCREAMING_SNAKE only for true constants; CSS vars `--category-name-step`.
- **Assets**: fonts under `public/fonts/iransans/`; only static files that must be publicly served live in `public/`; SVG components live in code (not duplicated as files) unless used in OG/email.
- **No dead code / placeholders**: every file in the tree exists with real behavior by the end of its phase; no TODO stubs, no commented-out blocks, no unused exports. Delete throwaway QA scripts after use.

---

## 3. Route ↔ content ↔ component map

| Route | Page file | Content | Main components |
|---|---|---|---|
| `/` | `(marketing)/page.tsx` | `home.ts` | `StoryExperience`, `StoryCopyScenes`, `StoryFinale`, `Reveal` |
| `/products` | `(marketing)/products/page.tsx` | `products.ts` | `PageHero`, `ModuleRow`, `CtaBand` |
| `/products/asiyab` | `.../asiyab/page.tsx` | `products.ts` | `ProductHero`, `ProductProblem`, `AsiyabFlowDemo`, `CapabilityAccordion`, `InterfacePreview`, `ProductCtaBand` |
| `/products/bejoor` | `.../bejoor/page.tsx` | `products.ts` | same shared + `BejoorWorkflowDemo` |
| `/products/ravi` | `.../ravi/page.tsx` | `products.ts` | same shared + `RaviQueryDemo` + `BarChart`/`DataTable` |
| `/products/sepidar-assistant` | `.../sepidar-assistant/page.tsx` | `products.ts` | same shared + `SepidarRoleDemo` |
| `/infrastructure` | `(marketing)/infrastructure/page.tsx` | `infrastructure.ts` | `InfraStackDiagram`, `DeploymentPath`, `EnvironmentControl`, `ModelCapabilities`, `InfraProductMap` |
| `/solutions` | `(marketing)/solutions/page.tsx` | `solutions.ts` | `SolutionsExplorer`, `CtaBand` |
| `/about` | `(marketing)/about/page.tsx` | `about.ts` | `ManifestoBlock`, `EcosystemFiveLayers`, `PrinciplesGrid`, `CtaBand` |
| `/demo` | `(marketing)/demo/page.tsx` | `demo.ts` | `DemoRequestForm`, `FormSuccess` |
| `/workspace/setup` | `workspace/setup/page.tsx` | `workspace/setup.ts` | `SetupScreen`, `ServiceQuestionRow`, `SetupTransition` |
| `/workspace` | `workspace/(shell)/page.tsx` | `workspace/assistant.ts` | `AssistantHome`, `AssistantComposer`, `AssistantSuggestions`, `AssistantContextChips` |
| `/workspace/assistant` | `workspace/(shell)/assistant/page.tsx` | `workspace/assistant.ts` | `AssistantFullPage`, `AssistantThread`, `AssistantComposer` |
| `/workspace/asiyab` | `.../asiyab/page.tsx` | `workspace/asiyab.ts` | `AsiyabWorkspace` (+ tabs) |
| `/workspace/bejoor` | `.../bejoor/page.tsx` | `workspace/bejoor.ts` | `BejoorWorkspace` (+ tabs) |
| `/workspace/ravi` | `.../ravi/page.tsx` | `workspace/ravi.ts` | `RaviWorkspace` (+ tabs) |
| `/workspace/sepidar` | `.../sepidar/page.tsx` | `workspace/sepidar.ts` | `SepidarWorkspace` (+ tabs) |
| `/workspace/settings` | `.../settings/page.tsx` | `workspace/services.ts`, `setup.ts` | `SettingsScreen`, `ResetWorkspaceDialog` |

---

## 4. Dependencies & scripts (package.json targets)

**dependencies**
`next`, `react`, `react-dom`, `tailwindcss` (v4 with `@tailwindcss/postcss` in devDeps), `gsap`, `motion` (Framer Motion), `three`, `@react-three/fiber`, `@radix-ui/react-accordion`, `@radix-ui/react-tabs`, `@radix-ui/react-tooltip`, `@radix-ui/react-dialog`, `@radix-ui/react-popover`, `@radix-ui/react-radio-group`, `@radix-ui/react-switch`, `@radix-ui/react-checkbox`, `@radix-ui/react-slot`, `lucide-react`, `react-hook-form`, `zod`, `@hookform/resolvers`, `clsx`, `tailwind-merge`, `@fontsource-variable/vazirmatn`; `three` types via `@types/three` (dev).

**devDependencies**
`typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `@types/three`, `eslint`, `eslint-config-next`, `tailwindcss`, `@tailwindcss/postcss`, optional `@axe-core/playwright`/`playwright` only if browser QA available (not bundled).

**scripts**
```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "eslint .",
  "typecheck": "tsc --noEmit",
  "check:tokens": "node scripts/check-tokens.mjs",
  "check:claims": "node scripts/check-claims.mjs",
  "verify": "npm run check:tokens && npm run check:claims && npm run typecheck && npm run lint && npm run build"
}
```
(Adjust lint command to the installed ESLint/Next version in Phase 1; keep a single `verify` entry point.)

---

## 5. Suggested build sequence after Phase 0

| Phase | Scope | Exit criterion |
|---|---|---|
| **1 — Design System & Foundation** | Scaffold Next.js/RTL/Tailwind, tokens CSS + check script, fonts/fallback, DS primitives, brand SVGs, marketing layout (header/mega menu/footer), providers, 404/error, marketing route placeholders only if needed inside same phase? | `verify` green; header/menu/footer keyboard + responsive; design system visually inspectable (home or route surfacing primitives) |
| **2 — Homepage Story & Core Pages** | 9-scene homepage (GSAP + SVG fallback stages + Tier-A R3F diorama), products overview, infrastructure, solutions, about | Homepage story at 1440/390 + reduced motion verified; all routes populated except demo form/product deep demos if split |
| **3 — Product Pages & Demo Request** | Four distinct product narratives + interactive demos, demo form + success + query preselection | Each product page has unique visual/interaction; form edge cases pass |
| **4 — Unified Workspace** | Setup + transition, shell/sidebar, assistant home + dock + full page + mock engine, four service workspaces, settings | All workspace flows in doc 04 verified incl. none/all services, resize rule, mobile, reduced motion |
| **5 — QA, Performance & Polish** | Edge cases, a11y sweep, perf budgets, copy/claims audit, build verification, README | Final verification results reported; no placeholders |

Phases may be combined in execution only when the user explicitly asks; each phase ends with verification of what it changed.
