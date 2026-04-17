"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/* ─── Nav items ────────────────────────────────────── */
const navItems = [
  { name: "Controller", href: "/controller" },
  { name: "Routes",     href: "/routes" },
  { name: "All Drones", href: "/drones" },
  { name: "Map",        href: "/map" },
];

/* ─── Icon Button ─────────────────────────────────── */
function IconBtn({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button
      aria-label={label}
      style={{
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: "none",
        background: "transparent",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#555555",
        transition: "background 0.15s, color 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = "#F0F0F0";
        (e.currentTarget as HTMLElement).style.color = "#111111";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = "transparent";
        (e.currentTarget as HTMLElement).style.color = "#555555";
      }}
    >
      {children}
    </button>
  );
}

/* ─── MAIN NAVBAR ─────────────────────────────────── */
export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Keyframe for dropdown animation */}
      <style>{`
        @keyframes ddFadeIn {
          from { opacity: 0; transform: translateX(-50%) translateY(5px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
      `}</style>

      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: 64,
          background: scrolled ? "rgba(255,255,255,0.96)" : "#FFFFFF",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: "1px solid #E8E8E8",
          transition: "background 0.3s, box-shadow 0.3s",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.05)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: 1400,
            margin: "0 auto",
            height: "100%",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            gap: 0,
          }}
        >
          {/* ── LEFT: Logo ──────────────────────────────── */}
          <Link
            href="/"
            style={{
              textDecoration: "none",
              flexShrink: 0,
              marginRight: 40,
            }}
          >
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#111111",
                letterSpacing: "-0.02em",
                fontFamily: "'Inter', system-ui, sans-serif",
              }}
            >
              DroneX
            </span>
          </Link>

          {/* ── CENTER: Nav links ──────────────────────── */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
            }}
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  style={{
                    fontSize: 13.5,
                    fontWeight: isActive ? 600 : 450,
                    color: isActive ? "#111111" : "#555555",
                    textDecoration: "none",
                    padding: "6px 4px",
                    borderBottom: isActive ? "2px solid #111111" : "2px solid transparent",
                    transition: "color 0.15s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#111111")}
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.color = isActive ? "#111111" : "#555555")
                  }
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* ── RIGHT: CTA + Icons ─────────────────────── */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexShrink: 0,
            }}
          >
            {/* Get a quote button */}
            <Link
              href="/get-quote"
              style={{
                padding: "8px 18px",
                borderRadius: 9999,
                background: "#ffffff",
                color: "#111111",
                fontSize: 13,
                fontWeight: 550,
                textDecoration: "none",
                border: "1.5px solid #DDDDD",
                boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                transition: "background 0.15s, box-shadow 0.15s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#F5F5F5";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.10)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.background = "#ffffff";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.07)";
              }}
            >
              Get a quote
            </Link>

            {/* Search */}
            <IconBtn label="Search">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </IconBtn>

            {/* User */}
            <IconBtn label="Account">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
              </svg>
            </IconBtn>

            {/* Cart */}
            <IconBtn label="Cart">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
              </svg>
            </IconBtn>
          </div>
        </div>
      </nav>
    </>
  );
}
