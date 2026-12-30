"use client";

/* eslint-disable react-hooks/immutability -- Three.js camera is imperative and updated in effects by design */
import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { CAMERA } from "./scene-rig";
import { Diorama } from "./Diorama";

/** Fits the orthographic frustum to the wrapper and reports first frame readiness. */
function CameraRig({ onReady }: { onReady?: () => void }) {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const zoom = Math.min(size.width / CAMERA.fitWidth, size.height / CAMERA.fitHeight) * 0.95;
    camera.zoom = Math.max(24, zoom);
    camera.position.set(...CAMERA.position);
    camera.lookAt(...CAMERA.target);
    camera.updateProjectionMatrix();
    invalidate();
  }, [camera, size, invalidate]);

  useEffect(() => {
    invalidate();
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => onReady?.());
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [invalidate, onReady]);

  return null;
}

/**
 * Tier A — lazy-loaded R3F canvas (orthographic isometric, demand rendering).
 * No textures/models fetched from network; labels are small canvas sprites.
 */
export default function IsometricSceneCanvas({ onReady }: { onReady?: () => void }) {
  return (
    <Canvas
      orthographic
      dpr={[1, 1.75]}
      frameloop="demand"
      camera={{ position: [...CAMERA.position], zoom: 88, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <ambientLight intensity={0.95} />
      <hemisphereLight args={["#ffffff", "#d7e4f5", 0.95]} />
      <directionalLight position={[6, 10, 7]} intensity={1.45} />
      <CameraRig onReady={onReady} />
      <Diorama />
    </Canvas>
  );
}
