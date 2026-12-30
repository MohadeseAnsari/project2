"use client";

/* eslint-disable react-hooks/immutability -- Three.js objects are imperative and mutated in useFrame by design */
import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { clamp, smoothstep } from "@/lib/format";
import { storyProgressStore } from "@/lib/story-progress";
import { COLORS_3D, createLabelTexture } from "./materials";
import {
  ASIYAB_POS,
  asiyabWorldPoint,
  bejoorWorldPoint,
  DEPTS_3D,
  EXTERNAL_POS,
  RAVI_PANEL_POS,
  raviWorldPoint,
  SEPIDAR_POS,
  sepidarWorldPoint,
} from "./scene-rig";

const C = COLORS_3D;
const PORT_COLORS = [C.asiyab600, C.bejoor600, C.ravi600, C.sepidar600] as const;
const BEAT_COLORS = [C.asiyab600, C.bejoor600, C.ravi600, C.sepidar600] as const;

const BEJOOR_GATE_TS = [0.22, 0.42, 0.62, 0.8] as const;
const SEPIDAR_BEAD_TS = [0.12, 0.24, 0.36, 0.48, 0.6, 0.72, 0.84] as const;

function LabelSprite({
  text,
  position,
  scale = [1.45, 0.41, 1],
}: {
  text: string;
  position: readonly [number, number, number];
  scale?: readonly [number, number, number];
}) {
  const texture = useMemo(() => createLabelTexture(text), [text]);
  useEffect(() => () => texture.dispose(), [texture]);
  return (
    <sprite position={[position[0], position[1], position[2]]} scale={[scale[0], scale[1], scale[2]]}>
      <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </sprite>
  );
}

/**
 * Tier-A R3F isometric diorama.
 * Driven by scroll progress (ref store); demand rendering only.
 * All scroll-driven transforms are computed from the same scene-local progress
 * model as the SVG stage. No continuous idle animation.
 */
