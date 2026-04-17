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

    // 🔥 forward movement (main flying motion)
    ref.current.position.x = Math.sin(t * 0.5) * 3;
    ref.current.position.z = Math.cos(t * 0.5) * 3;

    // slight up-down (air feel)
    ref.current.position.y = Math.sin(t * 2) * 0.3;

    // 🔥 direction face (VERY IMPORTANT)
    ref.current.lookAt(0, 0, 0);

    // 🔥 tilt (banking effect like real drone)
    ref.current.rotation.z = Math.sin(t * 0.5) * 0.2;
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={0.009}   // 🔥 adjust if not visible
      position={[0, -1, 0]}
    />
  );
}

export default function DroneScene() {
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <Canvas camera={{ position: [0, 1.5, 6], fov: 60 }}>
        <color attach="background" args={["black"]} />

        {/* LIGHTS (VERY IMPORTANT) */}
        <ambientLight intensity={1.5} />
        <directionalLight position={[3, 3, 3]} />

        <Suspense fallback={null}>
          <DroneModel />
        </Suspense>
      </Canvas>
    </div>
  );
}