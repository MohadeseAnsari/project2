#!/usr/bin/env node
/**
 * Verifies that runtime CSS variables in src/styles/tokens.css
 * match the canonical design tokens in docs/phase-0/design-tokens.json.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const tokens = JSON.parse(readFileSync(resolve(root, "docs/phase-0/design-tokens.json"), "utf8"));
const css = readFileSync(resolve(root, "src/styles/tokens.css"), "utf8");

const cssVars = new Map();
for (const match of css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
  cssVars.set(match[1], match[2].trim());
}

const normalize = (value) =>
  String(value)
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/,\s*/g, ", ")
    .replace(/\(\s*/g, "(")
    .replace(/\s*\)/g, ")")
    .replace(/rgba\(([^)]+)\)/g, (_, inner) => `rgba(${inner.split(",").map((v) => v.trim()).join(", ")})`)
    .replace(/(\d+\.\d*?)0+(?=[,\)])/g, "$1")
    .replace(/\.(?=[,\)])/g, "")
    .trim();

const checks = [];
const add = (cssVar, expected, label) => checks.push({ cssVar, expected: normalize(expected), label });

// --- Colors ---
add("--white", tokens.color.white, "color.white");
add("--canvas-soft", tokens.color.canvas.soft, "color.canvas.soft");
add("--canvas-tint", tokens.color.canvas.tint, "color.canvas.tint");
add("--canvas-wash", tokens.color.canvas.wash, "color.canvas.wash");
for (const [step, value] of Object.entries(tokens.color.ink)) add(`--ink-${step}`, value, `color.ink.${step}`);
for (const [step, value] of Object.entries(tokens.color.brand)) add(`--brand-${step}`, value, `color.brand.${step}`);
for (const [mod, scale] of Object.entries(tokens.color.module)) {
  for (const [step, value] of Object.entries(scale)) add(`--${mod}-${step}`, value, `color.module.${mod}.${step}`);
}
for (const [key, value] of Object.entries(tokens.color.status)) {
  add(`--status-${key}`, value.fg, `color.status.${key}.fg`);
  add(`--status-${key}-bg`, value.bg, `color.status.${key}.bg`);
}
add("--selection-bg", tokens.color.selection.bg, "color.selection.bg");
add("--focus-ring", tokens.color.focus.ring, "color.focus.ring");
add("--focus-shadow", tokens.color.focus.shadow, "color.focus.shadow");
add("--scrim", tokens.color.scrim.base, "color.scrim.base");
add("--scrim-soft", tokens.color.scrim.soft, "color.scrim.soft");
add("--glass-bg", tokens.color.glass.bg, "color.glass.bg");
add("--glass-bg-strong", tokens.color.glass.bgStrong, "color.glass.bgStrong");
add("--glass-border", tokens.color.glass.border, "color.glass.border");
add("--glass-outline", tokens.color.glass.outline, "color.glass.outline");
add("--glass-blur", tokens.color.glass.blur, "color.glass.blur");
add("--glass-saturate", tokens.color.glass.saturate, "color.glass.saturate");

// --- Typography ---
for (const [key, value] of Object.entries(tokens.typography.weights)) add(`--fw-${key}`, value, `typography.weights.${key}`);
for (const [key, spec] of Object.entries(tokens.typography.scale)) {
  add(`--fs-${key}`, spec.size, `typography.scale.${key}.size`);
  add(`--lh-${key}`, spec.lineHeight, `typography.scale.${key}.lineHeight`);
}

// --- Spacing & layout ---
add("--section-y", tokens.spacing.sectionY, "spacing.sectionY");
add("--container-pad", tokens.spacing.containerPadding, "spacing.containerPadding");
add("--story-scene-min", tokens.spacing.storySceneMinHeight, "spacing.storySceneMinHeight");
add("--story-hold", tokens.spacing.storyHold, "spacing.storyHold");
add("--container-max", tokens.layout.container.default, "layout.container.default");
add("--container-narrow", tokens.layout.container.narrow, "layout.container.narrow");
add("--container-wide", tokens.layout.container.wide, "layout.container.wide");
add("--header-height", tokens.layout.header.height, "layout.header.height");
add("--header-height-scrolled", tokens.layout.header.heightScrolled, "layout.header.heightScrolled");
add("--header-offset", tokens.layout.header.offsetTop, "layout.header.offsetTop");
add("--sidebar-expanded", tokens.layout.sidebar.expanded, "layout.sidebar.expanded");
add("--sidebar-collapsed", tokens.layout.sidebar.collapsed, "layout.sidebar.collapsed");
add("--sidebar-mobile", tokens.layout.sidebar.mobileDrawer, "layout.sidebar.mobileDrawer");
add("--assistant-dock-width", tokens.layout.assistantDock.width, "layout.assistantDock.width");
add("--assistant-min-main", tokens.layout.assistantDock.minMainWidth, "layout.assistantDock.minMainWidth");
for (const [key, value] of Object.entries(tokens.layout.zIndex)) add(`--z-${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`, value, `layout.zIndex.${key}`);

// --- Radii & shadows ---
for (const [key, value] of Object.entries(tokens.radius)) add(`--r-${key}`, value, `radius.${key}`);
for (const [key, value] of Object.entries(tokens.shadow)) add(`--sh-${key}`, value, `shadow.${key}`);

// --- Motion ---
for (const [key, value] of Object.entries(tokens.motion.duration)) add(`--dur-${key}`, value, `motion.duration.${key}`);
for (const key of ["standard", "enter", "exit"]) add(`--ease-${key}`, tokens.motion.easing[key], `motion.easing.${key}`);
add("--stagger-item", tokens.motion.stagger.item, "motion.stagger.item");
add("--stagger-scene", tokens.motion.stagger.scene, "motion.stagger.scene");
for (const [key, value] of Object.entries(tokens.motion.distance)) add(`--distance-${key}`, value, `motion.distance.${key}`);

// --- Accessibility ---
add("--touch-min", tokens.a11y.touchTargetMin, "a11y.touchTargetMin");
add("--focus-ring-width", tokens.a11y.focusRingWidth, "a11y.focusRingWidth");
add("--focus-ring-offset", tokens.a11y.focusRingOffset, "a11y.focusRingOffset");

// Compare
const mismatches = [];
for (const { cssVar, expected, label } of checks) {
  if (!cssVars.has(cssVar)) {
    mismatches.push(`MISSING ${cssVar} (${label})`);
    continue;
  }
  const actual = normalize(cssVars.get(cssVar));
  if (actual !== expected) {
    mismatches.push(`MISMATCH ${cssVar} (${label})\n  css:  ${actual}\n  json: ${expected}`);
  }
}

if (mismatches.length) {
  console.error(`✗ Token check failed — ${mismatches.length} issue(s):\n${mismatches.join("\n")}`);
  process.exit(1);
}

console.log(`✓ Token check passed — ${checks.length} CSS variables match docs/phase-0/design-tokens.json`);
