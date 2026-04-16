"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import SpecsGrid from "@/components/SpecsGrid";
import CTASection from "@/components/CTASection";

// Three.js components must be dynamically imported (no SSR)
const HeroSection = dynamic(() => import("@/components/HeroSection"), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-full bg-[#0D0D0D] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-[#F97316] border-t-transparent animate-spin" />
        <span className="text-[#A3A3A3] text-sm uppercase tracking-widest">Loading</span>
      </div>
    </div>
  ),
});

const PartsExploder = dynamic(() => import("@/components/PartsExploder"), {
  ssr: false,
});

export default function LandingPage() {
  return (
    <>
      <Navbar />

      {/* Section 1 — Cinematic hero */}
      <HeroSection />

      {/* Section 2 — Parts exploder */}
      <PartsExploder />

      {/* Section 3 — Specs grid */}
      <SpecsGrid />

      {/* Section 4 — CTA */}
      <CTASection />

      {/* Footer */}
      <footer className="bg-[#111] border-t border-[#2A2A2A] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <svg width="22" height="26" viewBox="0 0 26 30" fill="none" aria-hidden>
              <path d="M13 0L26 7.5V22.5L13 30L0 22.5V7.5L13 0Z" fill="#F97316"/>
              <path d="M13 8L8.5 16H17.5L13 8Z" fill="#0D0D0D" fillOpacity="0.9"/>
              <rect x="11.5" y="16" width="3" height="5" rx="0.5" fill="#0D0D0D" fillOpacity="0.9"/>
            </svg>
            <span className="font-bold text-sm text-white">AG.Drone</span>
          </div>
          <p className="text-[#A3A3A3] text-[13px]">
            © 2026 AG.Drone Technologies. All rights reserved.
          </p>
          <div className="flex gap-5 text-[13px] text-[#A3A3A3]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </>
  );
}
