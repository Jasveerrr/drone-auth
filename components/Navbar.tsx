"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { isAuthenticated, logout, getUser, type DroneUser } from "@/lib/auth";

/* ─── Nav items ────────────────────────────────────── */
const navItems = [
  { name: "Controller", href: "/controller" },
  { name: "Routes",     href: "/routes" },
  { name: "All Drones", href: "/drones" },
  { name: "Map",        href: "/map" },
];

/* ─── Icon Button ─────────────────────────────────── */
function IconBtn({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <button
      aria-label={label}
      onClick={onClick}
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

/* ─── Profile dropdown ────────────────────────────── */
function ProfileDropdown({
  user,
  onLogout,
}: {
  user: DroneUser | null;
  onLogout: () => void;
}) {
  const initials = user?.name
    ? user.name.split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2)
    : "?";

  return (
    <div
      style={{
        position: "absolute",
        top: "calc(100% + 10px)",
        right: 0,
        background: "#ffffff",
        border: "1px solid #E8E8E8",
        borderRadius: 14,
        boxShadow: "0 8px 40px rgba(0,0,0,0.13)",
        minWidth: 220,
        zIndex: 200,
        overflow: "hidden",
        animation: "ddProfileIn 0.18s ease",
      }}
    >
      {/* Avatar + Name */}
      <div style={{ padding: "16px 16px 12px", borderBottom: "1px solid #F4F4F4" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: "50%",
            background: "#111111", color: "#ffffff",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 13, fontWeight: 700, flexShrink: 0,
          }}>
            {initials}
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#111", margin: 0, lineHeight: 1.3 }}>
              {user?.name || "User"}
            </p>
            <p style={{ fontSize: 11, color: "#888", margin: 0, lineHeight: 1.4 }}>
              {user?.email || "—"}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            { icon: "💰", label: "Balance", value: `₹${user?.balance?.toLocaleString("en-IN") ?? 0}` },
            { icon: "📦", label: "Orders",  value: String(user?.orders ?? 0) },
          ].map((s) => (
            <div key={s.label} style={{ background: "#F7F7F7", borderRadius: 8, padding: "8px 10px" }}>
              <p style={{ fontSize: 10, color: "#999", margin: "0 0 2px", fontWeight: 500 }}>{s.icon} {s.label}</p>
              <p style={{ fontSize: 14, color: "#111", margin: 0, fontWeight: 700 }}>{s.value}</p>
            </div>
          ))}
        </div>

        {user?.phone && (
          <p style={{ fontSize: 11, color: "#888", margin: "10px 0 0", display: "flex", alignItems: "center", gap: 4 }}>
            <span>📞</span> {user.phone}
          </p>
        )}
      </div>

      {/* Logout */}
      <button
        onClick={onLogout}
        style={{
          width: "100%",
          padding: "11px 16px",
          background: "transparent",
          border: "none",
          textAlign: "left",
          fontSize: 13,
          fontWeight: 500,
          color: "#cc3333",
          cursor: "pointer",
          fontFamily: "inherit",
          display: "flex",
          alignItems: "center",
          gap: 8,
          transition: "background 0.12s",
        }}
        onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = "#FFF5F5")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = "transparent")}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
        </svg>
        Log out
      </button>
    </div>
  );
}

/* ─── MAIN NAVBAR ─────────────────────────────────── */
export default function Navbar() {
  const pathname = usePathname();
  const router   = useRouter();

  const [scrolled,     setScrolled]     = useState(false);
  const [loggedIn,     setLoggedIn]     = useState(false);
  const [user,         setUserState]    = useState<DroneUser | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  /* ── scroll listener ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── auth state — client-only ── */
  useEffect(() => {
    const authed = isAuthenticated();
    setLoggedIn(authed);
    setUserState(authed ? getUser() : null);
  }, [pathname]); // re-check on route change

  /* ── close dropdown on outside click ── */
  useEffect(() => {
    if (!dropdownOpen) return;
    const handler = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [dropdownOpen]);

  const handleGetQuote = () => {
    if (isAuthenticated()) {
      router.push("/get-quote");
    } else {
      router.push("/auth");
    }
  };

  const handleProfileClick = () => {
    if (!loggedIn) {
      router.push("/auth");
    } else {
      setDropdownOpen((o) => !o);
    }
  };

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    setUserState(null);
    setDropdownOpen(false);
    router.push("/auth");
  };

  return (
    <>
      {/* Keyframe styles */}
      <style>{`
        @keyframes ddFadeIn {
          from { opacity: 0; transform: translateX(-50%) translateY(5px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes ddProfileIn {
          from { opacity: 0; transform: translateY(4px); }
          to   { opacity: 1; transform: translateY(0); }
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
            style={{ textDecoration: "none", flexShrink: 0, marginRight: 40 }}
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
            <button
              onClick={handleGetQuote}
              style={{
                padding: "8px 18px",
                borderRadius: 9999,
                background: "#ffffff",
                color: "#111111",
                fontSize: 13,
                fontWeight: 550,
                border: "1.5px solid #DDDDDD",
                boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                transition: "background 0.15s, box-shadow 0.15s",
                whiteSpace: "nowrap",
                cursor: "pointer",
                fontFamily: "inherit",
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
            </button>

            {/* Search */}
            <IconBtn label="Search">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </IconBtn>

            {/* Profile — logged-in shows green dot, click → dropdown or /auth */}
            <div ref={profileRef} style={{ position: "relative" }}>
              <button
                aria-label="Account"
                onClick={handleProfileClick}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: loggedIn ? "2px solid #111111" : "none",
                  background: loggedIn ? "#111111" : "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: loggedIn ? "#ffffff" : "#555555",
                  transition: "background 0.15s, color 0.15s, border 0.15s",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  if (!loggedIn) {
                    (e.currentTarget as HTMLElement).style.background = "#F0F0F0";
                    (e.currentTarget as HTMLElement).style.color = "#111111";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loggedIn) {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                    (e.currentTarget as HTMLElement).style.color = "#555555";
                  }
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                </svg>
                {/* Green online dot */}
                {loggedIn && (
                  <span style={{
                    position: "absolute",
                    bottom: 1,
                    right: 1,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#22c55e",
                    border: "2px solid #ffffff",
                  }} />
                )}
              </button>

              {/* Dropdown */}
              {dropdownOpen && loggedIn && (
                <ProfileDropdown user={user} onLogout={handleLogout} />
              )}
            </div>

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
