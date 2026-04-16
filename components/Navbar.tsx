"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Overview",   href: "/" },
  { label: "Controller", href: "/controller" },
  { label: "Routes",     href: "#routes" },
  { label: "All Drones", href: "#drones" },
  { label: "Map View",   href: "#map" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-6 border-b border-[#2A2A2A] bg-[#0D0D0D]/90 backdrop-blur-md">
      {/* ── Logo ──────────────────────────────────────── */}
      <Link href="/" className="flex items-center gap-2.5 mr-10 flex-shrink-0">
        <HexLogo />
        <span className="font-bold text-[15px] text-white tracking-tight">
          AG.Drone
        </span>
      </Link>

      {/* ── Nav Links ─────────────────────────────────── */}
      <div className="flex items-center gap-7 flex-1">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`text-[13px] font-medium transition-colors duration-200 ${
              pathname === link.href
                ? "text-[#F97316]"
                : "text-[#A3A3A3] hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* ── Right badges ──────────────────────────────── */}
      <div className="flex items-center gap-3">
        <WeatherBadge />
        <StatusPill />
      </div>
    </nav>
  );
}

/* ── Sub-components ───────────────────────────────────── */

function HexLogo() {
  return (
    <svg width="26" height="30" viewBox="0 0 26 30" fill="none" aria-hidden>
      <path
        d="M13 0L26 7.5V22.5L13 30L0 22.5V7.5L13 0Z"
        fill="#F97316"
      />
      <path
        d="M13 8L8.5 16H17.5L13 8Z"
        fill="#0D0D0D"
        fillOpacity="0.9"
      />
      <rect x="11.5" y="16" width="3" height="5" rx="0.5" fill="#0D0D0D" fillOpacity="0.9" />
    </svg>
  );
}

function WeatherBadge() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161616] border border-[#2A2A2A] text-[12px] text-[#A3A3A3]">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M20 17.58A5 5 0 0018 8h-1.26A8 8 0 104 16.25" />
        <path d="M8 16h.01M8 20h.01M12 18h.01M12 22h.01M16 16h.01" />
      </svg>
      Rain&nbsp;36°C
    </div>
  );
}

function StatusPill() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#161616] border border-[#2A2A2A] text-[12px] text-white">
      <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse-dot" aria-hidden />
      Ongoing&nbsp;
      <span className="text-[#F97316] font-bold">12</span>
    </div>
  );
}
