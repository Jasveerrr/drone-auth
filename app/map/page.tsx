"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

// Dynamic import — no SSR (leaflet needs window)
const MapWithDraw = dynamic(() => import("@/components/MapWithDraw"), {
  ssr: false,
  loading: () => (
    <div style={{
      width: "100%", height: "100%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "#F7F7F7",
    }}>
      <p style={{ color: "#AAAAAA", fontSize: 13 }}>Loading map…</p>
    </div>
  ),
});

export interface RouteData {
  id: string;
  date: string;
  area: number;
  cost: number;
  water: number;
  fertilizer: number;
  coordinates: [number, number][];
}

export default function MapPage() {
  const [routeData, setRouteData] = useState<RouteData | null>(null);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    if (!routeData) return;
    const existing: RouteData[] = JSON.parse(localStorage.getItem("dronex_routes") || "[]");
    const updated = [routeData, ...existing];
    localStorage.setItem("dronex_routes", JSON.stringify(updated));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleClear() {
    setRouteData(null);
  }

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      paddingTop: 64,
      fontFamily: "'Inter', system-ui, sans-serif",
      background: "#F7F7F7",
    }}>

      {/* LEFT: Map 70% */}
      <div style={{ flex: 1, minWidth: 0, height: "100%", position: "relative" }}>
        <MapWithDraw onAreaChange={setRouteData} onClear={routeData === null} />
      </div>

      {/* RIGHT: Panel 30% */}
      <div style={{
        width: 320,
        flexShrink: 0,
        background: "#FFFFFF",
        borderLeft: "1px solid #E5E5E5",
        display: "flex",
        flexDirection: "column",
        padding: 24,
        overflowY: "auto",
      }}>
        {/* Title */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 2, background: "#111111", borderRadius: 1 }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: "#111111", letterSpacing: "0.12em", textTransform: "uppercase" }}>Smart Farm Map</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111111", letterSpacing: "-0.02em" }}>
            Map & Cost Estimator
          </h1>
          <p style={{ fontSize: 12, color: "#888", marginTop: 6, lineHeight: 1.6 }}>
            Draw your farm area to calculate cost, water & fertilizer.
          </p>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "#E8E8E8", marginBottom: 24 }} />

        {/* Data or empty */}
        {!routeData ? (
          <div style={{
            flex: 1, display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", textAlign: "center",
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: 14,
              background: "#F5F5F5", border: "1px solid #E5E5E5",
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 14,
            }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#AAAAAA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11"/>
              </svg>
            </div>
            <p style={{ fontSize: 13, fontWeight: 600, color: "#333", marginBottom: 4 }}>No area selected</p>
            <p style={{ fontSize: 11, color: "#AAAAAA", lineHeight: 1.6 }}>
              Use the polygon tool on the map<br />to draw your farm area
            </p>
          </div>
        ) : (
          <div style={{ flex: 1 }}>
            {/* Metrics */}
            {[
              { label: "Selected Area", val: `${routeData.area.toFixed(2)} acres`, icon: "📐" },
              { label: "Estimated Cost", val: `₹${routeData.cost.toLocaleString()}`, icon: "💰" },
              { label: "Water Required", val: `${routeData.water.toFixed(1)} liters`, icon: "💧" },
              { label: "Fertilizer Required", val: `${routeData.fertilizer.toFixed(1)} kg`, icon: "🌱" },
            ].map(({ label, val, icon }) => (
              <div key={label} style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "14px 16px", borderRadius: 12, marginBottom: 10,
                background: "#F7F7F7", border: "1px solid #EBEBEB",
              }}>
                <div>
                  <div style={{ fontSize: 10, color: "#AAAAAA", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 2 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#111111" }}>{val}</div>
                </div>
                <span style={{ fontSize: 20 }}>{icon}</span>
              </div>
            ))}

            {/* Buttons */}
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <button
                onClick={handleSave}
                style={{
                  padding: "12px 0", borderRadius: 9999,
                  background: saved ? "#16A34A" : "#111111",
                  color: "#fff", fontSize: 13, fontWeight: 600,
                  border: "none", cursor: "pointer",
                  transition: "background 0.2s",
                }}
              >
                {saved ? "✓ Route Saved!" : "Save Route"}
              </button>
              <button
                onClick={handleClear}
                style={{
                  padding: "12px 0", borderRadius: 9999,
                  background: "#fff", color: "#111111",
                  fontSize: 13, fontWeight: 600,
                  border: "1.5px solid #E5E5E5", cursor: "pointer",
                }}
              >
                Clear Selection
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}