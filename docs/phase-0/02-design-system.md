# 02 — Design System, Color Tokens & Typography

Machine-readable mirror: [`design-tokens.json`](./design-tokens.json)

---

## 1. Creative direction

**Editorial Storytelling × Premium Technology Minimalism × Subtle Glassmorphism × Isometric 3D.**

The system should read like an art-directed technology publication: calm white pages, strong Persian typographic rhythm, generous air, and one precise spatial visual language (the isometric diorama). Glass is reserved for floating chrome (header, assistant dock surfaces, composer) — never blanket card glass. Color is functional: each layer of the ecosystem owns a hue; neutrals carry 90% of the page.

**Do**
- White / near-white canvases (`#FFFFFF`, `#F7F9FC`), deep navy ink, hairline borders.
- One focal visual per viewport; whitespace as structure.
- Module color as accent: icon, hairline, active state, 3D material, 8–12% tint surfaces.
- Subtle depth: layered shadows, 1px light borders, soft glass blur.
- Typography-led hierarchy with real Persian copy.

**Don’t**
- No neon, purple-blue “AI gradient” clichés, rainbow gradients, dark-mode dashboard look.
- No glass on every card; no heavy blur walls; no stacked generic SaaS card grids.
- No floating/bobbing decorative objects, no glitter/particles, no childish 3D.
- No color-only meaning; no decorative elements without a narrative job.

---

## 2. Color system

All values are canonical in `design-tokens.json`. Contrast ratios measured against `#FFFFFF` (and tint where noted).

### 2.1 Neutrals & ink

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--color-white` | `#FFFFFF` | Primary canvas, cards | — |
| `--color-canvas-soft` | `#F7F9FC` | Section alternation, quiet surfaces | — |
| `--color-surface-100` | `#F1F5FA` | Tinted blocks, table header, inputs subtle | — |
| `--color-border-subtle` | `#E2E8F0` | Hairlines, dividers, card borders | — |
| `--color-border-strong` | `#CBD5E1` | Input borders, emphasized dividers | — |
| `--color-ink-900` | `#0E223D` | Headings, primary dark surface | 15.97:1 |
| `--color-ink-700` | `#33475F` | Body copy on white | 9.51:1 |
| `--color-ink-600` | `#5C6E84` | Secondary text, labels, captions | 5.23:1 (4.95 on `#F7F9FC`) |
| `--color-ink-500` | `#7B8BA0` | Disabled/decorative text only (not body) | 3.6:1 — large/decorative only |
| `--color-ink-400` | `#A3B0C0` | Placeholder, disabled icons | non-text |
| `--color-ink-200` | `#E2E8F0` | Skeleton, dividers | non-text |

### 2.2 Brand core (infrastructure, models, primary actions)

| Token | Hex | Role | Contrast |
|---|---|---|---|
| `--brand-950` | `#071528` | Deep 3D core, footer darkest accent | — |
| `--brand-900` | `#0B213F` | Primary button bg, deep panels | 15.3:1 with white |
| `--brand-800` | `#11335E` | Hover deep, infrastructure surfaces | — |
| `--brand-700` | `#17477F` | Brand text/icons on light, links | 9.36:1 |
| `--brand-600` | `#1F5FBF` | Primary accent graphics, focus ring, info | 6.09:1 |
| `--brand-500` | `#2F74D8` | Charts, 3D infra material, hover accent | 4.6:1 with white (graphics) |
| `--brand-400` | `#5B97EB` | Dark-surface accents, illustration highlights | — |
| `--brand-200` | `#BBD4F8` | Soft borders, chart fills | — |
| `--brand-100` | `#E4EEFC` | Infra tint surface | — |
| `--brand-50` | `#F2F7FE` | Section wash, halo | — |

Primary buttons use `brand-900` background with white text (hover `brand-800`); focus ring `brand-600` at 35% + 2px solid outline. Links use `brand-700` with underline offset; hover `brand-900`.

