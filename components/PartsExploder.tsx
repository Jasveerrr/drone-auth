"use client";

import { useState, useEffect } from "react";

interface PartsExploderProps {
  selectedAnnotation?: number | null;
}

const droneParts = [
  {
    id: 1,
    annotationIndex: 1,
    name: "F450 Frame",
    category: "Structure",
    description:
      "Quadcopter chassis made from nylon/fiberglass composite. Wheelbase: 450mm. Weighs ~282g. Supports up to 1.2kg payload.",
    specs: { Weight: "282g", Material: "Nylon + Fiberglass", Wheelbase: "450mm" },
    status: "Active",
    color: "#1a1a1a",
  },
  {
    id: 2,
    annotationIndex: 2,
    name: "A2212 Brushless Motor",
    category: "Propulsion",
    description:
      "930KV brushless outrunner motor. Runs on 2-3S LiPo. Max thrust ~1kg per motor. 4 motors total on this frame.",
    specs: { KV: "930KV", Voltage: "2-3S LiPo", "Max Thrust": "~1kg", Count: "4x" },
    status: "Active",
    color: "#c0392b",
  },
  {
    id: 3,
    annotationIndex: 3,
    name: "30A ESC",
    category: "Electronics",
    description:
      "Electronic Speed Controller rated at 30A continuous. Controls motor RPM via PWM signal from flight controller.",
    specs: { Rating: "30A", Protocol: "PWM", Count: "4x", BEC: "5V/3A" },
    status: "Active",
    color: "#2980b9",
  },
  {
    id: 4,
    annotationIndex: 4,
    name: "Flight Controller (FC)",
    category: "Avionics",
    description:
      "APM/Pixhawk-style controller running ArduPilot firmware. Handles stabilization, GPS waypoints, and mission planning.",
    specs: { Firmware: "ArduPilot", IMU: "MPU-6000", GPS: "Integrated", Ports: "PWM x8" },
    status: "Active",
    color: "#27ae60",
  },
  {
    id: 5,
    annotationIndex: 5,
    name: "LiPo Battery",
    category: "Power",
    description:
      "3S 5200mAh LiPo battery. Provides ~18-22 min flight time under normal agricultural load. Discharge rate: 25C.",
    specs: { Capacity: "5200mAh", Cells: "3S (11.1V)", "C Rating": "25C", "Flight Time": "~20 min" },
    status: "Active",
    color: "#f39c12",
  },
  {
    id: 6,
    annotationIndex: 6,
    name: "1045 Propellers",
    category: "Propulsion",
    description:
      "10x4.5 inch carbon fiber reinforced props. CW and CCW pairs. Optimized for efficient lift at low RPM.",
    specs: { Size: "10x4.5 inch", Material: "CF Reinforced", Pairs: "2x CW + 2x CCW" },
    status: "Active",
    color: "#1a1a1a",
  },
  {
    id: 7,
    annotationIndex: 7,
    name: "Spray Nozzle System",
    category: "Agriculture",
    description:
      "Precision spray system with 2L tank capacity. Flow rate: 0.8L/min. Covers ~1 acre per tank. Controlled via FC relay.",
    specs: { "Tank Capacity": "2L", "Flow Rate": "0.8L/min", Coverage: "~1 acre/tank", Control: "FC Relay" },
    status: "Active",
    color: "#16a085",
  },
];

export default function PartsExploder({ selectedAnnotation }: PartsExploderProps) {
  const [selectedPart, setSelectedPart] = useState<(typeof droneParts)[0] | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (selectedAnnotation != null) {
      const match = droneParts.find((p) => p.annotationIndex === selectedAnnotation);
      if (match) setSelectedPart(match);
    }
  }, [selectedAnnotation]);

  return (
    <div
      style={{
        background: "white",
        borderRadius: 16,
        border: "1px solid #e5e5e5",
        padding: 20,
      }}
    >
      {/* Header */}
      <p style={{ fontSize: 14, fontWeight: 600, margin: 0, color: "#1a1a1a" }}>Part Explorer</p>
      <p style={{ fontSize: 12, color: "#888", marginTop: 4, marginBottom: 16 }}>
        Click a part below or tap an annotation on the 3D model
      </p>

      {/* Parts list */}
      <div>
        {droneParts.map((part) => {
          const isSelected = selectedPart?.id === part.id;
          const isHovered = hoveredId === part.id;
          return (
            <div
              key={part.id}
              onClick={() => setSelectedPart(isSelected ? null : part)}
              onMouseEnter={() => setHoveredId(part.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 12px",
                borderRadius: 10,
                cursor: "pointer",
                marginBottom: 4,
                transition: "background 0.15s",
                background: isSelected ? "#1a1a1a" : isHovered ? "#f7f7f7" : "transparent",
              }}
            >
              {/* Dot */}
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: part.color,
                  flexShrink: 0,
                }}
              />
              {/* Middle */}
              <div style={{ flex: 1 }}>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    color: isSelected ? "white" : "#1a1a1a",
                  }}
                >
                  {part.name}
                </span>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: 10,
                    padding: "2px 8px",
                    borderRadius: 20,
                    marginLeft: 6,
                    background: isSelected ? "#333" : "#f0f0f0",
                    color: isSelected ? "#aaa" : "#555",
                  }}
                >
                  {part.category}
                </span>
              </div>
              {/* Chevron */}
              <span style={{ fontSize: 14, color: isSelected ? "white" : "#bbb" }}>›</span>
            </div>
          );
        })}
      </div>

      {/* Detail panel */}
      <div
        style={{
          overflow: "hidden",
          maxHeight: selectedPart ? "500px" : "0",
          transition: "max-height 0.3s ease",
          marginTop: selectedPart ? 8 : 0,
        }}
      >
        {selectedPart && (
          <div style={{ background: "#f9f9f9", borderRadius: 12, padding: 16 }}>
            {/* Name */}
            <p style={{ fontSize: 16, fontWeight: 600, margin: 0, color: "#1a1a1a" }}>
              {selectedPart.name}
            </p>

            {/* Status badge */}
            <span
              style={{
                display: "inline-block",
                fontSize: 10,
                padding: "3px 10px",
                borderRadius: 20,
                marginTop: 6,
                marginBottom: 8,
                background: "#dcfce7",
                color: "#166534",
              }}
            >
              {selectedPart.status}
            </span>

            {/* Description */}
            <p style={{ fontSize: 13, color: "#444", lineHeight: 1.6, margin: "8px 0 14px" }}>
              {selectedPart.description}
            </p>

            {/* Specs grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
                gap: 8,
              }}
            >
              {Object.entries(selectedPart.specs).map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    background: "white",
                    borderRadius: 8,
                    padding: "8px 10px",
                    border: "1px solid #eee",
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      color: "#888",
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                      display: "block",
                    }}
                  >
                    {label}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 500,
                      color: "#1a1a1a",
                      marginTop: 2,
                      display: "block",
                    }}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div
              style={{
                display: "flex",
                gap: 8,
                marginTop: 12,
                flexWrap: "wrap",
                flexDirection: isMobile ? "column" : "row",
              }}
            >
              <button
                style={{
                  border: "1px solid #ddd",
                  background: "white",
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 12,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  color: "#1a1a1a",
                }}
              >
                📄 View Docs
              </button>
              <button
                style={{
                  background: "#1a1a1a",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  padding: "8px 14px",
                  fontSize: 12,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                Order Part →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
