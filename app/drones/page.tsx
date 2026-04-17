"use client";

import Link from "next/link";
import { drones } from "@/lib/drones";

export default function DronesPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#F7F7F7", paddingTop: 80, paddingBottom: 60 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <div style={{ width: 28, height: 2, background: "#111111", borderRadius: 1 }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: "#111111", letterSpacing: "0.14em", textTransform: "uppercase" }}>Fleet</span>
          </div>
          <h1 style={{ fontSize: 36, fontWeight: 700, color: "#111111", letterSpacing: "-0.02em", marginBottom: 8 }}>
            All Drones
          </h1>
          <p style={{ fontSize: 14, color: "#666666" }}>
            Our active fleet and upcoming models.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: 20,
        }}>
          {drones.map((drone) => {
            const isActive = drone.status === "active";

            const card = (
              <div
                key={drone.id}
                style={{
                  background: "#FFFFFF",
                  borderRadius: 16,
                  border: isActive ? "2px solid #111111" : "1px solid #E5E5E5",
                  boxShadow: isActive ? "0 4px 24px rgba(0,0,0,0.08)" : "0 2px 12px rgba(0,0,0,0.04)",
                  overflow: "hidden",
                  opacity: isActive ? 1 : 0.7,
                  cursor: isActive ? "pointer" : "default",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  if (!isActive) return;
                  (e.currentTarget as HTMLElement).style.transform = "scale(1.02)";
                  (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.transform = "scale(1)";
                  (e.currentTarget as HTMLElement).style.boxShadow = isActive
                    ? "0 4px 24px rgba(0,0,0,0.08)"
                    : "0 2px 12px rgba(0,0,0,0.04)";
                }}
              >
                {/* Featured badge */}
                {drone.highlight && (
                  <div style={{
                    position: "absolute", top: 12, right: 12, zIndex: 2,
                    background: "#111111", color: "#fff",
                    fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 20,
                    letterSpacing: "0.06em",
                  }}>
                    ⭐ FEATURED
                  </div>
                )}

                {/* Image */}
                <div style={{
                  background: "#F0F0F0",
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}>
                  <img
                    src={drone.image}
                    alt={drone.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      (e.currentTarget as HTMLElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Info */}
                <div style={{ padding: "20px 20px 18px" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 700, color: "#111111", marginBottom: 6 }}>
                    {drone.name}
                  </h2>

                  {/* Status badge */}
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    padding: "4px 10px", borderRadius: 20, marginBottom: 12,
                    background: isActive ? "#111111" : "#F5F5F5",
                    border: `1px solid ${isActive ? "#111111" : "#E5E5E5"}`,
                  }}>
                    <span style={{
                      width: 5, height: 5, borderRadius: "50%",
                      background: isActive ? "#4ADE80" : "#AAAAAA",
                      display: "inline-block",
                    }} />
                    <span style={{ fontSize: 10, fontWeight: 600, color: isActive ? "#fff" : "#666" }}>
                      {isActive ? "Currently in Use" : "Coming Soon"}
                    </span>
                  </div>

                  {drone.description && (
                    <p style={{ fontSize: 12, color: "#666", lineHeight: 1.6 }}>
                      {drone.description}
                    </p>
                  )}

                  {/* Action */}
                  <div style={{ marginTop: 14 }}>
                    {isActive ? (
                      <div style={{
                        display: "inline-block",
                        padding: "8px 16px", borderRadius: 9999,
                        background: "#111111", color: "#fff",
                        fontSize: 12, fontWeight: 600,
                      }}>
                        View Details →
                      </div>
                    ) : (
                      <div style={{
                        display: "inline-flex", alignItems: "center", gap: 6,
                        padding: "7px 14px", borderRadius: 9999,
                        background: "#F5F5F5", border: "1px solid #E5E5E5",
                        fontSize: 11, color: "#AAAAAA", fontWeight: 600,
                      }}>
                        In Progress
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );

            return isActive ? (
              <Link key={drone.id} href={`/drones/${drone.id}`} style={{ textDecoration: "none" }}>
                {card}
              </Link>
            ) : (
              <div key={drone.id}>{card}</div>
            );
          })}
        </div>
      </div>
    </main>
  );
}