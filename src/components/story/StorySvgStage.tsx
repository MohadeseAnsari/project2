import type { Ref } from "react";
import { clamp, smoothstep } from "@/lib/format";
import { cn } from "@/lib/utils/cn";

/* ==========================================================================
   Story SVG stage — one evolving isometric diorama (8 scene states).
   Used for:
     • SSR + mobile inline stage per scene (static snapshot)
     • Desktop Tier B (animated via applyStorySvgState on scroll progress)
     • Desktop Tier C (reduced motion static snapshots)
     • Fallback while the Tier A R3F canvas chunk loads
   All colors mirror docs/phase-0/design-tokens.json (SVG presentation attrs
   need literal values; token check keeps the palette in sync visually).
   ========================================================================== */

const C = {
  ink900: "#0E223D",
  ink700: "#33475F",
  ink600: "#5C6E84",
  ink500: "#7B8BA0",
  ink400: "#A3B0C0",
  ink300: "#CBD5E1",
  ink200: "#E2E8F0",
  ink100: "#F1F5FA",
  white: "#FFFFFF",
  canvasWash: "#F8FBFF",
  brand950: "#071528",
  brand900: "#0B213F",
  brand800: "#11335E",
  brand700: "#17477F",
  brand600: "#1F5FBF",
  brand500: "#2F74D8",
  brand400: "#5B97EB",
  brand200: "#BBD4F8",
  brand100: "#E4EEFC",
  brand50: "#F2F7FE",
  asiyab700: "#087A86",
  asiyab600: "#0A909D",
  asiyab500: "#18A9B5",
  asiyab200: "#B7E6EB",
  asiyab100: "#DDF4F6",
  asiyab50: "#F0FAFB",
  bejoor700: "#146B55",
  bejoor600: "#1A836A",
  bejoor500: "#2C9F84",
  bejoor200: "#B5E2D2",
  bejoor100: "#DFF3EC",
  bejoor50: "#F1FAF6",
  ravi700: "#5142B8",
  ravi600: "#6657CE",
  ravi500: "#8173E0",
  ravi200: "#D6D0F7",
  ravi100: "#ECE9FB",
  ravi50: "#F6F4FD",
  sepidar700: "#8F5B0D",
  sepidar600: "#B7791F",
  sepidar500: "#D99A2E",
  sepidar200: "#F5DDB4",
  sepidar100: "#FBF0DC",
  sepidar50: "#FEF9F1",
} as const;

export const STORY_VIEWBOX = { x: 60, y: 10, width: 740, height: 620 } as const;

interface DeptDef {
  id: string;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  labelY?: number;
  external?: boolean;
}

const DEPTS: readonly DeptDef[] = [
  { id: "management", label: "مدیریت", x: 285, y: 190, vx: -0.68, vy: -0.73 },
  { id: "finance", label: "مالی", x: 575, y: 190, vx: 0.67, vy: -0.73 },
  { id: "sales", label: "فروش", x: 170, y: 330, vx: -0.98, vy: -0.06 },
  { id: "docs", label: "اسناد", x: 690, y: 330, vx: 0.98, vy: -0.06 },
  { id: "db", label: "پایگاه داده", x: 255, y: 475, vx: -0.75, vy: 0.66 },
  { id: "systems", label: "سامانه‌های داخلی", x: 605, y: 475, vx: 0.75, vy: 0.66 },
  { id: "external", label: "منابع بیرونی", x: 430, y: 100, vx: 0, vy: -1, labelY: 40, external: true },
];

const CORE = { x: 430, y: 345 } as const;

/** Static snapshot progress for scene index 0..7 (scene almost fully resolved). */
export function sceneSnapshotProgress(sceneIndex: number): number {
  return (sceneIndex + 0.92) / 8;
}

/* ----------------------------- scene math ------------------------------- */

export interface StoryVisualState {
  spread: number;
  infra: number;
  slabs: readonly [number, number, number];
  asiyab: number;
  bejoor: number;
  ravi: number;
  sepidar: number;
  eco: number;
  /** raw local scene progresses (0..1) */
  l4: number;
  l5: number;
  l6: number;
  l7: number;
  l8: number;
  barHeights: readonly [number, number, number];
  asiyabArm: number;
  asiyabTravel: number;
  bejoorDraw: number;
  bejoorGates: readonly [number, number, number, number];
  raviLink: number;
  raviPanel: number;
  raviQuestion: number;
  sepidarBridge: number;
  sepidarTerminal: number;
  beat: readonly [number, number, number, number];
}

