"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Suspense, useRef } from "react";

function DroneModel() {
  const ref = useRef<any>(null);
  const { scene } = useGLTF("/output.glb");

  useFrame((state) => {
    if (!ref.current) return;

    const t = state.clock.elapsedTime;

    // ✅ SMALL controlled movement (visible rahega)
    ref.current.position.x = Math.sin(t * 0.5) * 0.8;
    ref.current.position.z = Math.cos(t * 0.5) * 0.8;

    // ✅ floating
    ref.current.position.y = Math.sin(t * 2) * 0.2;

    // ✅ rotation (realistic)
    ref.current.rotation.y += 0.01;

    // ✅ tilt
    ref.current.rotation.z = Math.sin(t * 0.5) * 0.1;
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={2}   // 🔥 FIXED (8 → 2)
      position={[0, 0, 0]}
    />
  );
}

export default function DroneScene() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,              // 🔥 ALWAYS behind UI
        pointerEvents: "none",   // 🔥 UI clickable rahe
      }}
    >
      <Canvas
        camera={{ position: [0, 2, 10], fov: 60 }}
        dpr={[1, 2]}
      >
        {/* 🔥 DARK BACKGROUND */}
        <color attach="background" args={["#050505"]} />

        {/* 🔥 SOFT LIGHTING */}
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/* 🔥 DRONE */}
        <Suspense fallback={null}>
          <DroneModel />
        </Suspense>
      </Canvas>

      {/* 🔥 GRADIENT OVERLAY (VERY IMPORTANT FOR UI VISIBILITY) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.3), rgba(0,0,0,0.9))",
        }}
      />
    </div>
  );
}