export function Diorama() {
  const invalidate = useThree((state) => state.invalidate);
  const targetRef = useRef(0);
  const dampedRef = useRef(0);

  // Shared geometries
  const geos = useMemo(
    () => ({
      platform: new THREE.CylinderGeometry(0.62, 0.62, 0.14, 4),
      externalPlatform: new THREE.CylinderGeometry(0.55, 0.55, 0.12, 4),
      box: new THREE.BoxGeometry(1, 1, 1),
      sphere: new THREE.SphereGeometry(1, 16, 12),
      coreBase: new THREE.CylinderGeometry(0.95, 1.02, 0.55, 4),
      coreTop: new THREE.CylinderGeometry(0.74, 0.74, 0.1, 4),
      coreCenter: new THREE.CylinderGeometry(0.32, 0.32, 0.08, 4),
      coreGlow: new THREE.CylinderGeometry(0.16, 0.16, 0.03, 4),
      shadowDisc: new THREE.CircleGeometry(1, 32),
      ring: new THREE.TorusGeometry(3.05, 0.012, 8, 96),
      ringInner: new THREE.TorusGeometry(2.15, 0.007, 8, 80),
      slab: new THREE.CylinderGeometry(1, 1, 0.2, 4),
    }),
    [],
  );

  // Stream connectors for Asiyab / Bejoor / Sepidar (thin tubes along the same curves
  // used by the SVG stage so module flows read as continuous paths in 3D too).
  const tubeGeos = useMemo(() => {
    const makeTube = (points: readonly (readonly [number, number, number])[], radius: number) => {
      const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
      return new THREE.TubeGeometry(curve, 48, radius, 6, false);
    };
    const sample = (fn: (t: number) => readonly [number, number, number]) =>
      Array.from({ length: 16 }, (_, index) => fn(index / 15));
    return {
      bejoor: makeTube(sample((t) => bejoorWorldPoint(t)), 0.012),
      sepidar: makeTube(sample((t) => sepidarWorldPoint(t)), 0.016),
      asiyab: makeTube(sample((t) => asiyabWorldPoint(t)), 0.014),
    };
  }, []);

  // Shared materials
  const mats = useMemo(() => {
    const std = (color: string, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
      new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.04, ...extra });
    return {
      white: std(C.white),
      inkWash: std(C.ink100),
      dept: std("#E6EDF7", { roughness: 0.88 }),
      deptGlyph: std(C.brand200, { roughness: 0.75 }),
      external: std(C.brand100, { roughness: 0.88 }),
      externalDot: std(C.brand600),
      coreBase: std(C.brand900, { roughness: 0.62 }),
      coreTop: std(C.brand700, { roughness: 0.55 }),
      coreCenter: std(C.brand600, {
        emissive: new THREE.Color(C.brand500),
        emissiveIntensity: 0.35,
        roughness: 0.4,
      }),
      coreGlow: new THREE.MeshBasicMaterial({ color: C.brand200 }),
      shadow: new THREE.MeshBasicMaterial({
        color: C.ink900,
        transparent: true,
        opacity: 0.032,
        depthWrite: false,
      }),
      asiyabTube: new THREE.MeshBasicMaterial({ color: C.asiyab500, transparent: true, opacity: 0 }),
      bejoorTube: new THREE.MeshBasicMaterial({ color: C.bejoor500, transparent: true, opacity: 0 }),
      sepidarTube: new THREE.MeshBasicMaterial({ color: C.sepidar500, transparent: true, opacity: 0 }),
      asiyabPlatform: std(C.asiyab50),
      asiyabAccent: std(C.asiyab600, { roughness: 0.55 }),
      asiyabSoft: std(C.asiyab200),
      asiyabSheet: std(C.white),
      bejoorPlatform: std(C.bejoor50),
      bejoorAccent: std(C.bejoor600, { roughness: 0.55 }),
      bejoorSoft: std(C.bejoor200),
      raviPanel: std(C.white, { roughness: 0.62 }),
      raviFrame: std(C.ravi200),
      raviBar: std(C.ravi600, { roughness: 0.5 }),
      raviBarAlt: std(C.ravi500, { roughness: 0.5 }),
      raviCard: std(C.ravi50),
      sepidarPlatform: std(C.sepidar50),
      sepidarAccent: std(C.sepidar600, { roughness: 0.55 }),
      sepidarSoft: std(C.sepidar200),
      sepidarCard: std(C.white, { roughness: 0.7 }),
      connections: new THREE.LineBasicMaterial({ color: "#94A3B8", transparent: true, opacity: 0.4 }),
      orbit: new THREE.MeshBasicMaterial({
        color: C.brand500,
        transparent: true,
        opacity: 0.3,
        depthWrite: false,
      }),
      orbitInner: new THREE.MeshBasicMaterial({
        color: C.brand500,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      }),
      ports: PORT_COLORS.map((color) =>
        std(color, {
          emissive: new THREE.Color(color),
          emissiveIntensity: 1,
          roughness: 0.45,
        }),
      ),
      beats: BEAT_COLORS.map(
        (color) =>
          new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.45, depthWrite: false }),
      ),
      bejoorDot: new THREE.MeshBasicMaterial({ color: C.bejoor600 }),
      bejoorBead: new THREE.MeshBasicMaterial({ color: C.bejoor500 }),
      raviDot: new THREE.MeshBasicMaterial({ color: C.ravi600 }),
      sepidarDot: new THREE.MeshBasicMaterial({ color: C.sepidar500 }),
      sepidarBead: new THREE.MeshBasicMaterial({ color: C.sepidar500, transparent: true, opacity: 0.7 }),
    };
  }, []);

  const slabMetas = useMemo(
    () =>
      [
        { color: C.brand950, radius: 1.82, baseY: -0.58 },
        { color: C.brand800, radius: 1.5, baseY: -0.34 },
        { color: C.brand600, radius: 1.18, baseY: -0.1 },
      ].map((entry) => ({
        ...entry,
        material: new THREE.MeshStandardMaterial({
          color: entry.color,
          roughness: 0.64,
          metalness: 0.08,
          transparent: true,
          opacity: 0,
        }),
      })),
    [],
  );

  // Connection line geometry: departments → core edge
  const connectionGeo = useMemo(() => {
    const positions: number[] = [];
    for (const dept of DEPTS_3D) {
      if (dept.external) continue;
      const len = Math.hypot(dept.x, dept.z) || 1;
      positions.push(dept.x, 0.1, dept.z, (dept.x / len) * 0.9, 0.18, (dept.z / len) * 0.9);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, []);

  // Dispose geometries/materials
  useEffect(
    () => () => {
      Object.values(geos).forEach((geo) => geo.dispose());
      Object.values(mats).forEach((mat) => {
        if (Array.isArray(mat)) mat.forEach((entry) => entry.dispose());
        else mat.dispose();
      });
      slabMetas.forEach((meta) => meta.material.dispose());
      connectionGeo.dispose();
      Object.values(tubeGeos).forEach((geo) => geo.dispose());
    },
    [geos, mats, slabMetas, connectionGeo, tubeGeos],
  );

  // Refs
  const deptRefs = useRef<(THREE.Group | null)[]>([]);
  const slabRefs = useRef<(THREE.Mesh | null)[]>([]);
  const portRefs = useRef<(THREE.Mesh | null)[]>([]);
  const asiyabGroupRef = useRef<THREE.Group | null>(null);
  const asiyabTileRef = useRef<THREE.Mesh | null>(null);
  const asiyabCardRef = useRef<THREE.Mesh | null>(null);
  const bejoorGroupRef = useRef<THREE.Group | null>(null);
  const bejoorGateRefs = useRef<(THREE.Mesh | null)[]>([]);
  const bejoorDotRefs = useRef<(THREE.Mesh | null)[]>([]);
  const bejoorBeadRefs = useRef<(THREE.Mesh | null)[]>([]);
  const raviGroupRef = useRef<THREE.Group | null>(null);
  const raviPanelRef = useRef<THREE.Group | null>(null);
  const raviBarRefs = useRef<(THREE.Mesh | null)[]>([]);
  const raviQuestionRef = useRef<THREE.Mesh | null>(null);
  const sepidarGroupRef = useRef<THREE.Group | null>(null);
  const sepidarPulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const sepidarBeadRefs = useRef<(THREE.Mesh | null)[]>([]);
  const orbitRef = useRef<THREE.Group | null>(null);
  const beatRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Precompute static positions
  const bejoorGatePositions = useMemo(() => BEJOOR_GATE_TS.map((t) => bejoorWorldPoint(t)), []);
  const bejoorBeadPositions = useMemo(
    () => Array.from({ length: 9 }, (_, i) => bejoorWorldPoint((i + 1) / 10)),
    [],
  );
  const sepidarBeadPositions = useMemo(
    () => SEPIDAR_BEAD_TS.map((t) => sepidarWorldPoint(t)),
    [],
  );
  const orbitBeatPositions = useMemo(
    () => [
      [ASIYAB_POS.x * 0.9, 0.2, ASIYAB_POS.z * 0.9],
      [EXTERNAL_POS.x * 0.78, 0.2, EXTERNAL_POS.z * 0.78],
      [RAVI_PANEL_POS.x * 0.82, 0.2, RAVI_PANEL_POS.z * 0.82],
      [SEPIDAR_POS.x * 0.82, 0.2, SEPIDAR_POS.z * 0.82],
    ] as const,
    [],
  );

  // Progress subscription → invalidate demand rendering
  useEffect(() => {
    targetRef.current = storyProgressStore.get();
    dampedRef.current = targetRef.current;
    invalidate();
    return storyProgressStore.subscribe((progress) => {
      targetRef.current = progress;
      invalidate();
    });
  }, [invalidate]);

  useFrame((_, delta) => {
    const target = targetRef.current;
    const damped = THREE.MathUtils.damp(dampedRef.current, target, 5, Math.min(delta, 0.05));
    dampedRef.current = damped;

    const c = clamp(damped) * 8;
    const local = (index: number) => clamp(c - index);
    const e = (value: number) => smoothstep(0, 1, value);

    const spread = e(local(1)) * (1 - e(local(2)));
    const infra = e(local(2));
    const l4 = local(3);
    const l5 = local(4);
    const l6 = local(5);
    const l7 = local(6);
    const l8 = local(7);
    const revealA = e(clamp(l4 * 1.5));
    const revealB = e(clamp(l5 * 1.5));
    const revealR = e(clamp(l6 * 1.5));
    const revealS = e(clamp(l7 * 1.5));
    const eco = e(l8);
    const reveals = [revealA, revealB, revealR, revealS];

    // Departments spread in the problem scene
    const spreadDist = 0.34 * spread;
    deptRefs.current.forEach((group, index) => {
      if (!group) return;
      const dept = DEPTS_3D[index];
      group.position.x = dept.x + dept.dx * spreadDist;
      group.position.z = dept.z + dept.dz * spreadDist;
    });
    mats.connections.opacity = 0.08 + (1 - spread) * 0.36;

    // Foundation slabs (scene 3)
    slabRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const meta = slabMetas[index];
      const value = e(clamp(infra * 1.6 - index * 0.22));
      mesh.visible = value > 0.015;
      meta.material.opacity = value * 0.97;
      mesh.position.y = meta.baseY - (1 - value) * 0.55;
      mesh.scale.set(meta.radius * (0.94 + value * 0.06), 1, meta.radius * (0.94 + value * 0.06));
    });
    mats.coreCenter.emissiveIntensity = 0.3 + infra * 0.4 + eco * 0.25;

    // Core module ports
    portRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      mesh.scale.setScalar(0.06 + reveals[index] * 0.026);
      mats.ports[index].emissiveIntensity = 0.25 + reveals[index] * 1.6;
    });

    // Module connector paths
    mats.asiyabTube.opacity = revealA * e(clamp(l4 / 0.34)) * 0.85;
    mats.bejoorTube.opacity = revealB * e(clamp(l5 / 0.42)) * 0.8;
    mats.sepidarTube.opacity = revealS * e(clamp(l7 / 0.4)) * 0.8;

    // ---------- Asiyab (scene 4) ----------
    if (asiyabGroupRef.current) {
      const g = asiyabGroupRef.current;
      g.visible = revealA > 0.015;
      g.position.y = (1 - revealA) * -0.32;
      g.scale.setScalar(0.72 + 0.28 * revealA);
    }
    const travel = clamp((l4 - 0.24) / 0.44);
    if (asiyabTileRef.current) {
      const tile = asiyabTileRef.current;
      const [tx, ty, tz] = asiyabWorldPoint(travel);
      tile.position.set(tx, ty, tz);
      tile.rotation.y = Math.PI / 4;
      tile.visible = l4 > 0.2 && l4 < 0.92;
      tile.scale.set(0.2, 0.03, 0.26);
    }
    if (asiyabCardRef.current) {
      const cardReveal = e(clamp((l4 - 0.58) / 0.25));
      const card = asiyabCardRef.current;
      card.visible = cardReveal > 0.02;
      card.scale.set(0.26 * cardReveal + 0.001, 0.028, 0.18 * cardReveal + 0.001);
    }

    // ---------- Bejoor (scene 5) ----------
    if (bejoorGroupRef.current) {
      bejoorGroupRef.current.visible = revealB > 0.015;
    }
    bejoorGateRefs.current.forEach((gate, index) => {
      if (!gate) return;
      const value = e(clamp((l5 - (0.12 + index * 0.11)) / 0.2));
      gate.visible = value > 0.02;
      gate.scale.set(0.001 + value * 0.22, 0.001 + value * 0.09, 0.001 + value * 0.11);
    });
    bejoorDotRefs.current.forEach((dot, index) => {
      if (!dot) return;
      const visible = l5 > 0.14;
      dot.visible = visible;
      if (visible) {
        const t = (l5 * 1.5 + index * 0.5) % 1;
        const [x, y, z] = bejoorWorldPoint(t);
        dot.position.set(x, y, z);
      }
    });
    const bejoorDraw = e(clamp(l5 / 0.42));
    bejoorBeadRefs.current.forEach((bead, index) => {
      if (!bead) return;
      const threshold = (index + 1) / 11;
      const value = e(clamp((bejoorDraw - threshold) * 6));
      bead.visible = value > 0.02;
      bead.scale.setScalar(0.022 + value * 0.026);
    });

    // ---------- Ravi (scene 6) ----------
    if (raviGroupRef.current) {
      raviGroupRef.current.visible = revealR > 0.015;
    }
    const panelReveal = e(clamp((l6 - 0.3) / 0.3));
    if (raviPanelRef.current) {
      const panel = raviPanelRef.current;
      panel.visible = panelReveal > 0.02;
      panel.position.y = 1.28 - (1 - panelReveal) * 0.3;
      panel.scale.setScalar(0.8 + 0.2 * panelReveal);
    }
    const barRatio = smoothstep(0.42, 0.82, l6);
    const barHeights = [0.22, 0.36, 0.28];
    raviBarRefs.current.forEach((bar, index) => {
      if (!bar) return;
      const h = Math.max(0.002, barHeights[index] * barRatio);
      bar.scale.y = h;
      bar.position.y = -0.24 + h / 2;
    });
    const questionReveal =
      e(clamp((l6 - 0.08) / 0.22)) * (1 - e(clamp((l6 - 0.62) / 0.2)));
    if (raviQuestionRef.current) {
      const bubble = raviQuestionRef.current;
      bubble.visible = questionReveal > 0.02;
      const t = clamp((l6 - 0.1) / 0.48);
      const [x, y, z] = raviWorldPoint(t);
      bubble.position.set(x, y, z);
      bubble.rotation.y = Math.PI / 4;
      bubble.scale.set(0.24, 0.16, 0.06).multiplyScalar(0.6 + questionReveal * 0.4);
    }

    // ---------- Sepidar (scene 7) ----------
    const terminalReveal = e(clamp((l7 - 0.34) / 0.3));
    if (sepidarGroupRef.current) {
      const g = sepidarGroupRef.current;
      g.visible = terminalReveal > 0.02;
      g.position.y = (1 - terminalReveal) * -0.28;
      g.scale.setScalar(0.82 + 0.28 * terminalReveal);
    }
    const bridgeDraw = e(clamp(l7 / 0.4));
    sepidarBeadRefs.current.forEach((bead, index) => {
      if (!bead) return;
      const threshold = (index + 1) / (SEPIDAR_BEAD_TS.length + 2);
      const value = e(clamp((bridgeDraw - threshold) * 6));
      bead.visible = value > 0.02;
      bead.scale.setScalar(0.022 + value * 0.026);
    });
    sepidarPulseRefs.current.forEach((pulse, index) => {
      if (!pulse) return;
      pulse.visible = l7 > 0.2;
      if (l7 > 0.2) {
        const t = (0.35 + index * 0.32 + ((l7 * 0.5) % 0.5)) % 1;
        const [x, y, z] = sepidarWorldPoint(t);
        pulse.position.set(x, y, z);
      }
    });

    // ---------- Unified ecosystem (scene 8) ----------
    if (orbitRef.current) {
      orbitRef.current.visible = eco > 0.015;
      orbitRef.current.scale.setScalar(0.92 + 0.08 * eco);
    }
    mats.orbit.opacity = eco * 0.34;
    mats.orbitInner.opacity = eco * 0.2;
    beatRefs.current.forEach((beat, index) => {
      if (!beat) return;
      const center = 0.5 + index * 0.075;
      const value = clamp(1 - Math.abs(l8 - center) / 0.085);
      beat.scale.setScalar(0.055 + value * 0.06);
      mats.beats[index].opacity = 0.25 + value * 0.75;
    });

    if (Math.abs(target - damped) > 0.0004) invalidate();
  });

  return (
    <group>
      {/* ------------- module connectors ------------- */}
      <mesh geometry={tubeGeos.asiyab} material={mats.asiyabTube} />
      <mesh geometry={tubeGeos.bejoor} material={mats.bejoorTube} />
      <mesh geometry={tubeGeos.sepidar} material={mats.sepidarTube} />

      {/* ------------- departments & labels ------------- */}
      {DEPTS_3D.map((dept, index) => (
        <group
          key={dept.id}
          ref={(node) => {
            deptRefs.current[index] = node;
          }}
          position={[dept.x, 0, dept.z]}
        >
          <mesh
            geometry={geos.shadowDisc}
            material={mats.shadow}
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -0.02, 0]}
            scale={[0.64, 0.64, 1]}
          />
          <mesh
            geometry={dept.external ? geos.externalPlatform : geos.platform}
            material={dept.external ? mats.external : mats.dept}
            scale={[1, 1, 1]}
          />
          {dept.external ? (
            <mesh geometry={geos.sphere} material={mats.externalDot} position={[0, 0.28, 0]} scale={0.07} />
          ) : (
            <mesh
              geometry={geos.box}
              material={mats.deptGlyph}
              position={[0, 0.13, 0]}
              scale={[0.3, 0.075, 0.3]}
              rotation={[0, Math.PI / 4, 0]}
            />
          )}
          <LabelSprite
            text={dept.label}
            position={[0, dept.external ? 0.62 : 0.55, 0.12]}
            scale={dept.external ? [1.6, 0.45, 1] : [1.35, 0.38, 1]}
          />
        </group>
      ))}

      {/* ------------- base connections ------------- */}
      <lineSegments geometry={connectionGeo} material={mats.connections} />

      {/* ------------- infrastructure slabs (scene 3) ------------- */}
      {slabMetas.map((meta, index) => (
        <mesh
          key={index}
          ref={(node) => {
            slabRefs.current[index] = node;
          }}
          geometry={geos.slab}
          material={meta.material}
          position={[0, meta.baseY, 0]}
          scale={[meta.radius, 1, meta.radius]}
        />
      ))}

      {/* ------------- core pedestal ------------- */}
      <group>
        <mesh
          geometry={geos.shadowDisc}
          material={mats.shadow}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.015, 0]}
          scale={[1.28, 1.28, 1]}
        />
        <mesh geometry={geos.coreBase} material={mats.coreBase} position={[0, 0.35, 0]} />
        <mesh geometry={geos.coreTop} material={mats.coreTop} position={[0, 0.67, 0]} />
        <mesh geometry={geos.coreCenter} material={mats.coreCenter} position={[0, 0.74, 0]} />
        <mesh geometry={geos.coreGlow} material={mats.coreGlow} position={[0, 0.79, 0]} />
        {(
          [
            [-0.5, 0],
            [0, -0.5],
            [0.5, 0],
            [0, 0.5],
          ] as const
        ).map(([px, pz], index) => (
          <mesh
            key={index}
            ref={(node) => {
              portRefs.current[index] = node;
            }}
            geometry={geos.sphere}
            material={mats.ports[index]}
            position={[px, 0.75, pz]}
            scale={0.06}
          />
        ))}
        <LabelSprite text="تترا" position={[0, 1.22, 0.1]} scale={[1.05, 0.32, 1]} />
      </group>

      {/* ------------- Asiyab station (scene 4) ------------- */}
      <group ref={asiyabGroupRef} position={[ASIYAB_POS.x, 0, ASIYAB_POS.z]}>
        <mesh
          geometry={geos.platform}
          material={mats.asiyabPlatform}
          position={[0, 0.07, 0]}
          scale={[0.82, 0.9, 0.82]}
        />
        <mesh
          geometry={geos.box}
          material={mats.asiyabAccent}
          position={[0, 0.28, 0]}
          scale={[0.3, 0.22, 0.18]}
          rotation={[0, Math.PI / 4, 0]}
        />
        <mesh
          geometry={geos.box}
          material={mats.asiyabSoft}
          position={[0, 0.4, 0]}
          scale={[0.35, 0.04, 0.22]}
          rotation={[0, Math.PI / 4, 0]}
        />
      </group>
      <mesh
        ref={asiyabTileRef}
        geometry={geos.box}
        material={mats.asiyabSheet}
      />
      <mesh
        ref={asiyabCardRef}
        geometry={geos.box}
        material={mats.asiyabSoft}
        position={[ASIYAB_POS.x - 0.48, 0.36, ASIYAB_POS.z + 0.18]}
        rotation={[0, Math.PI / 4, 0]}
      />

      {/* ------------- Bejoor stream (scene 5) ------------- */}
      <group ref={bejoorGroupRef}>
        {bejoorGatePositions.map(([x, y, z], index) => (
          <mesh
            key={index}
            ref={(node) => {
              bejoorGateRefs.current[index] = node;
            }}
            geometry={geos.box}
            material={mats.bejoorAccent}
            position={[x, y, z]}
            scale={[0.22, 0.09, 0.11]}
            rotation={[0, Math.PI / 4, 0]}
          />
        ))}
        {bejoorBeadPositions.map(([x, y, z], index) => (
          <mesh
            key={`bead-${index}`}
            ref={(node) => {
              bejoorBeadRefs.current[index] = node;
            }}
            geometry={geos.sphere}
            material={mats.bejoorBead}
            position={[x, y, z]}
            scale={0.02}
          />
        ))}
        {[0, 1].map((index) => (
          <mesh
            key={`dot-${index}`}
            ref={(node) => {
              bejoorDotRefs.current[index] = node;
            }}
            geometry={geos.sphere}
            material={mats.bejoorDot}
            scale={0.05}
          />
        ))}
      </group>

      {/* ------------- Ravi analysis (scene 6) ------------- */}
      <group ref={raviGroupRef}>
        <group
          ref={raviPanelRef}
          position={[RAVI_PANEL_POS.x, 1.28, RAVI_PANEL_POS.z]}
          rotation={[-0.22, Math.PI / 4, 0]}
        >
          <mesh geometry={geos.box} material={mats.raviPanel} scale={[1.1, 0.76, 0.055]} />
          <mesh geometry={geos.box} material={mats.raviFrame} position={[0, 0, -0.035]} scale={[1.16, 0.82, 0.03]} />
          <mesh geometry={geos.box} material={mats.raviCard} position={[-0.3, 0.22, 0.035]} scale={[0.34, 0.12, 0.02]} />
          {[0, 1, 2].map((index) => (
            <mesh
              key={index}
              ref={(node) => {
                raviBarRefs.current[index] = node;
              }}
              geometry={geos.box}
              material={index === 1 ? mats.raviBar : mats.raviBarAlt}
              position={[-0.24 + index * 0.24, -0.14, 0.04]}
              scale={[0.14, 0.02, 0.03]}
            />
          ))}
        </group>
      </group>
      <mesh
        ref={raviQuestionRef}
        geometry={geos.box}
        material={mats.raviDot}
      />

      {/* ------------- Sepidar bridge & terminal (scene 7) ------------- */}
      {sepidarBeadPositions.map(([x, y, z], index) => (
        <mesh
          key={`sep-bead-${index}`}
          ref={(node) => {
            sepidarBeadRefs.current[index] = node;
          }}
          geometry={geos.sphere}
          material={mats.sepidarBead}
          position={[x, y, z]}
          scale={0.02}
        />
      ))}
      {[0, 1].map((index) => (
        <mesh
          key={`sep-pulse-${index}`}
          ref={(node) => {
            sepidarPulseRefs.current[index] = node;
          }}
          geometry={geos.sphere}
          material={mats.sepidarDot}
          scale={0.055}
        />
      ))}
      <group ref={sepidarGroupRef} position={[SEPIDAR_POS.x, 0, SEPIDAR_POS.z]}>
        <mesh
          geometry={geos.platform}
          material={mats.sepidarPlatform}
          position={[0, 0.07, 0]}
          scale={[0.85, 0.9, 0.85]}
        />
        <mesh
          geometry={geos.box}
          material={mats.sepidarCard}
          position={[0, 0.36, 0]}
          scale={[0.3, 0.42, 0.06]}
          rotation={[-0.18, Math.PI / 4, 0]}
        />
        <mesh
          geometry={geos.box}
          material={mats.sepidarAccent}
          position={[0, 0.58, 0]}
          scale={[0.32, 0.05, 0.1]}
          rotation={[-0.18, Math.PI / 4, 0]}
        />
        <mesh
          geometry={geos.sphere}
          material={mats.sepidarAccent}
          position={[0.05, 0.34, 0.2]}
          scale={0.095}
        />
        <LabelSprite text="دستیار سپیدار" position={[0, 0.72, 0.15]} scale={[1.7, 0.46, 1]} />
      </group>

      {/* ------------- Unified ecosystem orbit (scene 8) ------------- */}
      <group ref={orbitRef}>
        <mesh
          geometry={geos.ring}
          material={mats.orbit}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0.1, 0]}
        />
        <mesh
          geometry={geos.ringInner}
          material={mats.orbitInner}
          rotation={[Math.PI / 2, 0, 0]}
          position={[0, 0.08, 0]}
        />
        {orbitBeatPositions.map(([x, y, z], index) => (
          <mesh
            key={`beat-${index}`}
            ref={(node) => {
              beatRefs.current[index] = node;
            }}
            geometry={geos.sphere}
            material={mats.beats[index]}
            position={[x, y, z]}
            scale={0.07}
          />
        ))}
      </group>
    </group>
  );
}
