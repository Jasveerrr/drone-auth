"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, OrbitControls } from "@react-three/drei";
import {
  Suspense,
  useRef,
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";
import * as THREE from "three";

/* ── Part definitions ─────────────────────────────────── */
interface Part {
  id: number;
  name: string;
  shortDesc: string;
  description: string;
  specs: string[];
  meshRange: [number, number]; // fraction of total meshes to highlight
}

const PARTS: Part[] = [
  {
    id: 0,
    name: "Spray Nozzle Array",
    shortDesc: "Ultra-fine variable atomisation",
    description:
      "Eight independently controlled nozzles deliver droplets from 50–500µm at variable flow rates. Ceramic tips rated for 5,000 hours of operation. Anti-drip solenoids engage on-the-fly to prevent run-off.",
    specs: [
      "Droplet size: 50–500 µm",
      "Flow rate: 0.8–3.2 L/min per nozzle",
      "Swath width: 7–12 m adaptive",
    ],
    meshRange: [0, 0.2],
  },
  {
    id: 1,
    name: "HD Camera Module",
    shortDesc: "4K aerial vision, dual-axis gimbal",
    description:
      "A Sony IMX586 sensor sits behind a 25mm f/1.8 lens stabilised on a 3-axis gimbal. Capable of capturing 4K/60fps video and 48 MP stills for field-level NDVI analysis in real time.",
    specs: [
      "Sensor: 1/2\" Sony IMX586, 48 MP",
      "Video: 4K @ 60 fps / 2.7K @ 120 fps",
      "Gimbal: ±0.01° stabilisation",
    ],
    meshRange: [0.2, 0.4],
  },
  {
    id: 2,
    name: "LiDAR Sensor",
    shortDesc: "Terrain-following at 50 Hz",
    description:
      "A solid-state LiDAR unit scans at 50 Hz with 0.5 cm resolution to generate real-time terrain maps and maintain a precise constant height above the crop canopy — even across sloped or uneven ground.",
    specs: [
      "Range: 0.1–30 m",
      "Accuracy: ±0.5 cm",
      "Scan frequency: 50 Hz",
    ],
    meshRange: [0.4, 0.6],
  },
  {
    id: 3,
    name: "Battery Pack",
    shortDesc: "95 Wh intelligent smart-cell",
    description:
      "A 22.2 V / 43.6 Ah LiPo battery pack with active cell balancing and onboard BMS. Hot-swap capable in under 60 seconds. Delivers 38+ minutes of spray endurance at 8 m/s cruise speed.",
    specs: [
      "Capacity: 43.6 Ah / 95 Wh",
      "Charge time: 18 min (2C rapid)",
      "Flight time: 38 min (spray mode)",
    ],
    meshRange: [0.6, 0.8],
  },
  {
    id: 4,
    name: "Propulsion Arms",
    shortDesc: "Carbon-fibre folding hexagonal frame",
    description:
      "Six foldable carbon-fibre arms each carry a 28-inch coaxial motor pod. The brushless motors output 6.2 kg thrust each, providing a 3:1 thrust-to-weight ratio. Folded size fits a standard carry case.",
    specs: [
      "Motors: 6× 100 KV brushless, 6.2 kg thrust",
      "Props: 28\" CF foldable",
      "Max payload: 16 kg",
    ],
    meshRange: [0.8, 1.0],
  },
];

/* ═══════════════════════════════════════════════════════
   3D PARTS MODEL (inside Canvas, receives activePart)
═══════════════════════════════════════════════════════ */
interface PartsModelProps {
  activePart: number;
}

function PartsModel({ activePart }: PartsModelProps) {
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

  const ref       = useRef<THREE.Group>(null);
  const meshesRef = useRef<THREE.Mesh[]>([]);

  // Collect all meshes once
  useEffect(() => {
    const meshes: THREE.Mesh[] = [];
    model.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) meshes.push(child as THREE.Mesh);
    });
    meshesRef.current = meshes;
  }, [model]);

  // Apply highlight whenever activePart changes
  useEffect(() => {
    const meshes = meshesRef.current;
    if (!meshes.length) return;

    const total = meshes.length;
    meshes.forEach((mesh, i) => {
      const fraction = i / total;
      const part     = PARTS[activePart < 0 ? 0 : activePart];
      const inRange  =
        activePart < 0
          ? false
          : fraction >= part.meshRange[0] && fraction < part.meshRange[1];

      const mats = Array.isArray(mesh.material)
        ? (mesh.material as THREE.MeshStandardMaterial[])
        : [mesh.material as THREE.MeshStandardMaterial];

      mats.forEach((mat) => {
        if (!mat || !("emissive" in mat)) return;
        if (activePart < 0) {
          // No part active — restore defaults
          mat.emissive        = new THREE.Color("#000000");
          mat.emissiveIntensity = 0;
          mat.opacity         = 1;
          mat.transparent     = false;
        } else if (inRange) {
          // Highlighted part → orange emissive glow
          mat.emissive          = new THREE.Color("#F97316");
          mat.emissiveIntensity = 1.2;
          mat.opacity           = 1;
          mat.transparent       = false;
        } else {
          // Other parts → dim them
          mat.emissive          = new THREE.Color("#000000");
          mat.emissiveIntensity = 0;
          mat.opacity           = 0.15;
          mat.transparent       = true;
        }
      });
    });
  }, [activePart]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y  = Math.sin(t * 1.0) * 0.08;
    ref.current.rotation.y += 0.003;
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
   PART CARD (right-panel)
═══════════════════════════════════════════════════════ */
interface PartCardProps {
  part: Part;
  active: boolean;
  onActivate: () => void;
}

function PartCard({ part, active, onActivate }: PartCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // IntersectionObserver → activate when card enters viewport
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) onActivate(); },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [onActivate]);

  return (
    <div
      ref={cardRef}
      onClick={onActivate}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onActivate()}
      aria-pressed={active}
      className={`
        relative mb-6 rounded-2xl border cursor-pointer
        transition-all duration-500 overflow-hidden
        ${active
          ? "border-[#F97316] bg-[#1C1C1C] shadow-[0_0_32px_rgba(249,115,22,0.18)]"
          : "border-[#2A2A2A] bg-[#161616] hover:border-[#3A3A3A]"
        }
      `}
    >
      {/* Orange accent bar */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-l-2xl transition-all duration-500 ${
          active ? "bg-[#F97316]" : "bg-transparent"
        }`}
      />

      {/* Header row */}
      <div className="flex items-center justify-between p-5 pl-7">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span
              className={`text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                active ? "text-[#F97316]" : "text-[#A3A3A3]"
              }`}
            >
              Part {String(part.id + 1).padStart(2, "0")}
            </span>
          </div>
          <h3
            className={`text-lg font-bold transition-colors ${
              active ? "text-white" : "text-[#A3A3A3]"
            }`}
          >
            {part.name}
          </h3>
          <p className="text-[#A3A3A3] text-[13px] mt-0.5">{part.shortDesc}</p>
        </div>
        <div
          className={`w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
            active
              ? "border-[#F97316] bg-[#F97316]/10"
              : "border-[#2A2A2A] bg-transparent"
          }`}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden
            className={`transition-transform duration-300 ${active ? "rotate-90" : ""}`}
          >
            <path
              d="M2 6h8M6 2l4 4-4 4"
              stroke={active ? "#F97316" : "#A3A3A3"}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Expandable content */}
      <div
        className={`overflow-hidden transition-all duration-500 ${
          active ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-7 pb-6 pl-7">
          {/* Divider */}
          <div className="h-px bg-[#2A2A2A] mb-4" />

          {/* Specs */}
          <ul className="space-y-2 mb-4">
            {part.specs.map((spec) => (
              <li key={spec} className="flex items-start gap-2 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316] mt-1.5 flex-shrink-0" />
                <span className="text-[#A3A3A3]">{spec}</span>
              </li>
            ))}
          </ul>

          {/* Description */}
          <p className="text-[13px] text-[#A3A3A3] leading-relaxed">
            {part.description}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   EXPORT — PARTS EXPLODER SECTION
═══════════════════════════════════════════════════════ */
export default function PartsExploder() {
  const [activePart, setActivePart] = useState(-1);

  const handleActivate = useCallback(
    (id: number) => setActivePart(id),
    []
  );

  return (
    <section
      id="parts"
      className="relative bg-[#0D0D0D]"
      aria-label="Interactive drone parts explorer"
    >
      {/* Section header */}
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-8 bg-[#F97316]" />
          <span className="text-[#F97316] text-xs font-semibold uppercase tracking-[0.2em]">
            Precision Engineering
          </span>
        </div>
        <h2 className="text-5xl font-bold text-white">
          Built with purpose,
          <br />
          <span className="text-gradient-orange">engineered for scale.</span>
        </h2>
        <p className="text-[#A3A3A3] mt-4 max-w-xl leading-relaxed">
          Every component of the DHMR-3200 is designed to maximise uptime,
          minimise waste, and push the boundaries of autonomous precision
          agriculture.
        </p>
      </div>

      {/* Sticky layout */}
      <div className="max-w-6xl mx-auto px-6 flex gap-8 items-start pb-32">
        {/* ── Left: Sticky 3D Canvas ─────────────────── */}
        <div className="sticky top-14 w-[45%] flex-shrink-0 h-[85vh]">
          <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#2A2A2A] bg-[#111]">
            {/* Active part label overlay */}
            {activePart >= 0 && (
              <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <div className="glass-accent px-3 py-1.5 rounded-full">
                  <span className="text-[#F97316] text-[11px] font-bold uppercase tracking-wider">
                    {PARTS[activePart].name}
                  </span>
                </div>
              </div>
            )}

            {/* 3D Canvas */}
            <Canvas
              camera={{ position: [0, 1, 6], fov: 52 }}
              gl={{ antialias: true }}
              dpr={[1, 1.5]}
              style={{ width: "100%", height: "100%" }}
            >
              <color attach="background" args={["#111111"]} />
              <ambientLight intensity={0.6} />
              <directionalLight position={[5, 8, 3]} intensity={2} color="#ffffff" />
              <directionalLight position={[-3, 1, -2]} intensity={0.5} color="#F97316" />

              <Suspense fallback={null}>
                <PartsModel activePart={activePart} />
                <Environment preset="night" />
              </Suspense>

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate={activePart < 0}
                autoRotateSpeed={0.5}
                minPolarAngle={Math.PI / 4}
                maxPolarAngle={Math.PI * 0.7}
              />
            </Canvas>

            {/* Hint text */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
              <span className="text-[10px] text-[#A3A3A3] uppercase tracking-widest">
                Drag to orbit
              </span>
            </div>
          </div>
        </div>

        {/* ── Right: Scrolling Part Cards ────────────── */}
        <div className="flex-1 pt-8">
          <p className="text-[#A3A3A3] text-sm mb-8 uppercase tracking-wider font-medium">
            Scroll through components
          </p>

          {PARTS.map((part) => (
            <PartCard
              key={part.id}
              part={part}
              active={activePart === part.id}
              onActivate={() => handleActivate(part.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