### 2.3 Module colors

Each module has: `50` wash, `100` soft surface, `200` border/fill, `500` graphic/3D, `600` accent, `700` accessible text/icon on light.

| Scale | آسیاب (turquoise) | بجور (teal-green) | راوی (soft violet) | دستیار سپیدار (subtle amber) |
|---|---|---|---|---|
| `50` | `#F0FAFB` | `#F1FAF6` | `#F6F4FD` | `#FEF9F1` |
| `100` | `#DDF4F6` | `#DFF3EC` | `#ECE9FB` | `#FBF0DC` |
| `200` | `#B7E6EB` | `#B5E2D2` | `#D6D0F7` | `#F5DDB4` |
| `500` | `#18A9B5` | `#2C9F84` | `#8173E0` | `#D99A2E` |
| `600` | `#0A909D` | `#1A836A` | `#6657CE` | `#B7791F` |
| `700` | `#087A86` | `#146B55` | `#5142B8` | `#8F5B0D` |

Accessibility rules:
- Small text/icons on white or module-50 tint must use **700**: آسیاب 5.07:1 (4.78 on tint), بجور 6.43:1 (6.05), راوی 7.44:1 (6.83), سپیدار 5.72:1 (5.46).
- **600** is for larger display accents, graphics, icon strokes ≥ 24px, and UI boundaries; بجور 600 passes text contrast (4.67) but keep 700 for small copy for consistency. Never use 500/600 for small text on white (آسیاب 3.83, سپیدار 3.64).
- Module `50`/`100` never used for body text backgrounds behind dark text without checking ink contrast (ink 900 on all tints > 12:1).
- On dark navy surfaces (`brand-900/950`), use module `500`/`200` for graphics and white/`brand-100` for text; do not put module `700` text on dark.

Semantic aliases: `--module-asiyab`, `--module-as-soft`, `--module-asiyab-ink` etc. See tokens JSON.

### 2.4 Status

| Token | Text color | Soft bg | Use |
|---|---|---|---|
| `--status-success` | `#147A57` (5.31:1) | `#E7F5EF` | Done/synced/success |
| `--status-warning` | `#A86512` (4.63:1) | `#FCF4E3` | Attention, pending review |
| `--status-error` | `#B93832` (5.71:1) | `#FBEAE9` | Form errors, destructive |
| `--status-info` | `#1F5FBF` (6.09:1) | `#E8F0FD` | Informational badges |

Status always pairs color with icon/text label.

### 2.5 Selection, focus, overlays

| Token | Value |
|---|---|
| `--color-selection-bg` | `rgba(31, 95, 191, 0.16)` |
| `--color-focus-ring` | `#1F5FBF` |
| `--focus-shadow` | `0 0 0 3px rgba(31, 95, 191, 0.32)` |
| `--color-scrim` | `rgba(7, 21, 40, 0.42)` |
| `--color-scrim-soft` | `rgba(7, 21, 40, 0.18)` |

### 2.6 Glass tokens

| Token | Value | Use |
|---|---|---|
| `--glass-bg` | `rgba(255, 255, 255, 0.72)` | Floating header, assistant panel header, composer |
| `--glass-bg-strong` | `rgba(255, 255, 255, 0.86)` | Mega menu, quick panel over dense content |
| `--glass-border` | `rgba(255, 255, 255, 0.72)` | Inner light edge |
| `--glass-outline` | `rgba(14, 34, 61, 0.08)` | 1px outer hairline |
| `--glass-blur` | `18px` | `backdrop-filter: blur(18px) saturate(1.25)` |
| `--glass-shadow` | `0 12px 32px -12px rgba(14, 34, 61, 0.14), inset 0 1px 0 rgba(255,255,255,0.8)` | Floating chrome |

