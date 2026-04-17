"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { use, useEffect, useState } from "react";

interface RouteData {
  id: string;
  date: string;
  area: number;
  cost: number;
  water: number;
  fertilizer: number;
  coordinates: [number, number][];
}

const RouteMap = dynamic(() => import("@/components/RouteMap"), {
  ssr: false,
  loading: () => (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "#F0F0F0", borderRadius: 12,
    }}>
      <p style={{ color: "#AAAAAA", fontSize: 13 }}>Loading map…</p>
    </div>
  ),
});

export default function RouteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [route, setRoute] = useState<RouteData | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("dronex_routes");
      if (raw) {
        const routes: RouteData[] = JSON.parse(raw);
        const found = routes.find((r) => r.id === id);
        setRoute(found ?? null);
      }
    } catch {
      setRoute(null);
    }
    setLoaded(true);
  }, [id]);

  if (!loaded) return null;

  if (!route) {
    return (
      <main style={{ minHeight: "100vh", background: "#F7F7F7", paddingTop: 80, paddingBottom: 60 }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 24px", textAlign: "center", paddingTop: 80 }}>
          <p style={{ fontSize: 18, fontWeight: 600, color: "#333", marginBottom: 12 }}>Route not found</p>
          <Link href="/routes" style={{ fontSize: 13, color: "#111111", fontWeight: 600 }}>← Back to Routes</Link>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: "100vh", background: "#F7F7F7", paddingTop: 80, paddingBottom: 60 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <Link href="/routes" style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 13, color: "#666", marginBottom: 16, textDecoration: "none",
          }}>
            ← All Routes
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div style={{ width: 20, height: 2, background: "#111111", borderRadius: 1 }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: "#111111", letterSpacing: "0.12em", textTransform: "uppercase" }}>Analysis</span>
          </div>
          <h1 style={{ fontSize: 30, fontWeight: 700, color: "#111111", letterSpacing: "-0.02em", marginBottom: 4 }}>
            Route Analysis
          </h1>
          <p style={{ fontSize: 13, color: "#888" }}>
            Detailed breakdown of selected farm operation
          </p>
        </div>

        {/* Main grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 24 }}>

          {/* LEFT: Map */}
          <div style={{
            background: "#FFFFFF", borderRadius: 16,
            border: "1px solid #E5E5E5",
            boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
            overflow: "hidden", height: 480,
          }}>
            <RouteMap coordinates={route.coordinates} />
          </div>

          {/* RIGHT: Data panel */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Metrics */}
            {[
              { label: "Area Covered",       val: `${route.area} acres`,                   icon: "📐" },
              { label: "Estimated Cost",     val: `₹${route.cost.toLocaleString()}`,       icon: "💰" },
              { label: "Water Used",         val: `${route.water} liters`,                 icon: "💧" },
              { label: "Fertilizer Used",    val: `${route.fertilizer} kg`,                icon: "🌱" },
            ].map(({ label, val, icon }) => (
              <div key={label} style={{
                background: "#FFFFFF", borderRadius: 14,
                border: "1px solid #E5E5E5",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                padding: "16px 20px",
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div>
                  <div style={{ fontSize: 10, color: "#AAAAAA", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#111111" }}>{val}</div>
                </div>
                <span style={{ fontSize: 22 }}>{icon}</span>
              </div>
            ))}

            {/* Info */}
            <div style={{
              background: "#FFFFFF", borderRadius: 14,
              border: "1px solid #EBEBEB",
              padding: "16px 20px",
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            }}>
              <div style={{ fontSize: 10, color: "#AAAAAA", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>
                Route Info
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: "#666" }}>Date</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#111" }}>{route.date}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 12, color: "#666" }}>Route ID</span>
                  <span style={{ fontSize: 11, fontFamily: "monospace", fontWeight: 600, color: "#111" }}>{route.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
