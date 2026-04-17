"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface RouteData {
  id: string;
  date: string;
  area: number;
  cost: number;
  water: number;
  fertilizer: number;
  coordinates: [number, number][];
}

export default function RoutesPage() {
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("dronex_routes");
      if (raw) setRoutes(JSON.parse(raw));
    } catch {
      setRoutes([]);
    }
    setLoaded(true);
  }, []);

  return (
    <main style={{ minHeight: "100vh", background: "#F7F7F7", paddingTop: 80, paddingBottom: 60 }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 28, height: 2, background: "#111111", borderRadius: 1 }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#111111", letterSpacing: "0.14em", textTransform: "uppercase" }}>History</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, color: "#111111", letterSpacing: "-0.02em", marginBottom: 8 }}>
            Route Planning
          </h1>
          <p style={{ fontSize: 14, color: "#666666" }}>
            All your saved farm operations.
          </p>
        </div>

        {/* Content */}
        {!loaded ? null : routes.length === 0 ? (
          /* Empty state */
          <div style={{
            textAlign: "center", paddingTop: 80, paddingBottom: 80,
            background: "#FFFFFF", borderRadius: 20,
            border: "1px solid #E5E5E5",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
          }}>
            <div style={{
              width: 64, height: 64, borderRadius: 16,
              background: "#F5F5F5", border: "1px solid #E5E5E5",
              display: "flex", alignItems: "center", justifyContent: "center",
              margin: "0 auto 20px",
            }}>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#AAAAAA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
              </svg>
            </div>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#333", marginBottom: 8 }}>No routes created yet</p>
            <p style={{ fontSize: 13, color: "#AAAAAA", marginBottom: 24 }}>Go to Map to draw a farm and save a route</p>
            <Link href="/map" style={{
              display: "inline-block", padding: "10px 24px", borderRadius: 9999,
              background: "#111111", color: "#fff",
              fontSize: 13, fontWeight: 600, textDecoration: "none",
            }}>
              Open Map →
            </Link>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}>
            {routes.map((route) => (
              <div key={route.id} style={{
                background: "#FFFFFF",
                borderRadius: 16,
                border: "1px solid #E5E5E5",
                boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
                padding: "20px 22px",
                transition: "box-shadow 0.2s, border-color 0.2s",
              }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 28px rgba(0,0,0,0.09)";
                  (e.currentTarget as HTMLElement).style.borderColor = "#CCCCCC";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 16px rgba(0,0,0,0.04)";
                  (e.currentTarget as HTMLElement).style.borderColor = "#E5E5E5";
                }}
              >
                {/* Top */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                  <div>
                    <p style={{ fontSize: 10, color: "#AAAAAA", marginBottom: 2 }}>{route.date}</p>
                    <p style={{ fontSize: 11, fontFamily: "monospace", color: "#666", fontWeight: 600 }}>{route.id}</p>
                  </div>
                  <div style={{
                    padding: "3px 10px", borderRadius: 20,
                    background: "#F5F5F5", border: "1px solid #E5E5E5",
                    fontSize: 10, color: "#666", fontWeight: 600,
                  }}>
                    Saved
                  </div>
                </div>

                {/* Middle */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
                  {[
                    { label: "Area", val: `${route.area} acres` },
                    { label: "Cost", val: `₹${route.cost.toLocaleString()}` },
                    { label: "Water", val: `${route.water} L` },
                    { label: "Fertilizer", val: `${route.fertilizer} kg` },
                  ].map(({ label, val }) => (
                    <div key={label} style={{
                      padding: "10px 12px", borderRadius: 10,
                      background: "#F7F7F7", border: "1px solid #EBEBEB",
                    }}>
                      <div style={{ fontSize: 9, color: "#AAAAAA", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>{label}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, color: "#111111" }}>{val}</div>
                    </div>
                  ))}
                </div>

                {/* Bottom */}
                <Link href={`/routes/${route.id}`} style={{
                  display: "block", textAlign: "center",
                  padding: "9px 0", borderRadius: 9999,
                  background: "#111111", color: "#fff",
                  fontSize: 12, fontWeight: 600, textDecoration: "none",
                  transition: "opacity 0.15s",
                }}>
                  View Details →
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}