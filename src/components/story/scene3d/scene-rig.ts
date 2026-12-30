import { clamp } from "@/lib/format";

/**
 * World layout for the Tier A isometric diorama.
 * Mirrors the SVG stage composition (860×680 design space, core at 430,345).
 * Screen offsets are converted into XZ world coordinates for an orthographic
 * camera at (9.5, 10.5, 9.5) looking at (0, 0.25, 0).
 */

const WORLD_SCALE = 110;

/** Convert SVG-stage pixel offset from the core into world [x, z]. */
export function svgOffsetToWorld(dx: number, dy: number): readonly [number, number] {
  const x = (Math.SQRT2 * dx + Math.sqrt(6) * dy) / (2 * WORLD_SCALE);
  const z = (Math.sqrt(6) * dy - Math.SQRT2 * dx) / (2 * WORLD_SCALE);
  return [x, z];
}

export interface Dept3D {
  id: string;
  label: string;
  x: number;
  z: number;
  dx: number;
  dz: number;
  external: boolean;
}

const DEPT_DEFS: readonly {
  id: string;
  label: string;
  dx: number;
  dy: number;
  external?: boolean;
}[] = [
  { id: "management", label: "مدیریت", dx: -145, dy: -155 },
  { id: "finance", label: "مالی", dx: 145, dy: -155 },
  { id: "sales", label: "فروش", dx: -260, dy: -15 },
  { id: "docs", label: "اسناد", dx: 260, dy: -15 },
  { id: "db", label: "پایگاه داده", dx: -175, dy: 130 },
  { id: "systems", label: "سامانه‌های داخلی", dx: 175, dy: 130 },
  { id: "external", label: "منابع بیرونی", dx: 0, dy: -245, external: true },
];

export const DEPTS_3D: readonly Dept3D[] = DEPT_DEFS.map((d) => {
  const [x, z] = svgOffsetToWorld(d.dx, d.dy);
  const len = Math.hypot(x, z) || 1;
  return {
    id: d.id,
    label: d.label,
    x,
    z,
    dx: x / len,
    dz: z / len,
    external: Boolean(d.external),
  };
});

const getDept = (id: string): Dept3D => DEPTS_3D.find((d) => d.id === id) ?? DEPTS_3D[0];

export const EXTERNAL_POS = { x: getDept("external").x, z: getDept("external").z } as const;
export const DOCS_POS = { x: getDept("docs").x, z: getDept("docs").z } as const;

/** Module station anchors (derived from the same SVG offsets as the 2D stage). */
export const ASIYAB_POS = (() => {
  const [x, z] = svgOffsetToWorld(166, 45);
  return { x, z };
})();

export const SEPIDAR_POS = (() => {
  const [x, z] = svgOffsetToWorld(270, 203);
  return { x, z };
})();

export const RAVI_PANEL_POS = (() => {
  const [x, z] = svgOffsetToWorld(2, 215);
  return { x, z };
})();

export type Vec3 = readonly [number, number, number];

function cubic(p0: Vec3, p1: Vec3, p2: Vec3, p3: Vec3, t: number): Vec3 {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
    a * p0[2] + b * p1[2] + c * p2[2] + d * p3[2],
  ];
}

/** Bejoor stream curve: external source platform → floating gates → core top. */
const BEJOOR_CURVE: readonly [Vec3, Vec3, Vec3, Vec3] = [
  [EXTERNAL_POS.x, 0.14, EXTERNAL_POS.z],
  [svgOffsetToWorld(86, -207)[0], 0.95, svgOffsetToWorld(86, -207)[1]],
  [svgOffsetToWorld(98, -155)[0], 1.35, svgOffsetToWorld(98, -155)[1]],
  [0.05, 0.86, 0.05],
];

export function bejoorWorldPoint(t: number): Vec3 {
  return cubic(...BEJOOR_CURVE, clamp(t));
}

/** Sepidar bridge curve: core → Sepidar terminal. */
const SEPIDAR_CURVE: readonly [Vec3, Vec3, Vec3, Vec3] = [
  [svgOffsetToWorld(40, 17)[0], 0.42, svgOffsetToWorld(40, 17)[1]],
  [svgOffsetToWorld(118, 85)[0], 0.92, svgOffsetToWorld(118, 85)[1]],
  [svgOffsetToWorld(180, 155)[0], 1.02, svgOffsetToWorld(180, 155)[1]],
  [SEPIDAR_POS.x, 0.6, SEPIDAR_POS.z],
];

export function sepidarWorldPoint(t: number): Vec3 {
  return cubic(...SEPIDAR_CURVE, clamp(t));
}

/** Asiyab travel path: documents platform → station. */
export function asiyabWorldPoint(t: number): Vec3 {
  const k = clamp(t);
  const x = DOCS_POS.x + (ASIYAB_POS.x - DOCS_POS.x) * k;
  const z = DOCS_POS.z + (ASIYAB_POS.z - DOCS_POS.z) * k;
  const y = 0.2 + Math.sin(k * Math.PI) * 0.3;
  return [x, y, z];
}

/** Ravi question bubble path: core → floating panel. */
export function raviWorldPoint(t: number): Vec3 {
  const k = clamp(t);
  return [
    RAVI_PANEL_POS.x * k,
    0.85 + k * 0.45 + Math.sin(k * Math.PI) * 0.12,
    RAVI_PANEL_POS.z * k,
  ];
}

/** Camera fit span for the orthographic rig. */
export const CAMERA = {
  position: [9.5, 10.5, 9.5] as const,
  target: [0, 0.1, 0] as const,
  // Actual projected scene spans ~5.4 × 4.6 world units; keep a small breathing margin.
  fitWidth: 6.4,
  fitHeight: 5.3,
} as const;
