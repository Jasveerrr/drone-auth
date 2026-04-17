"use client";

import dynamic from "next/dynamic";
import { useState, useCallback } from "react";
import type { FlyToCoords, RouteCoords } from "@/components/MapWithDraw";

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

/* ── Reusable input style ─────────────────────────────────── */
const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "9px 11px",
  borderRadius: 8,
  border: "1.5px solid #E5E5E5",
  fontSize: 13,
  color: "#111",
  outline: "none",
  background: "#FAFAFA",
  fontFamily: "'Inter', system-ui, sans-serif",
  boxSizing: "border-box",
};

const labelStyle: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 700,
  color: "#888",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  marginBottom: 4,
  display: "block",
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 700,
  color: "#111",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  marginBottom: 12,
  display: "flex",
  alignItems: "center",
  gap: 6,
};

const smallBtnStyle: React.CSSProperties = {
  marginTop: 10,
  width: "100%",
  padding: "10px 0",
  borderRadius: 9999,
  background: "#111111",
  color: "#fff",
  fontSize: 12,
  fontWeight: 600,
  border: "none",
  cursor: "pointer",
  letterSpacing: "0.04em",
};

/* ── Main page ────────────────────────────────────────────── */
export default function MapPage() {
  // ── Polygon / farm area state ──
  const [routeData, setRouteData] = useState<RouteData | null>(null);
  const [saved, setSaved] = useState(false);

  // ── Go To Coordinates state ──
  const [goLat, setGoLat]   = useState("");
  const [goLng, setGoLng]   = useState("");
  const [goError, setGoError] = useState("");
  const [flyTo, setFlyTo]   = useState<FlyToCoords | null>(null);

  // ── Route Planner state ──
  const [startLat, setStartLat] = useState("");
  const [startLng, setStartLng] = useState("");
  const [endLat,   setEndLat]   = useState("");
  const [endLng,   setEndLng]   = useState("");
  const [routeError, setRouteError] = useState("");
  const [routeCoords, setRouteCoords] = useState<RouteCoords | null>(null);

  /* ── Handlers ── */
  function handleSave() {
    if (!routeData) return;
    const existing: RouteData[] = JSON.parse(localStorage.getItem("dronex_routes") || "[]");
    localStorage.setItem("dronex_routes", JSON.stringify([routeData, ...existing]));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleClear() {
    setRouteData(null);
  }

  const handleGoTo = useCallback(() => {
    setGoError("");
    const lat = parseFloat(goLat);
    const lng = parseFloat(goLng);

    if (isNaN(lat) || lat < -90 || lat > 90) {
      setGoError("Latitude must be between -90 and 90.");
      return;
    }
    if (isNaN(lng) || lng < -180 || lng > 180) {
      setGoError("Longitude must be between -180 and 180.");
      return;
    }

    // Update ts so the same coords can be re-triggered
    setFlyTo({ lat, lng, ts: Date.now() });
  }, [goLat, goLng]);

  const handleShowRoute = useCallback(() => {
    setRouteError("");
    const sLat = parseFloat(startLat);
    const sLng = parseFloat(startLng);
    const eLat = parseFloat(endLat);
    const eLng = parseFloat(endLng);

    if (isNaN(sLat) || sLat < -90 || sLat > 90) { setRouteError("Invalid start latitude."); return; }
    if (isNaN(sLng) || sLng < -180 || sLng > 180) { setRouteError("Invalid start longitude."); return; }
    if (isNaN(eLat) || eLat < -90 || eLat > 90) { setRouteError("Invalid end latitude."); return; }
    if (isNaN(eLng) || eLng < -180 || eLng > 180) { setRouteError("Invalid end longitude."); return; }

    setRouteCoords({
      start: [sLat, sLng],
      end:   [eLat, eLng],
      ts: Date.now(),
    });
  }, [startLat, startLng, endLat, endLng]);

  /* ── Render ── */
  return (
    <div style={{
      display: "flex",
      height: "100vh",
      paddingTop: 64,
      fontFamily: "'Inter', system-ui, sans-serif",
      background: "#F7F7F7",
    }}>

      {/* LEFT: Map */}
      <div style={{ flex: 1, minWidth: 0, height: "100%", position: "relative" }}>
        <MapWithDraw
          onAreaChange={setRouteData}
          onClear={routeData === null}
          flyToCoords={flyTo}
          routeCoords={routeCoords}
        />
      </div>

      {/* RIGHT: Panel */}
      <div style={{
        width: 320,
        flexShrink: 0,
        background: "#FFFFFF",
        borderLeft: "1px solid #E5E5E5",
        display: "flex",
        flexDirection: "column",
        padding: 24,
        overflowY: "auto",
        gap: 0,
      }}>

        {/* Title */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 20, height: 2, background: "#111111", borderRadius: 1 }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: "#111111", letterSpacing: "0.12em", textTransform: "uppercase" }}>Smart Farm Map</span>
          </div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#111111", letterSpacing: "-0.02em" }}>
            Map &amp; Cost Estimator
          </h1>
          <p style={{ fontSize: 12, color: "#888", marginTop: 6, lineHeight: 1.6 }}>
            Draw your farm area to calculate cost, water &amp; fertilizer.
          </p>
        </div>

        <div style={{ height: 1, background: "#E8E8E8", marginBottom: 20 }} />

        {/* ═══════════════════════════════════════════
            SECTION 1 — Go To Coordinates
        ═══════════════════════════════════════════ */}
        <div style={{ marginBottom: 20 }}>
          <div style={sectionTitleStyle}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            Go to Coordinates
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 8 }}>
            <div>
              <label style={labelStyle}>Latitude</label>
              <input
                type="number"
                placeholder="e.g. 20.59"
                value={goLat}
                onChange={(e) => { setGoLat(e.target.value); setGoError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleGoTo()}
                style={inputStyle}
                min={-90} max={90} step="any"
              />
            </div>
            <div>
              <label style={labelStyle}>Longitude</label>
              <input
                type="number"
                placeholder="e.g. 78.96"
                value={goLng}
                onChange={(e) => { setGoLng(e.target.value); setGoError(""); }}
                onKeyDown={(e) => e.key === "Enter" && handleGoTo()}
                style={inputStyle}
                min={-180} max={180} step="any"
              />
            </div>
          </div>

          {goError && (
            <p style={{ fontSize: 11, color: "#DC2626", marginBottom: 6, lineHeight: 1.5 }}>{goError}</p>
          )}

          <button onClick={handleGoTo} style={smallBtnStyle}>
            Go →
          </button>
        </div>

        <div style={{ height: 1, background: "#E8E8E8", marginBottom: 20 }} />

        {/* ═══════════════════════════════════════════
            SECTION 2 — Route Planner
        ═══════════════════════════════════════════ */}
        <div style={{ marginBottom: 20 }}>
          <div style={sectionTitleStyle}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
            </svg>
            Route Planner
          </div>

          {/* Start */}
          <div style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <span style={{
                width: 10, height: 10, borderRadius: "50%",
                background: "#16A34A", border: "2px solid #fff",
                boxShadow: "0 0 0 1.5px #16A34A",
                flexShrink: 0,
              }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: "#16A34A", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Start Point
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div>
                <label style={labelStyle}>Latitude</label>
                <input
                  type="number" placeholder="e.g. 19.07"
                  value={startLat}
                  onChange={(e) => { setStartLat(e.target.value); setRouteError(""); }}
                  style={inputStyle} min={-90} max={90} step="any"
                />
              </div>
              <div>
                <label style={labelStyle}>Longitude</label>
                <input
                  type="number" placeholder="e.g. 72.87"
                  value={startLng}
                  onChange={(e) => { setStartLng(e.target.value); setRouteError(""); }}
                  style={inputStyle} min={-180} max={180} step="any"
                />
              </div>
            </div>
          </div>

          {/* End */}
          <div style={{ marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
              <span style={{
                width: 10, height: 10, borderRadius: "50%",
                background: "#DC2626", border: "2px solid #fff",
                boxShadow: "0 0 0 1.5px #DC2626",
                flexShrink: 0,
              }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: "#DC2626", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                End Point
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              <div>
                <label style={labelStyle}>Latitude</label>
                <input
                  type="number" placeholder="e.g. 28.70"
                  value={endLat}
                  onChange={(e) => { setEndLat(e.target.value); setRouteError(""); }}
                  style={inputStyle} min={-90} max={90} step="any"
                />
              </div>
              <div>
                <label style={labelStyle}>Longitude</label>
                <input
                  type="number" placeholder="e.g. 77.10"
                  value={endLng}
                  onChange={(e) => { setEndLng(e.target.value); setRouteError(""); }}
                  style={inputStyle} min={-180} max={180} step="any"
                />
              </div>
            </div>
          </div>

          {routeError && (
            <p style={{ fontSize: 11, color: "#DC2626", marginBottom: 6, lineHeight: 1.5 }}>{routeError}</p>
          )}

          <button onClick={handleShowRoute} style={smallBtnStyle}>
            Show Route →
          </button>

          {routeCoords && (
            <button
              onClick={() => setRouteCoords(null)}
              style={{
                ...smallBtnStyle,
                marginTop: 8,
                background: "#fff",
                color: "#111",
                border: "1.5px solid #E5E5E5",
              }}
            >
              Clear Route
            </button>
          )}
        </div>

        <div style={{ height: 1, background: "#E8E8E8", marginBottom: 20 }} />

        {/* ═══════════════════════════════════════════
            SECTION 3 — Polygon / Farm Area (existing)
        ═══════════════════════════════════════════ */}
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
            {[
              { label: "Selected Area",      val: `${routeData.area.toFixed(2)} acres`, icon: "📐" },
              { label: "Estimated Cost",     val: `₹${routeData.cost.toLocaleString()}`, icon: "💰" },
              { label: "Water Required",     val: `${routeData.water.toFixed(1)} liters`, icon: "💧" },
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