Rules:
- Glass only on: header, mega menu, mobile drawer header area, assistant dock header/composer, tooltips/popovers, config transition overlay cards.
- Cards, product previews, tables, and workspace service pages use opaque white + hairline border.
- Fallback: `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)))` → solid `#FFFFFF` + `--color-border-subtle`. `prefers-reduced-transparency: reduce` → same solid fallback.

### 2.7 Gradients (whitelist — nothing else)

1. **Canvas top wash:** `linear-gradient(180deg, #F8FBFF 0%, #FFFFFF 60%)` — hero/story background.
2. **Hero halo:** `radial-gradient(60% 55% at 50% 18%, rgba(31, 95, 191, 0.07), rgba(255, 255, 255, 0) 70%)` — behind isometric scene only.
3. **Module surface:** `linear-gradient(160deg, var(--module-50) 0%, #FFFFFF 68%)` — module preview cards / hero visual backing.
4. **Glass sheen:** `linear-gradient(120deg, rgba(255,255,255,0.92), rgba(255,255,255,0.68))` — header/mega menu only.
5. **3D scene backdrop:** radial white → `#F4F8FD` (#F7FAFE) — canvas clear color fallback.

Forbidden: multi-hue brand gradients, gradient text, neon glows, colored drop shadows (except ≤10% module-tinted glow under 3D module anchors).

### 2.8 Elevation & depth

| Token | Value | Use |
|---|---|---|
| `--shadow-xs` | `0 1px 2px rgba(14,34,61,0.06)` | Inputs, chips |
| `--shadow-sm` | `0 2px 8px rgba(14,34,61,0.06)` | Dropdowns, small cards |
| `--shadow-md` | `0 8px 24px -8px rgba(14,34,61,0.12)` | Hover cards, sticky panels |
| `--shadow-lg` | `0 20px 48px -16px rgba(14,34,61,0.16)` | Mega menu, dialogs |
| `--shadow-xl` | `0 32px 80px -24px rgba(14,34,61,0.20)` | Assistant full-page cards, transition stage |
| `--shadow-glass` | `var(--glass-shadow)` | Floating chrome |
| `--shadow-module` | `0 18px 44px -20px rgba(14,34,61,0.18)` | Editorial module rows |

Depth hierarchy: canvas (0) → opaque cards (xs–sm) → raised interactive cards (md) → floating glass chrome (glass/lg). Do not stack shadow on shadow.

---

## 3. Typography system

### 3.1 Font & loading

- **Primary:** IRANSans (weights 300 Light, 400 Regular, 500 Medium, 700 Bold).
- **Fallback:** self-hosted Vazirmatn (400/500/700) → `"Segoe UI"`, `Tahoma`, `Arial`, `sans-serif`. Vazirmatn is loaded locally via font package/asset, never CDN.
- **Strategy:** `next/font/local` for IRANSans files in `public/fonts/iransans/` when present; otherwise `@font-face` with `local("IRANSans")`/`local("IRANSansWeb")` and `src: url(...)` (only registered if files exist in implementation) + fallback-family. Preload only **400** and **700**; 300/500 use `font-display: swap`. `font-feature-settings` left default for Persian shaping; optional `"tnum"` for numeric tables/charts only.
- CSS variable: `--font-sans: "IRANSans", "Vazirmatn", "Segoe UI", Tahoma, Arial, sans-serif`.
- Do not apply negative `letter-spacing` to Persian text. Latin micro-labels may use `letter-spacing: 0.02em`.

```css
/* target wiring (Phase 1/2) */
@font-face { font-family: "IRANSans"; src: url("/fonts/iransans/IRANSans-Light.woff2") format("woff2"); font-weight: 300; font-display: swap; }
@font-face { font-family: "IRANSans"; src: url("/fonts/iransans/IRANSans-Regular.woff2") format("woff2"); font-weight: 400; font-display: swap; }
@font-face { font-family: "IRANSans"; src: url("/fonts/iransans/IRANSans-Medium.woff2") format("woff2"); font-weight: 500; font-display: swap; }
@font-face { font-family: "IRANSans"; src: url("/fonts/iransans/IRANSans-Bold.woff2") format("woff2"); font-weight: 700; font-display: swap; }
```

### 3.2 Roles per brief

| Role | Weight | Usage |
|---|---|---|
| Main headings (display, h1) | **Bold 700** | Hero, page title, final CTA |
| Section headings (h2, h3) | **Medium 500** | Scene headings, section titles, card group titles (very large h2 may use 500 as specified) |
| Body | **Regular 400** | Paragraphs, descriptions, list items |
| Secondary text | **Light 300** | Captions, helper notes, metadata, tertiary lines (min 14px; never long body paragraphs where legibility suffers) |
| Buttons & controls | **Medium 500** | Buttons, tabs, inputs, labels, nav |
| Inline emphasis | 500 or 700 (color ink-900) | `<strong>` uses 500 + ink-900; bold 700 reserved for strong emphasis in lead |
| Data / tables | 400 body, 500 headers | `font-variant-numeric: tabular-nums` |

### 3.3 Scale (fluid, `clamp`)

Defined with base 16px. Values are min → max.

| Token | Size | Line-height | Weight | Letter-spacing | Use |
|---|---|---|---|---|---|
| `display-xl` | `clamp(2.5rem, 1.55rem + 3.9vw, 4.25rem)` (40→68) | 1.22 | 700 | 0 | Homepage hero/final statement (short lines) |
| `display-lg` | `clamp(2.125rem, 1.5rem + 2.6vw, 3.5rem)` (34→56) | 1.24 | 700 | 0 | Product/section hero statements |
| `h1` | `clamp(1.875rem, 1.45rem + 1.8vw, 2.75rem)` (30→44) | 1.3 | 700 | 0 | Page H1 |
| `h2` | `clamp(1.625rem, 1.35rem + 1.1vw, 2.125rem)` (26→34) | 1.38 | 500 | 0 | Section H2 / scene headline |
| `h3` | `clamp(1.25rem, 1.15rem + 0.4vw, 1.5rem)` (20→24) | 1.45 | 500 | 0 | Subsection / card title |
| `h4` | `clamp(1.125rem, 1.05rem + 0.25vw, 1.25rem)` (18→20) | 1.5 | 500 | 0 | Small card/feature title |
| `lead` | `clamp(1.125rem, 1.05rem + 0.35vw, 1.3125rem)` (18→21) | 1.8 | 400 | 0 | Hero/page lead paragraphs (max 48ch) |
| `body-lg` | `1.125rem` (18) | 1.85 | 400 | 0 | Feature statements, story copy |
| `body` | `1rem` (16) | 1.85 | 400 | 0 | Default body |
| `body-sm` | `0.875rem` (14) | 1.75 | 400 | 0 | Dense UI, workspace tables |
| `body-xs` | `0.8125rem` (13) | 1.65 | 300/400 | 0 | Captions, metadata, timestamps |
| `overline` | `0.75rem` (12) | 1.4 | 500 | 0 | Eyebrow labels (with matching module/ink color) |
| `button` | `0.9375rem` (15) | 1 | 500 | 0 | All buttons/controls |
| `quote` | `clamp(1.375rem, 1.15rem + 1vw, 2rem)` (22→32) | 1.65 | 300/500 | 0 | Pull quotes / central questions (Medium 500 for question) |

Rules:
- Max line length: Persian body 52–60 characters (`max-width: 56ch` for leads, 64ch for body, 44ch for headlines).
- Scene headline: `h2` at desktop, may use `display-lg` for the central question Scene 2 (`max-width: 22ch`).
- Avoid all-caps Latin; avoid justified text; do not letter-space Persian.
- Persian digits (`۰۱۲۳۴۵۶۷۸۹`) in visible UI. Latin technical terms inside `<bdi lang="en" dir="ltr">` (component `LatinTerm`); keep spaces around them natural.
- Headings `text-wrap: balance`; paragraphs `text-wrap: pretty` (progressive enhancement).
- Buttons never wrap on desktop; on mobile allow max 2 lines with 1.2 line-height.

### 3.4 Persian typesetting rules
- Half-space (ZWNJ) for compounds: «پیش‌فاکتور»، «جست‌وجو»، «همگام‌سازی»، «به‌موقع»، «زمان‌بندی»، «می‌کند».
- Punctuation: `،` `؛` `؟` `:` `«»`; no English commas in Persian sentences; parentheses for Latin abbreviations.
- Prefer Persian equivalents first: پایگاه داده (not دیتابیس in primary copy), محیط کار، زیرساخت، مدل زبانی، سرویس، ماژول. Product names remain as specified: آسیاب، بجور، راوی، دستیار سپیدار.
- Tone: professional, friendly, natural, confident, human. Short sentences. No marketing superlatives, no “انقلاب دیجیتال”, no “هوش مصنوعی قدرتمند” filler.
- Every section answers a real question; no paragraph over 3 sentences in marketing sections.
- Latin terms list (always `<bdi>`): `SQL`, `RSS`, `OCR`, `PDF`, `Word`, `Excel`, `CSV`, `API`, `Webhook`, `LLM`, `GPU`, `SQLite`, `PostgreSQL`, `SQL Server`, `Embedding`, `Semantic Model`, `Human in the Loop`.
- Demo disclosure wording: badge «داده نمایشی»; assistant messages «پاسخ نمایشی»; form note as specified in IA.
- No claims of absolute security/compliance. Allowed phrasing: «در محیط مورد توافق شما؛ در صورت نیاز، در شبکه داخلی سازمان» and «کنترل محیط پردازش». Forbidden: «۱۰۰٪ امن»، «غیرقابل نفوذ»، «مطابق همه استانداردها»، «تضمینی».

---

## 4. Layout, grid, spacing

- **Container:** max-width `1240px`; padding inline `clamp(20px, 4vw, 40px)`.
- **Grid:** 12 columns, gutter `24px` desktop (`16px` mobile); editorial splits like `5/7` or `4/8`; story copy column `minmax(320px, 460px)`.
- **Breakpoints:** `sm 480`, `md 768`, `lg 1024`, `xl 1200`, `2xl 1440`. Workspace-specific: mobile `<768`, compact `768–1199`, desktop `≥1200`.
- **Vertical rhythm:** section padding `clamp(72px, 10vw, 152px)` desktop; stacked blocks use 4px base scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160`.
- **Header offset:** floating header height 68 + 16 top; content anchors use `scroll-margin-top: 104px`.
- **Radii:** `6 / 10 / 14 / 20 / 28 / 36 / 999px`; aliases: inputs `12px`, buttons pill `999px` (or `12px` for dense workspace controls), cards `24px`, large panels `28px`, media `20px`, header `24px`.
- **Borders:** hairline 1px `--color-border-subtle`; focus 2px `--color-focus-ring` with 2px offset; active module hairline may use module 600 at 35% alpha.
- **Touch targets:** ≥ 44×44px interactive area on touch; ≥ 40px workspace compact controls.
- **Z-index scale:** base 0 / sticky story visual 10 / story progress 20 / floating header 40 / mega menu 50 / drawer & dialog 60 / assistant overlay-free dock (in-flow, no z) / toast 80 / skip link 100.

### Editorial composition patterns (reusable)
1. **Editorial split:** text column (start side) + visual column (end side, 7/12) with 64–96px gap; reverses never unless RTL logic requires.
2. **Story track:** sticky visual (sticky top 0, 100svh, 7/12 end side) + scrolling narrative scenes (5/12 start side), each scene min-height 85svh.
3. **Module row:** full-width row with module hue rail (4px), large index number (Persian digit), title + role, 2–3 capability chips, visual thumbnail, arrow link. Not a boxed card grid.
4. **Quiet band:** full-bleed `canvas-soft` section with centered max 56ch statement, optional isometric line graphic.
5. **Demo bench:** two-pane sandbox: controls column (start) + live preview column (end) inside an opaque white surface with hairline border; top bar includes module chip + «داده نمایشی» badge.

---

## 5. Iconography, logo, illustration & 3D art direction

### Logo
- TETRA wordmark: Persian/Latin lockup — Latin uppercase `TETRA` geometric wordmark (Medium 600 tracking +0.04em, optional) paired with a compact 4-part geometric mark (four facets representing infra + modules or four modules unified). No gradients inside logo; `brand-900` on light, white on dark. Minimum clear space = 0.5× mark height; min size 24px mark.
- Module glyphs (custom SVG, 24/32px grid, 1.75px stroke, rounded joins):
  - آسیاب: layered page/mill aperture with extraction lines.
  - بجور: signal rings / horizon + incoming dot.
  - راوی: speech/tally facet + query bar.
  - دستیار سپیدار: connected ledger/window + spark node.
  - زیرساخت: stacked slabs.
- Utility icons: `lucide-react` tree-shaken, 1.75px stroke, 20/24px; never mix filled and outline styles. Module active icons may use one restrained state animation (see motion doc).

### Illustration & 3D
- **Isometric projection:** orthographic camera (no perspective distortion), 28–32° elevation, light matte clay/glass materials, soft ambient occlusion via geometry/lights (no heavy postprocessing).
- **Palette in 3D:** white/ivory platforms (`#FFFFFF`/`#F2F6FB`), navy structural core (`brand-900/800`), module materials in module `500/600` at matte finish, accent edges in module `200`. Background transparent over canvas wash.
- **Forms:** rounded architectural slabs, thin connective paths (1.5–2px lines in diagram; rounded tubes in 3D), floating labelled tiles with Persian labels; no cartoon characters, no glossy plastic, no exaggerated bevels.
- **Labels in 3D:** prefer HTML/SVG overlay labels positioned from 3D anchors (crisp Persian text, accessible in DOM) rather than texture text; cap simultaneously visible labels (≤ 6 desktop, ≤ 4 mobile).
- **Composition:** diorama centered in the visual column, generous empty space around; central “TETRA core” plinth; department/layer platforms arranged around it. Camera movements limited to subtle dolly/pan/rotate (≤ 8°) per scene; no idle spin.
- **2D diagrams:** same isometric vocabulary drawn as SVG with 1.5–2px strokes, flat tints; used in product/infra pages and as 3D fallback.

### Interface previews (product pages & Workspace)
- Opaque white panels on `canvas-soft`, 1px border, 24px radius, `shadow-md`; a slim app-frame chrome (dots replaced by RTL window controls on right? Avoid OS mimicry — use a minimal title row with module chip + title + «نمایشی» badge).
- Realistic Persian sample content (see doc 04 sample data inventory); no lorem ipsum; no fake real-company names; use fictional generic organizations/customers (e.g. «شرکت نمونه آریا»، «مشتری الف»).

### Data visualization style
- Module-consistent single hue per chart (Ravi charts violet; inventory/status may use neutral + module accents sparingly).
- No 3D pie charts; no gradient fills; thin 1.5–2px lines, 8px rounded bar tops, soft gridlines `--color-border-subtle`, axis labels 12–13px ink-600, tabular digits.
- Max 4 series colors: `ravi-600`, `ravi-500`, `ravi-200`, `brand-600`; accessible patterns/labels; every chart has title, unit, summary sentence, and equivalent data table toggle.
- Motion: bars/lines animate once when in view/data changes (≤ 600ms), disabled under reduced motion.

---

## 6. Component visual states (global)

| State | Treatment |
|---|---|
| Default | Opaque surface / transparent text; hairline border where container |
| Hover | Background tint (`canvas-soft` or module-50), border strengthens; no scale jump > 1.01 |
| Active/Pressed | 1px translate down or tint deepen (no bounce) |
| Focus-visible | 2px solid `--color-focus-ring`, 2px offset, plus soft focus shadow; never removed |
| Selected | Module or brand tint surface + 1.5px accent border + check/indicator (not color alone) |
| Disabled | `ink-400` text, `surface-100` bg, `cursor: not-allowed`, `aria-disabled`, no hover |
| Loading | Skeleton blocks with subtle shimmer only if reduced motion not set; spinner for buttons |
| Error | `status-error` text + icon + border; `aria-invalid` + described-by |
| Success | `status-success` text/icon; short confirmation (no confetti) |

Button variants: **primary** (brand-900 bg, white text, pill, height 44–48, px 22–26), **secondary** (white/glass bg, 1px `border-strong`, ink-900 text), **quiet/tertiary** (text link with arrow, module/brand 700), **module** (rare: white bg + module 700 text + module 200 border; used inside module pages), **destructive** (error, only workspace settings confirmation if ever needed). Sizes: sm 36, md 44, lg 52. Icon-only buttons require `aria-label` and tooltip.

---

## 7. Accessibility standard (WCAG 2.2 AA)

- Contrast: body/large text ≥ 4.5:1 / 3:1; UI boundaries ≥ 3:1; verified palette in §2.
- Semantic landmarks: `header`, `nav`, `main`, `footer`; single `main` per page; `h1`→`h2`→`h3` order; workspace app shell uses `nav` + `main` + complementary assistant `aside` with label.
- Keyboard: all interactive elements reachable/operable; visible focus; logical RTL tab order; Escape closes menus/drawers/dialogs/assistant full overlay; focus trapped in modal drawer/dialog and restored on close; skip link.
- Motion: `prefers-reduced-motion`, `prefers-reduced-transparency`; no autoplay media; motion never sole carrier of meaning.
- Forms: persistent visible labels (not placeholder-only), inline errors linked via `aria-describedby`, error summary with focus on submit, autocomplete attributes, input `dir` correct for phone/email.
- Charts/tables: data table alternative, captions, `scope` headers; charts have text summaries.
- Tooltips: appear on hover **and** focus; dismissible via Escape; not the only label for icon buttons (`aria-label`).
- Live regions: assistant streaming/complete responses and form success announced politely; avoid noisy announcements during scroll scene changes (scene text is in DOM; active scene indicated with `aria-current="step"` on progress rail only).
- Touch: 44px targets; workspace compact 40px minimum with spacing.
- Text zoom 200% without loss of content; no horizontal scroll at 320px.

---

## 8. UX writing quick reference

| Concept | Preferred Persian | Avoid |
|---|---|---|
| Unified environment | محیط کار یکپارچه | پلتفرم جامع اکوسیستمیمون |
| Dashboard-free home | گفت‌وگو | داشبورد شلوغ |
| Modules/services | ماژول / سرویس | اپلیکیشن‌های مجزا |
| Request demo | درخواست دمو | دمو رایگان! |
| Sample data | داده نمایشی | داده واقعی |
| On-prem / agreed environment | محیط مورد توافق شما؛ در صورت نیاز، شبکه داخلی سازمان | استقرار کاملاً ایزوله و امن |
| Model deployment | انتخاب، راه‌اندازی و آزمایش مدل | دیپلوی مدل |
| NL database query | پرسش با زبان طبیعی از پایگاه داده | چیتبات هوشمند دیتابیس |

Headline formula: short claim + concrete object + implied benefit, e.g. «اسناد سازمان را به دانش قابل جست‌وجو تبدیل کنید.» No question headlines except the mandated Scene 2 question and natural FAQs inside accordions. CTA labels fixed: «درخواست دمو»، «آشنایی با محیط کار تترا»، «ساخت محیط کار»، «ارسال درخواست»، «مشاهده آسیاب» و….
