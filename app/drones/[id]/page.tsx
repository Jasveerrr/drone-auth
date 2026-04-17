"use client";

import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { use } from "react";
import { drones } from "@/lib/drones";

export default function DroneDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const drone = drones.find((d) => d.id === id);
  const router = useRouter();

  if (!drone) {
    notFound();
  }

  const isF450 = drone.id === "f450";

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

            {/* F450 extra section */}
            {isF450 && (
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
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
