#!/usr/bin/env node
/**
 * Claims & exclusions QA guard for src/ content.
 * - Excluded products must never appear in application code/content.
 * - Absolute security/compliance claims are forbidden.
 * - Required demo disclosures must exist where prototype data is shown.
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const srcDir = resolve(root, "src");

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) out.push(...walk(full));
    else if (/\.(tsx?|css|md|json)$/.test(entry)) out.push(full);
  }
  return out;
}

let files = [];
try {
  files = walk(srcDir);
} catch {
  console.log("src/ not created yet — nothing to check.");
  process.exit(0);
}

const failures = [];

// 1) Excluded products (Arbat, Parto, MemoSim — Latin & Persian)
const excluded = /(\barbat\b|\bparto\b|\bmemosim\b|آربات|پارتو|\bپرتو\b|ممو\s?سیم|مموسیم)/i;
// 2) Forbidden absolute security / guarantee claims
const forbiddenClaims = /(۱۰۰٪\s*امن|100%\s*secure|غیرقابل\s*نفوذ|تضمینی\s*است|بهترین\s+اکوسیستم)/i;

for (const file of files) {
  const text = readFileSync(file, "utf8");
  const rel = file.replace(root + "/", "");
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (excluded.test(line)) failures.push(`${rel}:${i + 1} — excluded product name: ${line.trim().slice(0, 120)}`);
    if (forbiddenClaims.test(line)) failures.push(`${rel}:${i + 1} — forbidden absolute claim: ${line.trim().slice(0, 120)}`);
  });
}

// 3) Demo disclosure presence once workspace/service content exists
const hasWorkspaceContent = files.some((f) => f.includes("/content/workspace/"));
if (hasWorkspaceContent) {
  const allText = files.filter((f) => f.includes("/content/")).map((f) => readFileSync(f, "utf8")).join("\n");
  for (const phrase of ["داده نمایشی", "پاسخ نمایشی"]) {
    if (!allText.includes(phrase)) failures.push(`content/ is missing required demo disclosure phrase: «${phrase}»`);
  }
}

if (failures.length) {
  console.error(`✗ Claims check failed — ${failures.length} issue(s):\n${failures.join("\n")}`);
  process.exit(1);
}
console.log(`✓ Claims check passed — scanned ${files.length} source file(s); no excluded products or forbidden claims.`);
