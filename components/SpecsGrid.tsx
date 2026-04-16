"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const SPECS = [
  { value: "12 km",  label: "Operational Range",   icon: "📡" },
  { value: "16 kg",  label: "Max Payload",          icon: "⚖️" },
  { value: "38 min", label: "Flight Endurance",     icon: "⏱" },
  { value: "48 MP",  label: "Camera Resolution",    icon: "📷" },
  { value: "IP67",   label: "Ingress Protection",   icon: "🛡" },
  { value: "12 m",   label: "Spray Swath Width",    icon: "💧" },
];

export default function SpecsGrid() {
  const gridRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    cardsRef.current.forEach((card, i) => {
      if (!card) return;
      gsap.fromTo(
        card,
        { opacity: 0, y: 36, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          ease: "power2.out",
          delay: i * 0.08,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            once: true,
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section
      id="specs"
      className="bg-[#111111] border-y border-[#2A2A2A] py-24"
      aria-label="DHMR-3200 technical specifications"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-14 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#F97316]" />
            <span className="text-[#F97316] text-xs font-semibold uppercase tracking-[0.2em]">
              By the numbers
            </span>
            <div className="h-px w-8 bg-[#F97316]" />
          </div>
          <h2 className="text-4xl font-bold text-white">
            Performance that speaks for itself.
          </h2>
          <p className="text-[#A3A3A3] mt-3 text-base max-w-lg mx-auto leading-relaxed">
            Every metric of the DHMR-3200 is optimised for real-world
            agricultural deployment — not just benchmarks.
          </p>
        </div>

        {/* 6-column stat grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {SPECS.map((spec, i) => (
            <div
              key={spec.label}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="
                relative flex flex-col items-center justify-center text-center
                rounded-2xl border border-[#2A2A2A] bg-[#161616] p-6
                hover:border-[#F97316]/40 hover:bg-[#1C1C1C]
                transition-all duration-300 group
              "
            >
              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                   style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(249,115,22,0.06) 0%, transparent 70%)" }} />

              {/* Icon */}
              <span className="text-2xl mb-3" aria-hidden>{spec.icon}</span>

              {/* Value */}
              <div className="text-[40px] font-bold leading-none text-[#F97316] mb-2">
                {spec.value}
              </div>

              {/* Label */}
              <p className="text-[13px] text-[#A3A3A3] leading-snug font-medium">
                {spec.label}
              </p>
            </div>
          ))}
        </div>

        {/* Sub-bar: extra mention items */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-[#2A2A2A]">
          {[
            "8× Ceramic nozzles",
            "50 Hz LiDAR terrain-following",
            "3-axis gimbal stabilisation",
            "Hot-swap battery < 60 s",
            "RTK GPS ±2 cm",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
              <span className="text-[13px] text-[#A3A3A3]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