export function deriveStoryVisualState(progress: number): StoryVisualState {
  const c = clamp(progress) * 8;
  const local = (index: number) => clamp(c - index);
  const e = (v: number) => smoothstep(0, 1, v);

  const l1 = local(1);
  const l2 = local(2);
  const l4 = local(3); // asiyab scene local (scene index 3 = 4th scene)
  const l5 = local(4);
  const l6 = local(5);
  const l7 = local(6);
  const l8 = local(7);

  const spread = e(l1) * (1 - e(l2));
  const infra = e(l2);
  const slab = (i: number) => e(clamp(infra * 1.6 - i * 0.22));
  const asiyab = e(clamp(l4 * 1.5));
  const bejoor = e(clamp(l5 * 1.5));
  const ravi = e(clamp(l6 * 1.5));
  const sepidar = e(clamp(l7 * 1.5));
  const eco = e(l8);

  const barRatio = smoothstep(0.42, 0.82, l6);
  const barHeights: [number, number, number] = [26 * barRatio, 40 * barRatio, 31 * barRatio];
  const beat = [0, 1, 2, 3].map((i) => {
    const center = 0.5 + i * 0.075;
    return clamp(1 - Math.abs(l8 - center) / 0.085);
  }) as unknown as readonly [number, number, number, number];

  return {
    spread,
    infra,
    slabs: [slab(0), slab(1), slab(2)] as const,
    asiyab,
    bejoor,
    ravi,
    sepidar,
    eco,
    l4,
    l5,
    l6,
    l7,
    l8,
    barHeights,
    asiyabArm: e(clamp(l4 / 0.34)),
    asiyabTravel: clamp((l4 - 0.28) / 0.42),
    bejoorDraw: e(clamp(l5 / 0.42)),
    bejoorGates: [0.1, 0.24, 0.38, 0.52].map((t) => e(clamp((l5 - t) / 0.18))) as unknown as readonly [
      number,
      number,
      number,
      number,
    ],
    raviLink: e(clamp(l6 / 0.32)),
    raviPanel: e(clamp((l6 - 0.3) / 0.3)),
    raviQuestion: e(clamp((l6 - 0.08) / 0.22)) * (1 - e(clamp((l6 - 0.62) / 0.2))),
    sepidarBridge: e(clamp(l7 / 0.4)),
    sepidarTerminal: e(clamp((l7 - 0.34) / 0.3)),
    beat,
  };
}

function bezier(
  t: number,
  p0: readonly [number, number],
  p1: readonly [number, number],
  p2: readonly [number, number],
  p3: readonly [number, number],
): [number, number] {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
}

// Bejoor flow path: external node → 4 processing gates → core top
const BEJOOR_P0 = [430, 122] as const;
const BEJOOR_P1 = [516, 138] as const;
const BEJOOR_P2 = [528, 190] as const;
const BEJOOR_P3 = [430, 300] as const;

export function bejoorPoint(t: number): [number, number] {
  return bezier(clamp(t), BEJOOR_P0, BEJOOR_P1, BEJOOR_P2, BEJOOR_P3);
}

// Sepidar bridge: core → Sepidar terminal
const SEPIDAR_P0 = [470, 362] as const;
const SEPIDAR_P1 = [548, 430] as const;
const SEPIDAR_P2 = [610, 500] as const;
const SEPIDAR_P3 = [684, 528] as const;

export function sepidarPoint(t: number): [number, number] {
  return bezier(clamp(t), SEPIDAR_P0, SEPIDAR_P1, SEPIDAR_P2, SEPIDAR_P3);
}

// Asiyab tile travel: documents platform → extraction gate → structured output
const ASIYAB_TILE_PATH: readonly (readonly [number, number])[] = [
  [664, 344],
  [622, 362],
  [572, 372],
];

