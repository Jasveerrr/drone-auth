"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect, useMemo, useCallback } from "react";
import * as THREE from "three";
import gsap from "gsap";

/* ═══════════════════════════════════════════════════════
   PARTICLE FIELD
═══════════════════════════════════════════════════════ */
function ParticleField() {
  const count = 900;
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 24;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20 - 5;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.008;
    ref.current.rotation.x = state.clock.elapsedTime * 0.003;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#ffffff"
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

/* ═══════════════════════════════════════════════════════
   ORANGE ACCENT GLOW PLANE (behind drone)
═══════════════════════════════════════════════════════ */
function AccentGlow() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = 0.04 + Math.sin(state.clock.elapsedTime * 0.8) * 0.02;
  });
  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <circleGeometry args={[3.5, 64]} />
      <meshBasicMaterial color="#F97316" transparent opacity={0.05} />
    </mesh>
  );
}

/* ═══════════════════════════════════════════════════════
   DRONE MODEL — flies in from left
═══════════════════════════════════════════════════════ */
interface DroneModelProps {
  onArrived: () => void;
}

function DroneModel({ onArrived }: DroneModelProps) {
  const { scene } = useGLTF("/output.GLB");
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) => m.clone());
        } else {
          mesh.material = mesh.material.clone();
        }
      }
    });
    return clone;
  }, [scene]);

  const ref = useRef<THREE.Group>(null);
  const target = useRef({ x: -10, rotY: 0.6 });
  const arrived = useRef(false);

  useEffect(() => {
    const tween = gsap.to(target.current, {
      x: 0,
      rotY: 0,
      duration: 2.5,
      ease: "power2.out",
      delay: 0.4,
      onComplete: () => {
        if (!arrived.current) {
          arrived.current = true;
          onArrived();
        }
      },
    });
    return () => { tween.kill(); };
  }, [onArrived]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.x = target.current.x;
    ref.current.position.y = Math.sin(t * 1.2) * 0.1;
    ref.current.rotation.y = target.current.rotY + Math.sin(t * 0.4) * 0.06;
    ref.current.rotation.z = Math.sin(t * 0.6) * 0.02;
  });

  return (
    <primitive
      ref={ref}
      object={model}
      scale={0.009}
      position={[0, -0.6, 0]}
    />
  );
}

/* ═══════════════════════════════════════════════════════
   HERO CANVAS (inner scene)
═══════════════════════════════════════════════════════ */
function HeroScene({ onArrived }: { onArrived: () => void }) {
  return (
    <>
      <color attach="background" args={["#0D0D0D"]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[6, 8, 4]} intensity={2.2} color="#ffffff" castShadow />
      <directionalLight position={[-4, 2, -2]} intensity={0.4} color="#F97316" />
      <pointLight position={[0, -3, 2]} intensity={0.6} color="#F97316" distance={8} />

      <Suspense fallback={null}>
        <DroneModel onArrived={onArrived} />
        <Environment preset="night" />
      </Suspense>

      <ParticleField />
      <AccentGlow />
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   HERO OVERLAY (HTML layer on top of canvas)
═══════════════════════════════════════════════════════ */
interface OverlayProps {
  visible: boolean;
}

function HeroOverlay({ visible }: OverlayProps) {
  const base = "transition-all duration-700 ease-out";
  const show = "opacity-100 translate-y-0";
  const hide = "opacity-0 translate-y-4";

  return (
    <div className="absolute inset-0 pointer-events-none select-none" style={{ pointerEvents: "none" }}>
      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, transparent 30%, rgba(13,13,13,0.8) 100%)",
        }}
      />

      {/* Bottom gradient */}
      <div
        className="absolute bottom-0 left-0 right-0 h-48"
        style={{
          background:
            "linear-gradient(to top, #0D0D0D 0%, transparent 100%)",
        }}
      />

      {/* ── Center-bottom: Model name ───────────────── */}
      <div
        className={`absolute bottom-24 left-1/2 -translate-x-1/2 text-center ${base} ${visible ? show : hide}`}
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="h-px w-12 bg-[#F97316]" />
          <span className="text-[#F97316] text-xs font-semibold uppercase tracking-[0.2em]">
            AG.Drone
          </span>
          <div className="h-px w-12 bg-[#F97316]" />
        </div>
        <h1 className="text-[72px] font-bold leading-none tracking-tight text-white">
          F450 Quadcopter X
        </h1>
        <p className="text-[#A3A3A3] text-xl mt-3 font-light tracking-wide">
          Agricultural Precision Drone
        </p>
        <p className="text-[#A3A3A3] text-sm mt-2 max-w-sm mx-auto leading-relaxed">
          Spray 50–500µm droplets across 12-meter swaths.<br />
          Autonomous, accurate, unstoppable.
        </p>
      </div>

      {/* ── Bottom-right: Scroll indicator ─────────── */}
      <div
        className={`absolute bottom-8 right-8 flex flex-col items-center gap-2 cursor-pointer ${base} ${visible ? "opacity-100" : "opacity-0"
          } delay-200`}
        style={{ pointerEvents: "auto" }}   // ← ADD THIS
        onClick={() => {
          document.getElementById("parts")?.scrollIntoView({ behavior: "smooth" });
        }}
        role="button"
        aria-label="Scroll to components"
      >
        <span className="text-[10px] text-[#A3A3A3] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <div className="animate-chevron">
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" aria-hidden>
            <path d="M1 1L8 8L15 1" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* ── Top-left: Orange tag line ───────────────── */}
      <div
        className={`absolute top-20 left-8 ${base} ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
          } delay-300`}
      >
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
          <span className="text-[11px] text-[#F97316] uppercase tracking-[0.2em] font-medium">
            Next-gen precision
          </span>
        </div>
        <p className="text-[#A3A3A3] text-xs max-w-[180px] leading-relaxed">
          Autonomous field mapping &amp; variable-rate spraying in one platform.
        </p>
      </div>

      {/* ── Top-right: Spec snippets ────────────────── */}
      <div
        className={`absolute top-20 right-8 text-right ${base} ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          } delay-300`}
      >
        {[
          ["Range", "12 km"],
          ["Payload", "16 kg"],
          ["IP Rating", "IP67"],
        ].map(([label, val]) => (
          <div key={label} className="mb-2">
            <span className="text-[11px] text-[#A3A3A3] uppercase tracking-wider">
              {label}
            </span>
            <div className="text-base font-bold text-[#F97316]">{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   LOADING SKELETON
═══════════════════════════════════════════════════════ */
function HeroSkeleton() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0D0D0D]">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-full border-2 border-[#F97316] border-t-transparent animate-spin"
          aria-label="Loading 3D scene"
        />
        <span className="text-[#A3A3A3] text-sm tracking-widest uppercase">
          Initialising
        </span>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   EXPORT — HERO SECTION
═══════════════════════════════════════════════════════ */
export default function HeroSection() {
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);

  const handleArrived = useCallback(() => {
    setOverlayVisible(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden"
      aria-label="DHMR-3200 drone hero"
    >
      {/* Skeleton shown until canvas mounts */}
      {!canvasReady && <HeroSkeleton />}

      <Canvas
        camera={{ position: [0, 1.2, 6], fov: 48 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
        onCreated={() => setCanvasReady(true)}
        style={{ width: "100%", height: "100%" }}
      >
        <HeroScene onArrived={handleArrived} />
      </Canvas>

      <HeroOverlay visible={overlayVisible} />
    </section>
  );
}

// Preload the model
useGLTF.preload("/output.GLB");
