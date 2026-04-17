"use client";

import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { use, useState, useEffect } from "react";
import { drones } from "@/lib/drones";
import PartsExploder from "@/components/PartsExploder";

export default function DroneDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const drone = drones.find((d) => d.id === id);
  const router = useRouter();

  const [activeAnnotation, setActiveAnnotation] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data && typeof e.data === "object") {
        if (
          e.data.type === "annotationSelect" ||
          e.data.name === "annotationSelect"
        ) {
          setActiveAnnotation(e.data.index ?? e.data.annotationIndex ?? null);
        }
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, []);

  if (!drone) {
    notFound();
  }

  const isF450 = drone.id === "f450";

  /* ── F450 ENHANCED LAYOUT ─────────────────────────────── */
  if (isF450) {
    return (
      <main style={{ minHeight: "100vh", background: "#F7F7F7", paddingTop: 80, paddingBottom: 60 }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>

          {/* Back */}
          <button
            onClick={() => router.back()}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              marginBottom: 32, background: "none", border: "none",
              cursor: "pointer", fontSize: 13, color: "#666", padding: 0,
            }}
          >
            ← All Drones
          </button>

          {/* Two-column layout */}
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? 24 : 40,
              alignItems: "flex-start",
            }}
          >
            {/* LEFT — 60%: Sketchfab viewer */}
            <div style={{ width: isMobile ? "100%" : "60%", flexShrink: 0 }}>

              {/* Viewer wrapper — overflow:hidden ONLY here */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: isMobile ? 320 : 520,
                  borderRadius: 16,
                  overflow: "hidden",
                  background: "#1a1a1a",
                }}
              >
                {/* IFRAME — oversized to push Sketchfab chrome out */}
                <iframe
                  src="https://sketchfab.com/models/0388630460b8469c8618557c8abaa7d1/embed?autostart=1&ui_infos=0&ui_watermark=0&ui_controls=0&ui_annotations=1&ui_stop=0&ui_inspector=0&ui_ar=0&ui_help=0&ui_settings=0&ui_vr=0&ui_fullscreen=0&ui_hint=0&annotation_tooltip_visible=0&transparent=0"
                  style={{
                    position: "absolute",
                    top: -44,
                    left: -1,
                    width: "calc(100% + 2px)",
                    height: "calc(100% + 88px)",
                    border: "none",
                    pointerEvents: "auto",
                  }}
                  allow="autoplay; fullscreen; xr-spatial-tracking"
                  allowFullScreen
                />

                {/* OVERLAY: bottom toolbar */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0, left: 0, right: 0,
                    height: 52,
                    background: "#F7F7F7",
                    zIndex: 10,
                    pointerEvents: "none",
                  }}
                />

                {/* OVERLAY: top author bar */}
                <div
                  style={{
                    position: "absolute",
                    top: 0, left: 0, right: 0,
                    height: 44,
                    background: "#F7F7F7",
                    zIndex: 10,
                    pointerEvents: "none",
                  }}
                />

                {/* OVERLAY: bottom-left watermark */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0, left: 0,
                    width: 180, height: 40,
                    background: "#F7F7F7",
                    zIndex: 11,
                    pointerEvents: "none",
                  }}
                />

                {/* OVERLAY: bottom-right buttons */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0, right: 0,
                    width: 160, height: 40,
                    background: "#F7F7F7",
                    zIndex: 11,
                    pointerEvents: "none",
                  }}
                />

                {/* CORNER MASK */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 16,
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)",
                    pointerEvents: "none",
                    zIndex: 12,
                  }}
                />
              </div>

              {/* Label below viewer */}
              <p
                style={{
                  fontSize: 11,
                  color: "#aaa",
                  marginTop: 8,
                  textAlign: "center",
                  letterSpacing: 0.3,
                }}
              >
                360° Interactive Model — rotate, zoom, and click any part
              </p>
            </div>

            {/* RIGHT — 40%: Info + PartsExploder */}
            <div style={{ flex: 1, minWidth: 0 }}>
              {/* Header */}
              <p
                style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
                  color: "#AAAAAA", textTransform: "uppercase", marginBottom: 10,
                }}
              >
                Precision Agriculture Drone System
              </p>
              <h1
                style={{
                  fontSize: 34, fontWeight: 700, color: "#111111",
                  letterSpacing: "-0.02em", marginBottom: 12, lineHeight: 1.2,
                }}
              >
                {drone.name}
              </h1>

              {/* Status pill */}
              <div
                style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  padding: "5px 14px", borderRadius: 20, marginBottom: 20,
                  background: drone.status === "active" ? "#111111" : "#F5F5F5",
                  border: `1px solid ${drone.status === "active" ? "#111111" : "#E5E5E5"}`,
                }}
              >
                <span
                  style={{
                    width: 6, height: 6, borderRadius: "50%",
                    background: drone.status === "active" ? "#4ADE80" : "#AAAAAA",
                    display: "inline-block",
                  }}
                />
                <span
                  style={{
                    fontSize: 11, fontWeight: 600,
                    color: drone.status === "active" ? "#fff" : "#666",
                  }}
                >
                  {drone.status === "active" ? "Active" : "Coming Soon"}
                </span>
              </div>

              {drone.description && (
                <p style={{ fontSize: 14, color: "#555555", lineHeight: 1.7, marginBottom: 28 }}>
                  {drone.description}
                </p>
              )}

              {/* Buttons */}
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
                <Link
                  href="/get-quote"
                  style={{
                    padding: "11px 24px", borderRadius: 9999,
                    background: "#111111", color: "#fff",
                    fontSize: 13, fontWeight: 600, textDecoration: "none",
                    transition: "opacity 0.15s",
                  }}
                >
                  Get a Quote
                </Link>
                <Link
                  href="/map"
                  style={{
                    padding: "11px 24px", borderRadius: 9999,
                    background: "#fff", color: "#111111",
                    fontSize: 13, fontWeight: 600, textDecoration: "none",
                    border: "1.5px solid #E5E5E5",
                    transition: "background 0.15s",
                  }}
                >
                  Use in Map →
                </Link>
              </div>

              {/* Parts Exploder */}
              <PartsExploder selectedAnnotation={activeAnnotation} />
            </div>
          </div>

        </div>
      </main>
    );
  }

  /* ── DEFAULT LAYOUT (non-F450 drones — unchanged) ─────── */
  return (
    <main style={{ minHeight: "100vh", background: "#F7F7F7", paddingTop: 80, paddingBottom: 60 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>

        {/* Back */}
        <button
          onClick={() => router.back()}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            marginBottom: 32, background: "none", border: "none",
            cursor: "pointer", fontSize: 13, color: "#666", padding: 0,
          }}
        >
          ← All Drones
        </button>

        {/* Main grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 40,
          alignItems: "flex-start",
        }}>

          {/* LEFT: Image */}
          <div style={{
            background: "#FFFFFF",
            borderRadius: 20,
            border: "1px solid #E5E5E5",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            aspectRatio: "1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <img
              src={drone.image}
              alt={drone.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              onError={(e) => {
                (e.currentTarget as HTMLElement).style.opacity = "0.2";
              }}
            />
          </div>

          {/* RIGHT: Info */}
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", color: "#AAAAAA", textTransform: "uppercase", marginBottom: 10 }}>
              Precision Agriculture Drone System
            </p>
            <h1 style={{ fontSize: 34, fontWeight: 700, color: "#111111", letterSpacing: "-0.02em", marginBottom: 12, lineHeight: 1.2 }}>
              {drone.name}
            </h1>

            {/* Status pill */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "5px 14px", borderRadius: 20, marginBottom: 20,
              background: drone.status === "active" ? "#111111" : "#F5F5F5",
              border: `1px solid ${drone.status === "active" ? "#111111" : "#E5E5E5"}`,
            }}>
              <span style={{
                width: 6, height: 6, borderRadius: "50%",
                background: drone.status === "active" ? "#4ADE80" : "#AAAAAA",
                display: "inline-block",
              }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: drone.status === "active" ? "#fff" : "#666" }}>
                {drone.status === "active" ? "Active" : "Coming Soon"}
              </span>
            </div>

            {drone.description && (
              <p style={{ fontSize: 14, color: "#555555", lineHeight: 1.7, marginBottom: 28 }}>
                {drone.description}
              </p>
            )}

            {/* Buttons */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link
                href="/get-quote"
                style={{
                  padding: "11px 24px", borderRadius: 9999,
                  background: "#111111", color: "#fff",
                  fontSize: 13, fontWeight: 600, textDecoration: "none",
                  transition: "opacity 0.15s",
                }}
              >
                Get a Quote
              </Link>
              <Link
                href="/map"
                style={{
                  padding: "11px 24px", borderRadius: 9999,
                  background: "#fff", color: "#111111",
                  fontSize: 13, fontWeight: 600, textDecoration: "none",
                  border: "1.5px solid #E5E5E5",
                  transition: "background 0.15s",
                }}
              >
                Use in Map →
              </Link>
            </div>

            {/* Specs card (non-F450 — kept intact) */}
            <div style={{
              marginTop: 36,
              padding: 24, borderRadius: 16,
              background: "#FFFFFF", border: "1px solid #E5E5E5",
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ADE80" }} />
                <span style={{ fontSize: 12, fontWeight: 700, color: "#111111", letterSpacing: "0.04em" }}>
                  Currently Deployed Drone
                </span>
              </div>

              <p style={{ fontSize: 12, color: "#666", marginBottom: 16, lineHeight: 1.6 }}>
                Used in real farm spraying operations. Status: <strong>Active</strong>
              </p>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {[
                  { label: "Coverage / flight", val: "—" },
                  { label: "Battery life",       val: "—" },
                  { label: "Tank capacity",      val: "—" },
                ].map(({ label, val }) => (
                  <div key={label} style={{
                    padding: "12px 14px", borderRadius: 10,
                    background: "#F7F7F7", border: "1px solid #EBEBEB",
                  }}>
                    <div style={{ fontSize: 9, color: "#AAAAAA", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>
                      {label}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: "#AAAAAA" }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