export function asiyabTilePoint(t: number): [number, number] {
  const k = clamp(t) * (ASIYAB_TILE_PATH.length - 1);
  const i = Math.min(ASIYAB_TILE_PATH.length - 2, Math.floor(k));
  const f = k - i;
  const a = ASIYAB_TILE_PATH[i];
  const b = ASIYAB_TILE_PATH[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}

// Ravi question bubble: core → analysis panel
export function raviQuestionPoint(l6: number): [number, number] {
  const t = clamp((l6 - 0.1) / 0.48);
  const x = 430 + Math.sin(t * Math.PI) * 16;
  const y = 386 + t * (506 - 386);
  return [x, y];
}

/* ------------------------------- geometry ------------------------------- */

function diamondPath(cx: number, cy: number, w: number, h: number): string {
  return `M${cx - w / 2} ${cy} L${cx} ${cy - h / 2} L${cx + w / 2} ${cy} L${cx} ${cy + h / 2} Z`;
}

function Platform({
  x,
  y,
  w = 96,
  h = 50,
  depth = 10,
  top = C.white,
  left = C.ink200,
  right = C.ink300,
  stroke = C.ink300,
  dashed = false,
  soft,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  depth?: number;
  top?: string;
  left?: string;
  right?: string;
  stroke?: string;
  dashed?: boolean;
  soft?: string;
}) {
  const hw = w / 2;
  const hh = h / 2;
  return (
    <g>
      <ellipse cx={x} cy={y + hh + depth + 12} rx={hw * 1.02} ry={hh * 0.52} fill={C.ink900} opacity="0.055" />
      {soft ? <ellipse cx={x} cy={y + 4} rx={hw * 1.45} ry={hh * 1.2} fill={soft} opacity="0.55" /> : null}
      {/* extruded sides */}
      <path
        d={`M${x - hw} ${y} L${x} ${y + hh} L${x} ${y + hh + depth} L${x - hw} ${y + depth} Z`}
        fill={left}
      />
      <path
        d={`M${x + hw} ${y} L${x} ${y + hh} L${x} ${y + hh + depth} L${x + hw} ${y + depth} Z`}
        fill={right}
      />
      {/* top face */}
      <path d={diamondPath(x, y, w, h)} fill={top} stroke={stroke} strokeWidth="1.1" {...(dashed ? { strokeDasharray: "5 5" } : {})} />
    </g>
  );
}

function SvgLabel({
  x,
  y,
  text,
  accent,
}: {
  x: number;
  y: number;
  text: string;
  accent?: string;
}) {
  const width = Math.max(60, text.length * 7.6 + 26);
  return (
    <g>
      <rect
        x={x - width / 2}
        y={y - 14}
        width={width}
        height={28}
        rx={14}
        fill={C.white}
        fillOpacity="0.95"
        stroke={accent ?? C.ink200}
        strokeWidth="1.1"
      />
      <text
        x={x}
        y={y + 0.5}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="13.5"
        fontWeight="500"
        fill={C.ink700}
      >
        {text}
      </text>
    </g>
  );
}

function DeptNode({ dept, index }: { dept: DeptDef; index: number }) {
  const isExt = Boolean(dept.external);
  return (
    <g
      data-svg-dept={index}
      data-vx={dept.vx}
      data-vy={dept.vy}
      data-ext={isExt ? "1" : "0"}
    >
      {isExt ? (
        <>
          <Platform
            x={dept.x}
            y={dept.y}
            w={88}
            h={44}
            depth={9}
            top={C.brand50}
            left={C.brand100}
            right={C.brand200}
            stroke={C.brand400}
            dashed
            soft="#E4EEFC"
          />
          <g transform={`translate(${dept.x} ${dept.y})`}>
            <circle r="6.5" fill={C.white} stroke={C.brand600} strokeWidth="1.6" />
            <circle r="2.2" fill={C.brand600} />
            <path d="M-15 -7a16 16 0 0 1 11-8M15 -7a16 16 0 0 0-11-8" fill="none" stroke={C.brand500} strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
          </g>
        </>
      ) : (
        <>
          <Platform x={dept.x} y={dept.y} soft={C.brand50} />
          <g transform={`translate(${dept.x} ${dept.y - 1})`}>
            <path d="M0 -11 L11 -5 L0 1 L-11 -5 Z" fill={C.brand50} stroke={C.ink400} strokeWidth="1" opacity="0.9" />
            <path d="M-11 1 L0 7 L11 1" fill="none" stroke={C.ink300} strokeWidth="1.2" />
          </g>
        </>
      )}
      <SvgLabel
        x={dept.x}
        y={dept.labelY ?? dept.y + 50}
        text={dept.label}
        accent={isExt ? C.brand200 : undefined}
      />
    </g>
  );
}

/* --------------------------- main SVG component ------------------------- */

export function StorySvgStage({
  progress,
  svgRef,
  className,
}: {
  progress: number;
  svgRef?: Ref<SVGSVGElement>;
  className?: string;
}) {
  const st = deriveStoryVisualState(progress);

  return (
    <svg
      ref={svgRef}
      viewBox={`${STORY_VIEWBOX.x} ${STORY_VIEWBOX.y} ${STORY_VIEWBOX.width} ${STORY_VIEWBOX.height}`}
      className={cn("story-svg h-auto w-full select-none", className)}
      style={{ fontFamily: "var(--font-sans)" }}
      role="img"
      aria-label="نمای ایزومتریک سازمان و اکوسیستم تترا: مدیریت، مالی، فروش، اسناد، پایگاه داده، سامانه‌های داخلی و منابع بیرونی که با زیرساخت و چهار ماژول تترا به یکدیگر متصل می‌شوند."
      data-story-svg
    >
      <defs>
        <radialGradient id="story-floor" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.brand100} stopOpacity="0.85" />
          <stop offset="55%" stopColor={C.brand50} stopOpacity="0.55" />
          <stop offset="100%" stopColor={C.canvasWash} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="story-core-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={C.brand400} stopOpacity="0.35" />
          <stop offset="100%" stopColor={C.brand400} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="story-core-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={C.brand800} />
          <stop offset="100%" stopColor={C.brand900} />
        </linearGradient>
      </defs>

      {/* ---------- floor & grid ---------- */}
      <g aria-hidden="true">
        <ellipse cx={CORE.x} cy={CORE.y + 22} rx="400" ry="245" fill="url(#story-floor)" />
        <g stroke={C.brand200} strokeOpacity="0.5" strokeWidth="1" fill="none">
          <path d="M70 350 L430 545 L790 350" />
          <path d="M120 320 L430 490 L740 320" />
          <path d="M170 290 L430 435 L690 290" />
          <path d="M430 100 L790 305 L430 510 L70 305 Z" strokeOpacity="0.35" />
          <path d="M245 240 L615 455 M615 240 L245 455 M430 110 L430 570" strokeOpacity="0.22" strokeDasharray="3 7" />
        </g>
      </g>

      {/* ---------- base connections between departments & core ---------- */}
      <g data-svg="links-solid" fill="none" stroke={C.ink300} strokeWidth="1.6" opacity={(1 - st.spread) * 0.6}>
        {DEPTS.filter((d) => !d.external).map((d) => {
          const mx = (d.x + CORE.x) / 2;
          const my = (d.y + CORE.y) / 2 - 12;
          return <path key={d.id} d={`M${d.x} ${d.y} Q${mx} ${my} ${CORE.x} ${CORE.y - 6}`} />;
        })}
      </g>
      <g
        data-svg="links-dashed"
        fill="none"
        stroke={C.brand500}
        strokeWidth="1.7"
        strokeDasharray="5 7"
        strokeLinecap="round"
        opacity={st.spread * 0.85}
      >
        {DEPTS.filter((d) => !d.external).map((d) => {
          const mx = (d.x + CORE.x) / 2;
          const my = (d.y + CORE.y) / 2 - 12;
          return <path key={d.id} d={`M${d.x} ${d.y} Q${mx} ${my} ${CORE.x} ${CORE.y - 6}`} />;
        })}
      </g>

      {/* ---------- scene 3: infrastructure slabs (behind core) ---------- */}
      {(
        [
          { y: 442, w: 238, h: 120, top: C.brand950, left: C.brand950, right: C.brand900 },
          { y: 424, w: 200, h: 100, top: C.brand800, left: C.brand800, right: C.brand900 },
          { y: 406, w: 164, h: 82, top: C.brand600, left: C.brand700, right: C.brand800 },
        ] as const
      ).map((slab, i) => (
        <g
          key={i}
          data-svg-slab={i}
          opacity={st.slabs[i]}
          transform={`translate(0 ${(1 - st.slabs[i]) * 24})`}
        >
          <Platform
            x={CORE.x}
            y={slab.y}
            w={slab.w}
            h={slab.h}
            depth={12}
            top={slab.top}
            left={slab.left}
            right={slab.right}
            stroke={C.brand500}
          />
          <path
            d={diamondPath(CORE.x, slab.y, slab.w - 22, slab.h - 12)}
            fill="none"
            stroke={C.brand400}
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </g>
      ))}

      {/* ---------- departments + external node ---------- */}
      <g>
        {DEPTS.map((dept, index) => (
          <DeptNode key={dept.id} dept={dept} index={index} />
        ))}
      </g>

      {/* ---------- core pedestal ---------- */}
      <g>
        <ellipse data-part="core-glow" cx={CORE.x} cy={CORE.y + 42} rx="150" ry="84" fill="url(#story-core-glow)" opacity={0.35 + st.infra * 0.35 + st.eco * 0.3} />
        <ellipse cx={CORE.x} cy={CORE.y + 44} rx="132" ry="72" fill="none" stroke={C.brand200} strokeWidth="1.2" strokeDasharray="3 8" opacity="0.8" />
        <ellipse cx={CORE.x} cy={CORE.y + 47} rx="96" ry="46" fill={C.ink900} opacity="0.07" />
        {/* pedestal sides */}
        <path d={`M${CORE.x - 74} ${CORE.y - 2} L${CORE.x} ${CORE.y + 41} L${CORE.x} ${CORE.y + 78} L${CORE.x - 74} ${CORE.y + 35} Z`} fill={C.brand700} />
        <path d={`M${CORE.x + 74} ${CORE.y - 2} L${CORE.x} ${CORE.y + 41} L${CORE.x} ${CORE.y + 78} L${CORE.x + 74} ${CORE.y + 35} Z`} fill={C.brand900} />
        {/* pedestal top */}
        <path d={diamondPath(CORE.x, CORE.y - 2, 148, 86)} fill="url(#story-core-top)" stroke={C.brand600} strokeWidth="1.4" />
        <path d={diamondPath(CORE.x, CORE.y - 2, 104, 60)} fill="none" stroke={C.brand500} strokeOpacity="0.6" strokeWidth="1.2" />
        <path d={diamondPath(CORE.x, CORE.y - 2, 62, 36)} fill={C.brand600} />
        <path d={diamondPath(CORE.x, CORE.y - 5, 30, 17)} fill={C.brand200} opacity="0.92" />
        {/* four module ports on the core */}
        <circle data-part="port-asiyab" cx={CORE.x - 48} cy={CORE.y - 2} r="5" fill={C.asiyab500} opacity={0.25 + st.asiyab * 0.75} />
        <circle data-part="port-bejoor" cx={CORE.x} cy={CORE.y - 32} r="5" fill={C.bejoor500} opacity={0.25 + st.bejoor * 0.75} />
        <circle data-part="port-ravi" cx={CORE.x + 48} cy={CORE.y - 2} r="5" fill={C.ravi500} opacity={0.25 + st.ravi * 0.75} />
        <circle data-part="port-sepidar" cx={CORE.x} cy={CORE.y + 27} r="5" fill={C.sepidar500} opacity={0.25 + st.sepidar * 0.75} />
      </g>

      {/* ---------- scene 4: Asiyab (turquoise) ---------- */}
      <g data-svg-module="asiyab" opacity={st.asiyab}>
        <Platform x={596} y={390} w={70} h={36} depth={8} top={C.asiyab50} left={C.asiyab100} right={C.asiyab200} stroke={C.asiyab500} soft={C.asiyab100} />
        {/* arm from core to extraction gate */}
        <path
          data-part="asiyab-arm"
          d="M500 366 Q548 372 570 384 Q584 390 598 390"
          fill="none"
          stroke={C.asiyab600}
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - st.asiyabArm}
        />
        {/* extraction gate glyph */}
        <g transform="translate(596 380)">
          <rect x="-15" y="-11" width="30" height="20" rx="5" fill={C.white} stroke={C.asiyab600} strokeWidth="1.4" />
          <path d="M-8 -4h16M-8 0h16M-8 4h9" stroke={C.asiyab500} strokeWidth="1.5" strokeLinecap="round" />
        </g>
        {/* travelling document tile */}
        <g
          data-part="asiyab-tile"
          transform={`translate(${asiyabTilePoint(st.asiyabTravel)[0]} ${asiyabTilePoint(st.asiyabTravel)[1]})`}
          opacity={st.l4 > 0.02 ? 1 : 0}
        >
          <rect x="-10" y="-13" width="20" height="26" rx="4" fill={C.white} stroke={C.asiyab600} strokeWidth="1.5" />
          <path d="M-5 -5h10M-5 0h10M-5 5h6" stroke={C.asiyab500} strokeWidth="1.3" strokeLinecap="round" />
        </g>
        {/* structured output card */}
        <g data-part="asiyab-output" transform="translate(520 336)" opacity={clamp((st.l4 - 0.58) / 0.25)}>
          <rect x="-19" y="-13" width="38" height="26" rx="7" fill={C.white} stroke={C.asiyab600} strokeWidth="1.4" />
          <path d="M-11 -4h13M-11 1h13M-11 6h7" stroke={C.asiyab500} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="11" cy="6" r="5" fill={C.asiyab600} />
          <path d="M8.8 6.1l1.5 1.5 2.6-2.8" fill="none" stroke={C.white} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* ---------- scene 5: Bejoor (teal) ---------- */}
      <g data-svg-module="bejoor" opacity={st.bejoor}>
        {/* outer source satellites */}
        {(
          [
            [325, 96],
            [535, 96],
          ] as const
        ).map(([sx, sy], i) => (
          <g key={i} data-part={`bejoor-sat-${i}`} opacity={e2(clamp((st.l5 - 0.02) / 0.22))}>
            <path d={`M${sx} ${sy} Q${(sx + 430) / 2} ${sy - 26} 430 112`} fill="none" stroke={C.bejoor500} strokeWidth="1.4" strokeDasharray="3 5" strokeLinecap="round" />
            <circle cx={sx} cy={sy} r="11" fill={C.white} stroke={C.bejoor500} strokeWidth="1.5" />
            <circle cx={sx} cy={sy} r="3.2" fill={C.bejoor600} />
          </g>
        ))}
        {/* flow path external → core */}
        <path
          data-part="bejoor-path"
          d={`M${BEJOOR_P0[0]} ${BEJOOR_P0[1]} C${BEJOOR_P1[0]} ${BEJOOR_P1[1]} ${BEJOOR_P2[0]} ${BEJOOR_P2[1]} ${BEJOOR_P3[0]} ${BEJOOR_P3[1]}`}
          fill="none"
          stroke={C.bejoor600}
          strokeWidth="2.6"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - st.bejoorDraw}
        />
        {/* four processing gates */}
        {[0.22, 0.4, 0.58, 0.76].map((t, i) => {
          const [gx, gy] = bejoorPoint(t);
          return (
            <g key={t} data-part={`bejoor-gate-${i}`} transform={`translate(${gx} ${gy})`} opacity={st.bejoorGates[i]}>
              <rect x="-15" y="-9" width="30" height="18" rx="6" fill={C.white} stroke={C.bejoor600} strokeWidth="1.3" />
              <path d="M-6 -2.5h12M-6 2h8" stroke={C.bejoor500} strokeWidth="1.4" strokeLinecap="round" />
            </g>
          );
        })}
        {/* travelling stream dots (deterministic from local progress) */}
        {[0, 1].map((i) => {
          const t = st.l5 < 0.05 ? 0 : (st.l5 * 1.5 + i * 0.5) % 1;
          const [dx, dy] = bejoorPoint(t);
          return <circle key={i} data-part={`bejoor-dot-${i}`} cx={dx} cy={dy} r="3" fill={C.bejoor600} opacity={e2(clamp((st.l5 - 0.15) / 0.2))} />;
        })}
      </g>

      {/* ---------- scene 6: Ravi (violet) ---------- */}
      <g data-svg-module="ravi" opacity={st.ravi}>
        {/* DB → core connection */}
        <path
          data-part="ravi-link"
          d="M282 458 Q330 430 372 396 Q392 378 408 364"
          fill="none"
          stroke={C.ravi600}
          strokeWidth="2.4"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - st.raviLink}
        />
        {/* floating question bubble travelling core → panel */}
        <g data-part="ravi-question" transform={`translate(${raviQuestionPoint(st.l6)[0]} ${raviQuestionPoint(st.l6)[1]})`} opacity={st.raviQuestion}>
          <rect x="-25" y="-17" width="50" height="32" rx="10" fill={C.white} stroke={C.ravi600} strokeWidth="1.5" />
          <path d="M-14 -3h28M-14 3h18" stroke={C.ravi500} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M-12 15l-3 8 11-8" fill={C.white} stroke={C.ravi600} strokeWidth="1.5" strokeLinejoin="round" />
        </g>
        {/* floating analysis panel */}
        <g data-part="ravi-panel" opacity={st.raviPanel} transform={`translate(0 ${(1 - st.raviPanel) * 14})`}>
          <ellipse cx={432} cy={608} rx={64} ry={15} fill={C.ink900} opacity="0.06" />
          <rect x="372" y="518" width="120" height="86" rx="14" fill={C.white} stroke={C.ravi200} strokeWidth="1.4" />
          <circle cx="388" cy="534" r="3.4" fill={C.ravi600} />
          <path d="M398 534h34" stroke={C.ravi200} strokeWidth="3" strokeLinecap="round" />
          <path d="M384 588h96" stroke={C.ink200} strokeWidth="1.2" />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              data-svg-bar={i}
              x={396 + i * 26}
              y={586 - st.barHeights[i]}
              width={15}
              height={st.barHeights[i]}
              rx={4}
              fill={i === 1 ? C.ravi600 : C.ravi500}
              opacity={i === 1 ? 1 : 0.8}
            />
          ))}
          <rect x="394" y="552" width="34" height="9" rx="4.5" fill={C.ravi50} stroke={C.ravi200} strokeWidth="1" />
          <path d="M400 556.5h10" stroke={C.ravi600} strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>

      {/* ---------- scene 7: Sepidar Assistant (amber) ---------- */}
      <g data-svg-module="sepidar" opacity={st.sepidar}>
        {/* bridge core → terminal */}
        <path
          data-part="sepidar-bridge"
          d={`M${SEPIDAR_P0[0]} ${SEPIDAR_P0[1]} C${SEPIDAR_P1[0]} ${SEPIDAR_P1[1]} ${SEPIDAR_P2[0]} ${SEPIDAR_P2[1]} ${SEPIDAR_P3[0]} ${SEPIDAR_P3[1]}`}
          fill="none"
          stroke={C.sepidar600}
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - st.sepidarBridge}
        />
        {/* flow pulses on bridge */}
        {[0, 1].map((i) => {
          const t = (0.35 + i * 0.32 + (st.l7 * 0.5) % 0.5) % 1;
          const [px, py] = sepidarPoint(t);
          return <circle key={i} data-part={`sepidar-pulse-${i}`} cx={px} cy={py} r="3.2" fill={C.sepidar500} opacity={0.85 * e2(clamp((st.l7 - 0.2) / 0.25))} />;
        })}
        {/* terminal station */}
        <g data-part="sepidar-terminal" opacity={st.sepidarTerminal} transform={`translate(0 ${(1 - st.sepidarTerminal) * 12})`}>
          <Platform x={700} y={548} w={92} h={48} depth={9} top={C.sepidar50} left={C.sepidar100} right={C.sepidar200} stroke={C.sepidar500} soft={C.sepidar100} />
          <g transform="translate(700 530)">
            <rect x="-21" y="-27" width="42" height="54" rx="8" fill={C.white} stroke={C.sepidar600} strokeWidth="1.5" />
            <path d="M-11 -14h22M-11 -5h22M-11 4h15" stroke={C.sepidar500} strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="6" cy="15" r="7" fill={C.sepidar600} />
            <path d="M2.8 15.2l2.1 2.1 3.5-3.8" fill="none" stroke={C.white} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <SvgLabel x={700} y={604} text="دستیار سپیدار" accent={C.sepidar200} />
        </g>
      </g>

      {/* ---------- scene 8: unified ecosystem orbit ---------- */}
      <g data-svg="orbit" opacity={st.eco} aria-hidden="true">
        <ellipse cx={CORE.x} cy={CORE.y + 18} rx="262" ry="150" fill="none" stroke={C.brand600} strokeOpacity="0.46" strokeWidth="1.6" strokeDasharray="2 9" strokeLinecap="round" />
        <ellipse cx={CORE.x} cy={CORE.y + 18} rx="214" ry="122" fill="none" stroke={C.brand500} strokeOpacity="0.18" strokeWidth="1" />
        {(
          [
            [204, 352, C.asiyab600],
            [452, 142, C.bejoor600],
            [664, 360, C.ravi600],
            [432, 502, C.sepidar600],
          ] as const
        ).map(([cx, cy, color], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r="16" fill={color} opacity={0.14 + st.beat[i] * 0.22} />
            <circle cx={cx} cy={cy} r="5.2" fill={C.white} stroke={color} strokeWidth="2.2" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function e2(v: number): number {
  return smoothstep(0, 1, v);
}

/* --------------------- imperative DOM update (Tier B) ------------------- */

const DEPT_DIRS: readonly (readonly [number, number])[] = DEPTS.map((d) => [d.vx, d.vy]);

/**
 * Applies scroll progress to an already-rendered StorySvgStage DOM node.
 * Pure DOM writes (attributes + transform) — no React renders per frame.
 */
export function applyStorySvgState(svg: SVGSVGElement, progress: number): void {
  const st = deriveStoryVisualState(progress);

  // Departments spread outward in scene 2
  svg.querySelectorAll<SVGGElement>("[data-svg-dept]").forEach((node) => {
    const index = Number(node.dataset.svgDept);
    const dir = DEPT_DIRS[index] ?? [0, 0];
    const distance = (node.dataset.ext === "1" ? 22 : 15) * st.spread;
    node.setAttribute("transform", `translate(${(dir[0] * distance).toFixed(2)} ${(dir[1] * distance).toFixed(2)})`);
  });

  const setOpacity = (selector: string, value: number) => {
    svg.querySelectorAll<SVGElement>(selector).forEach((el) => el.setAttribute("opacity", String(clamp(value))));
  };
  const setAttr = (selector: string, name: string, value: string | number) => {
    svg.querySelectorAll<SVGElement>(selector).forEach((el) => el.setAttribute(name, String(value)));
  };

  setOpacity('[data-svg="links-solid"]', (1 - st.spread) * 0.6);
  setOpacity('[data-svg="links-dashed"]', st.spread * 0.85);

  // Infra slabs
  st.slabs.forEach((value, i) => {
    svg.querySelectorAll<SVGGElement>(`[data-svg-slab="${i}"]`).forEach((el) => {
      el.setAttribute("opacity", String(value));
      el.setAttribute("transform", `translate(0 ${((1 - value) * 24).toFixed(2)})`);
    });
  });

  // Module group visibility
  setOpacity('[data-svg-module="asiyab"]', st.asiyab);
  setOpacity('[data-svg-module="bejoor"]', st.bejoor);
  setOpacity('[data-svg-module="ravi"]', st.ravi);
  setOpacity('[data-svg-module="sepidar"]', st.sepidar);
  setOpacity('[data-svg="orbit"]', st.eco);

  // Core ports & glow
  setOpacity('[data-part="port-asiyab"]', 0.25 + st.asiyab * 0.75);
  setOpacity('[data-part="port-bejoor"]', 0.25 + st.bejoor * 0.75);
  setOpacity('[data-part="port-ravi"]', 0.25 + st.ravi * 0.75);
  setOpacity('[data-part="port-sepidar"]', 0.25 + st.sepidar * 0.75);
  setOpacity('[data-part="core-glow"]', 0.35 + st.infra * 0.35 + st.eco * 0.3);

  // Asiyab
  setAttr('[data-part="asiyab-arm"]', "stroke-dashoffset", 1 - st.asiyabArm);
  const [ax, ay] = asiyabTilePoint(st.asiyabTravel);
  setAttr('[data-part="asiyab-tile"]', "transform", `translate(${ax.toFixed(2)} ${ay.toFixed(2)})`);
  setOpacity('[data-part="asiyab-tile"]', st.l4 > 0.02 ? 1 : 0);
  setOpacity('[data-part="asiyab-output"]', clamp((st.l4 - 0.58) / 0.25));

  // Bejoor
  setAttr('[data-part="bejoor-path"]', "stroke-dashoffset", 1 - st.bejoorDraw);
  st.bejoorGates.forEach((value, i) => setOpacity(`[data-part="bejoor-gate-${i}"]`, value));
  setOpacity('[data-part="bejoor-sat-0"]', e2(clamp((st.l5 - 0.02) / 0.22)));
  setOpacity('[data-part="bejoor-sat-1"]', e2(clamp((st.l5 - 0.02) / 0.22)));
  for (let i = 0; i < 2; i += 1) {
    const t = st.l5 < 0.05 ? 0 : ((st.l5 * 1.5 + i * 0.5) % 1);
    const [dx, dy] = bejoorPoint(t);
    const dot = svg.querySelector<SVGCircleElement>(`[data-part="bejoor-dot-${i}"]`);
    if (dot) {
      dot.setAttribute("cx", dx.toFixed(2));
      dot.setAttribute("cy", dy.toFixed(2));
      dot.setAttribute("opacity", String(e2(clamp((st.l5 - 0.15) / 0.2))));
    }
  }

  // Ravi
  setAttr('[data-part="ravi-link"]', "stroke-dashoffset", 1 - st.raviLink);
  const [qx, qy] = raviQuestionPoint(st.l6);
  setAttr('[data-part="ravi-question"]', "transform", `translate(${qx.toFixed(2)} ${qy.toFixed(2)})`);
  setOpacity('[data-part="ravi-question"]', st.raviQuestion);
  setOpacity('[data-part="ravi-panel"]', st.raviPanel);
  setAttr('[data-part="ravi-panel"]', "transform", `translate(0 ${((1 - st.raviPanel) * 14).toFixed(2)})`);
  st.barHeights.forEach((height, i) => {
    const bar = svg.querySelector<SVGRectElement>(`[data-svg-bar="${i}"]`);
    if (bar) {
      bar.setAttribute("y", (586 - height).toFixed(2));
      bar.setAttribute("height", Math.max(0, height).toFixed(2));
    }
  });

  // Sepidar
  setAttr('[data-part="sepidar-bridge"]', "stroke-dashoffset", 1 - st.sepidarBridge);
  setOpacity('[data-part="sepidar-terminal"]', st.sepidarTerminal);
  setAttr('[data-part="sepidar-terminal"]', "transform", `translate(0 ${((1 - st.sepidarTerminal) * 12).toFixed(2)})`);
  for (let i = 0; i < 2; i += 1) {
    const t = (0.35 + i * 0.32 + ((st.l7 * 0.5) % 0.5)) % 1;
    const [px, py] = sepidarPoint(t);
    const pulse = svg.querySelector<SVGCircleElement>(`[data-part="sepidar-pulse-${i}"]`);
    if (pulse) {
      pulse.setAttribute("cx", px.toFixed(2));
      pulse.setAttribute("cy", py.toFixed(2));
      pulse.setAttribute("opacity", String(0.85 * e2(clamp((st.l7 - 0.2) / 0.25))));
    }
  }

  // Orbit beat dots (scene 8 modularity pulse) — halo circles have r=16
  svg.querySelectorAll<SVGCircleElement>('[data-svg="orbit"] circle[r="16"]').forEach((el, i) => {
    el.setAttribute("opacity", String(0.14 + (st.beat[i] ?? 0) * 0.22));
  });
}
