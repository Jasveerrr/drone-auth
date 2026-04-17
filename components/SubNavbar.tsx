"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { name: "Controller", path: "/controller" },
  { name: "Routes",     path: "/routes"     },
  { name: "All Drones", path: "/drones"     },
  { name: "Map View",   path: "/map"        },
];

export default function SubNavbar() {
  const pathname = usePathname();

  return (
    <nav
      style={{
        position: "sticky",
        top: 64,
        zIndex: 90,
        width: "100%",
        height: 48,
        background: "#111111",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          height: "100%",
        }}
      >
        {NAV_ITEMS.map(({ name, path }) => {
          const active = pathname === path;
          return (
            <Link
              key={path}
              href={path}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                height: "100%",
                padding: "0 20px",
                fontSize: 13,
                fontWeight: active ? 700 : 400,
                color: active ? "#FFFFFF" : "rgba(255,255,255,0.55)",
                textDecoration: "none",
                letterSpacing: active ? "0.01em" : "normal",
                transition: "color 0.15s, font-weight 0.1s",
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                if (!active)
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.90)";
              }}
              onMouseLeave={(e) => {
                if (!active)
                  (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)";
              }}
            >
              {name}

              {/* Orange underline for active */}
              {active && (
                <span
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 12,
                    right: 12,
                    height: 2,
                    borderRadius: "2px 2px 0 0",
                    background: "#F97316",
                  }}
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
