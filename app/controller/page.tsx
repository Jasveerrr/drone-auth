"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";


/* ═══════════════════════════════════════════════
   SYSTEM STATE
═══════════════════════════════════════════════ */
interface SystemState {
  droneConnected: boolean;
  cameraAvailable: boolean;
}
const DEFAULT_STATE: SystemState = { droneConnected: false, cameraAvailable: false };

/* ═══════════════════════════════════════════════
   DESIGN TOKENS — LIGHT THEME
═══════════════════════════════════════════════ */
const T = {
  bg:        "#F7F7F7",
  surface:   "#FFFFFF",
  card:      "#FFFFFF",
  border:    "#E5E5E5",
  borderMid: "#EBEBEB",
  text:      "#111111",
  muted:     "#666666",
  faint:     "#AAAAAA",
  accent:    "#111111",
  accentBg:  "rgba(17,17,17,0.06)",
  shadow:    "0 2px 16px rgba(0,0,0,0.06)",
  shadowMd:  "0 4px 24px rgba(0,0,0,0.08)",
  green:     "#16A34A",
  red:       "#DC2626",
  blue:      "#2563EB",
};

const fadeUp = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

/* Navbar is global — see app/layout.tsx */


/* ═══════════════════════════════════════════════
   CARD WRAPPER
═══════════════════════════════════════════════ */
function Card({ children, style = {} }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: T.card, borderRadius: 12,
      border: `1px solid ${T.border}`,
      boxShadow: T.shadow,
      ...style,
    }}>{children}</div>
  );
}

function SecLabel({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 600, color: T.faint, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   CAMERA FEED AREA
═══════════════════════════════════════════════ */
function NoCameraCard() {
  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <motion.div
        initial="hidden" animate="visible" variants={fadeUp}
        style={{
          background: T.card, borderRadius: 16, padding: "36px 48px",
          boxShadow: T.shadowMd, border: `1px solid ${T.border}`,
          textAlign: "center",
        }}
      >
        {/* Icon */}
        <div style={{
          width: 56, height: 56, borderRadius: 14,
          background: T.bg, border: `1px solid ${T.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 16px",
        }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect x="2" y="8" width="24" height="18" rx="3" stroke={T.faint} strokeWidth="1.5"/>
            <circle cx="14" cy="17" r="5" stroke={T.faint} strokeWidth="1.5"/>
            <path d="M10 8V6h8v2" stroke={T.faint} strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="3" y1="4" x2="29" y2="28" stroke={T.faint} strokeWidth="1.5" strokeLinecap="round"/>
            <path d="M26 12l5-3v14l-5-3" stroke={T.faint} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <p style={{ fontSize: 15, fontWeight: 600, color: T.text, marginBottom: 6 }}>No Camera Found</p>
        <p style={{ fontSize: 12, color: T.muted }}>Connect a drone or check connection</p>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          marginTop: 16, padding: "5px 12px", borderRadius: 20,
          background: T.bg, border: `1px solid ${T.border}`,
        }}>
          <span style={{ width: 5, height: 5, borderRadius: "50%", background: T.faint, display: "inline-block" }}/>
          <span style={{ fontSize: 10, color: T.faint }}>Awaiting device signal</span>
        </div>
      </motion.div>
    </div>
  );
}

/* compass ticks — precomputed */
const CX = 40, CY = 40;
const TICKS = Array.from({ length: 36 }, (_, i) => {
  const a = i * 10, rad = ((a - 90) * Math.PI) / 180;
  const major = a % 90 === 0;
  const ri = major ? 27 : a % 45 === 0 ? 29 : 31;
  return {
    x1: +(CX + Math.cos(rad) * ri).toFixed(2), y1: +(CY + Math.sin(rad) * ri).toFixed(2),
    x2: +(CX + Math.cos(rad) * 33).toFixed(2), y2: +(CY + Math.sin(rad) * 33).toFixed(2), major,
  };
});
const CARDINALS = ([ ["N",0],["E",90],["S",180],["W",270] ] as [string,number][]).map(([lbl,angle]) => {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { lbl, x: +(CX + Math.cos(rad) * 20).toFixed(2), y: +(CY + Math.sin(rad) * 20 + 3.5).toFixed(2) };
});
const HDG = 335, hdgRad = ((HDG - 90) * Math.PI) / 180;
const NTIP  = { x: +(CX + Math.cos(hdgRad) * 14).toFixed(2), y: +(CY + Math.sin(hdgRad) * 14).toFixed(2) };
const NTAIL = { x: +(CX + Math.cos(hdgRad + Math.PI) * 9).toFixed(2), y: +(CY + Math.sin(hdgRad + Math.PI) * 9).toFixed(2) };

function CompassWidget() {
  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <Card style={{ padding: 10 }}>
        <div style={{ fontSize: 9, color: T.faint, textAlign: "center", marginBottom: 4, letterSpacing: "0.08em" }}>
          HDG&nbsp;<span style={{ color: T.text, fontWeight: 600 }}>335°</span>
        </div>
        <div style={{ position: "relative", width: 72, height: 72 }}>
          {/* Rotating ring */}
          <div style={{ animation: "compass-rotate 90s linear infinite", position: "absolute", inset: 0 }}>
            <svg viewBox="0 0 80 80" width="72" height="72">
              <circle cx={CX} cy={CY} r="37" stroke={T.border} strokeWidth="1" fill={T.bg}/>
              {TICKS.map((t, i) => (
                <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
                  stroke={t.major ? T.text : T.border} strokeWidth={t.major ? 1.2 : 0.6}/>
              ))}
              {CARDINALS.map(({ lbl, x, y }) => (
                <text key={lbl} x={x} y={y} textAnchor="middle" fontSize="7"
                  fill={lbl === "N" ? T.text : T.faint} fontWeight="700">{lbl}</text>
              ))}
            </svg>
          </div>
          {/* Static needle */}
          <svg style={{ position: "absolute", inset: 0 }} viewBox="0 0 80 80" width="72" height="72">
            <circle cx={CX} cy={CY} r="10" fill={T.card} stroke={T.border} strokeWidth="1"/>
            <line x1={CX} y1={CY} x2={NTIP.x} y2={NTIP.y} stroke={T.text} strokeWidth="1.5" strokeLinecap="round"/>
            <line x1={CX} y1={CY} x2={NTAIL.x} y2={NTAIL.y} stroke={T.faint} strokeWidth="1" strokeLinecap="round"/>
            <circle cx={CX} cy={CY} r="2" fill={T.text}/>
          </svg>
        </div>
      </Card>
    </div>
  );
}

function Crosshair() {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <svg width="72" height="72" viewBox="0 0 72 72" fill="none">
        <line x1="4" y1="36" x2="28" y2="36" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
        <line x1="44" y1="36" x2="68" y2="36" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
        <line x1="36" y1="4" x2="36" y2="28" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
        <line x1="36" y1="44" x2="36" y2="68" stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>
        <circle cx="36" cy="36" r="3" stroke="rgba(0,0,0,0.15)" strokeWidth="1" fill="none"/>
        <path d="M10 24L10 10L24 10" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M48 10L62 10L62 24" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M10 48L10 62L24 62" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M62 48L62 62L48 62" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

interface FeedProps {
  system: SystemState; timer: string;
  levelValue: number; onLevelChange: (v: number) => void;
}

function CameraFeed({ system, timer, levelValue, onLevelChange }: FeedProps) {
  const cam = system.cameraAvailable;
  return (
    <div style={{
      position: "relative", flex: 1, minWidth: 0, minHeight: 0,
      borderRadius: 12, overflow: "hidden",
      background: T.bg, border: `1px solid ${T.border}`,
      boxShadow: T.shadow,
    }}>
      {/* Live image if camera available */}
      {cam && (
        <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=80"
          alt="Live feed" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
          draggable={false}/>
      )}

      {/* Subtle grid only when cam off */}
      {!cam && (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }} preserveAspectRatio="none" viewBox="0 0 100 100">
          <line x1="33" y1="0" x2="33" y2="100" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5"/>
          <line x1="66" y1="0" x2="66" y2="100" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5"/>
          <line x1="0" y1="33" x2="100" y2="33" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5"/>
          <line x1="0" y1="66" x2="100" y2="66" stroke="rgba(0,0,0,0.04)" strokeWidth="0.5"/>
        </svg>
      )}

      {/* No camera card */}
      {!cam && <NoCameraCard/>}

      {/* Top badges */}
      <div style={{ position: "absolute", top: 12, left: 12, display: "flex", gap: 6, zIndex: 10 }}>
        <Badge dim={!cam}>HDR</Badge>
        <Badge dim={!cam} accent={cam}>4K · 19.67 FPS</Badge>
      </div>

      {/* Right: timer */}
      <div style={{ position: "absolute", top: 12, right: 12, display: "flex", alignItems: "center", gap: 6, zIndex: 10 }}>
        <Badge>
          {cam ? "● " : "— "}{cam ? timer : "-- : --"}
        </Badge>
      </div>

      {/* Level slider — left strip */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: 44, zIndex: 10,
        display: "flex", flexDirection: "column", alignItems: "center", padding: "12px 0", gap: 8,
        background: cam ? "rgba(255,255,255,0.7)" : "rgba(247,247,247,0.8)",
        backdropFilter: "blur(8px)",
        borderRight: `1px solid ${T.border}`,
      }}>
        <span style={{ fontSize: 8, color: T.faint, textTransform: "uppercase", letterSpacing: 1 }}>LVL</span>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <input type="range" min={0} max={100} value={levelValue}
            onChange={e => onLevelChange(+e.target.value)}
            disabled={!cam}
            className="vertical-slider"
            style={{
              writingMode: "vertical-lr", direction: "rtl",
              WebkitAppearance: "slider-vertical",
              width: 3, height: 80,
              accentColor: "#111111",
              background: `linear-gradient(to top,${cam ? T.text : T.border} ${levelValue}%,${T.border} ${levelValue}%)`,
              borderRadius: 9999, outline: "none", border: "none",
              cursor: cam ? "pointer" : "not-allowed",
              opacity: cam ? 1 : 0.4,
            } as React.CSSProperties}
          />
        </div>
        <span style={{ fontSize: 9, color: T.muted, fontFamily: "monospace" }}>{cam ? levelValue : "--"}</span>
      </div>

      {/* Crosshair */}
      <Crosshair/>

      {/* Compass — bottom right */}
      <div style={{ position: "absolute", bottom: 14, right: 14, zIndex: 10 }}>
        <CompassWidget/>
      </div>
    </div>
  );
}

/* pill badge */
function Badge({ children, dim, accent }: { children: React.ReactNode; dim?: boolean; accent?: boolean }) {
  return (
    <div style={{
      padding: "4px 9px", borderRadius: 6, fontSize: 10, fontWeight: 600,
      background: "rgba(255,255,255,0.82)", backdropFilter: "blur(8px)",
      border: `1px solid ${T.border}`,
      color: dim ? T.faint : accent ? T.text : T.muted,
    }}>{children}</div>
  );
}

/* ═══════════════════════════════════════════════
   RIGHT CONTROL PANEL
═══════════════════════════════════════════════ */
const ALT_LABELS = ["10ML","50ML","100ML","150ML","200ML","250ML","300ML"];
const RES_LABELS = ["2px","4px","6px","8px","10px","12px","14px"];

interface ControlPanelProps {
  system: SystemState;
  altIdx: number; onAltChange: (v: number) => void;
  resIdx: number; onResChange: (v: number) => void;
  isoActive: boolean; hdrActive: boolean; dvrActive: boolean;
  onToggle: (k: "iso"|"hdr"|"dvr") => void;
}
function ControlPanel({ system, altIdx, onAltChange, resIdx, onResChange, isoActive, hdrActive, dvrActive, onToggle }: ControlPanelProps) {
  const drone = system.droneConnected;
  const battPct = drone ? 50 : 0;
  const altPct  = (altIdx / 6) * 100;
  const resPct  = (resIdx / 6) * 100;

  const lightSlider = (pct: number, enabled: boolean): React.CSSProperties => ({
    width: "100%", display: "block",
    accentColor: "#111111",
    background: `linear-gradient(to right,${enabled ? T.text : T.border} ${pct}%,${T.border} ${pct}%)`,
    opacity: enabled ? 1 : 0.4,
    cursor: enabled ? "pointer" : "not-allowed",
  });

  return (
    <div style={{
      width: 264, flexShrink: 0, overflowY: "auto",
      background: T.bg, borderLeft: `1px solid ${T.border}`,
      display: "flex", flexDirection: "column", gap: 8, padding: 12,
    }}>

      {/* Drone Info */}
      <Card style={{ padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: T.text, letterSpacing: "-0.3px" }}>DHMR-3200</div>
            <div style={{ fontSize: 11, color: T.muted, marginTop: 4, lineHeight: 1.5 }}>
              Precision agricultural drone with 500µm spray range.
            </div>
          </div>
          {/* Drone icon */}
          <div style={{
            width: 40, height: 40, borderRadius: 10, flexShrink: 0,
            background: T.bg, border: `1px solid ${T.border}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="26" height="26" viewBox="0 0 44 44" fill="none">
              {[["7","7"],["37","7"],["7","37"],["37","37"]].map(([cx,cy],i) => (
                <g key={i}>
                  <line x1="22" y1="22" x2={cx} y2={cy} stroke={T.border} strokeWidth="2"/>
                  <circle cx={cx} cy={cy} r="4" stroke={T.text} strokeWidth="1.2" fill={T.bg}/>
                </g>
              ))}
              <rect x="15" y="15" width="14" height="14" rx="3" fill={T.bg} stroke={T.border} strokeWidth="1"/>
              <circle cx="22" cy="22" r="2.5" fill={T.text}/>
            </svg>
          </div>
        </div>
      </Card>

      {/* Battery */}
      <Card style={{ padding: "16px" }}>
        <SecLabel>Battery</SecLabel>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="18" height="12" viewBox="0 0 18 13" fill="none">
              <rect x="0.75" y="0.75" width="13.5" height="11.5" rx="2" stroke={drone ? T.text : T.faint} strokeWidth="1.4"/>
              <path d="M14.5 4V9" stroke={drone ? T.text : T.faint} strokeWidth="2" strokeLinecap="round"/>
              {drone && <rect x="2" y="2.5" width="6.5" height="7.5" rx="1" fill={T.text}/>}
            </svg>
            <span style={{ fontSize: 22, fontWeight: 700, color: drone ? T.text : T.faint, letterSpacing: "-0.5px" }}>
              {drone ? "50%" : "--"}
            </span>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: drone ? T.muted : T.faint }}>{drone ? "2663 / 4366 Mah" : "-- Mah"}</div>
            <div style={{ fontSize: 10, color: T.faint }}>{drone ? "27°C" : "--°C"}</div>
          </div>
        </div>
        <div style={{ height: 3, borderRadius: 9999, background: T.border }}>
          <div style={{
            height: "100%", width: `${battPct}%`, borderRadius: 9999,
            background: T.text, transition: "width 0.4s",
          }}/>
        </div>
      </Card>

      {/* Altitude */}
      <Card style={{ padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <SecLabel>Altitude Limit</SecLabel>
          <span style={{ fontSize: 11, color: drone ? T.text : T.faint, fontWeight: 600 }}>
            {drone ? ALT_LABELS[altIdx] : "--"}
          </span>
        </div>
        <input id="altitude-slider" type="range" min={0} max={6} step={1} value={altIdx}
          onChange={e => onAltChange(+e.target.value)}
          disabled={!drone}
          style={lightSlider(altPct, drone)}
        />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          {ALT_LABELS.map((lbl, i) => (
            <span key={lbl} style={{ fontSize: 8, color: i === altIdx && drone ? T.text : T.faint }}>{lbl}</span>
          ))}
        </div>
      </Card>

      {/* Resolution */}
      <Card style={{ padding: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <SecLabel>Resolution px</SecLabel>
          <span style={{ fontSize: 11, color: T.text, fontWeight: 600 }}>{RES_LABELS[resIdx]}</span>
        </div>
        <input id="resolution-slider" type="range" min={0} max={6} step={1} value={resIdx}
          onChange={e => onResChange(+e.target.value)}
          style={lightSlider(resPct, true)}
        />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          {RES_LABELS.map((lbl, i) => (
            <span key={lbl} style={{ fontSize: 8, color: i === resIdx ? T.text : T.faint }}>{lbl}</span>
          ))}
        </div>
      </Card>

      {/* ISO / HDR / DVR */}
      <Card style={{ padding: "16px" }}>
        <div style={{ display: "flex", gap: 6 }}>
          {(["iso","hdr","dvr"] as const).map(key => {
            const on = key==="iso"?isoActive:key==="hdr"?hdrActive:dvrActive;
            return (
              <button key={key} id={`toggle-${key}`} onClick={() => onToggle(key)} aria-pressed={on}
                style={{
                  flex: 1, padding: "8px 0", borderRadius: 8,
                  fontSize: 11, fontWeight: 600, textTransform: "uppercase",
                  letterSpacing: "0.06em", cursor: "pointer", transition: "all 0.15s",
                  background: on ? T.text : T.bg,
                  border: `1px solid ${on ? T.text : T.border}`,
                  color: on ? "#fff" : T.muted,
                }}>
                {key.toUpperCase()}
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BOTTOM PANEL
═══════════════════════════════════════════════ */
const STATS = [
  { label: "Speed",       val: (d: boolean) => d ? "23 km/h" : "0 km/h" },
  { label: "Height",      val: (d: boolean) => d ? "85 m"    : "0 m" },
  { label: "Flight time", val: (d: boolean) => d ? "5h 34m"  : "0h 0m" },
  { label: "Lens",        val: (d: boolean) => d ? "25 mm"   : "--" },
  { label: "ISO",         val: (d: boolean) => d ? "600"     : "--" },
  { label: "Shutter",     val: (d: boolean) => d ? "1/180"   : "--" },
];

const RES_OPTIONS = [
  { id: "res-1", label: "1280×720" },
  { id: "res-2", label: "1920×1080" },
  { id: "res-3", label: "854×480"  },
  { id: "res-4", label: "640×360"  },
];

function DPad({ onPress }: { onPress: (dir: string) => void }) {
  const [pressed, setPressed] = useState<string|null>(null);
  const fire = (dir: string) => {
    setPressed(dir); onPress(dir);
    setTimeout(() => setPressed(null), 150);
  };
  const Btn = ({ dir, rotate }: { dir: string; rotate: string }) => (
    <button id={`dpad-${dir.toLowerCase()}`}
      onMouseDown={() => fire(dir)} onTouchStart={() => fire(dir)} aria-label={`Move ${dir}`}
      style={{
        width: 34, height: 34, borderRadius: 8,
        background: pressed === dir ? T.text : T.card,
        border: `1px solid ${pressed === dir ? T.text : T.border}`,
        color: pressed === dir ? "#fff" : T.muted,
        cursor: "pointer", transition: "all 0.12s",
        display: "flex", alignItems: "center", justifyContent: "center",
        transform: pressed === dir ? "scale(0.9)" : "scale(1)",
        boxShadow: T.shadow,
      }}>
      <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" style={{ transform: `rotate(${rotate})` }}>
        <path d="M6 1.5L11 10.5H1L6 1.5Z"/>
      </svg>
    </button>
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", width: "100%", marginBottom: 2 }}>
        {["AWB","DISP"].map(lbl => (
          <button key={lbl} id={`fn-${lbl.toLowerCase()}`} style={{
            fontSize: 9, color: T.muted, padding: "4px 8px", borderRadius: 6,
            background: T.card, border: `1px solid ${T.border}`,
            cursor: "pointer", fontWeight: 600, boxShadow: T.shadow,
          }}>{lbl}</button>
        ))}
      </div>
      <Btn dir="UP" rotate="0deg"/>
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <Btn dir="LEFT" rotate="-90deg"/>
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: T.bg, border: `1px solid ${T.border}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: T.shadow,
        }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: T.border }}/>
        </div>
        <Btn dir="RIGHT" rotate="90deg"/>
      </div>
      <Btn dir="DOWN" rotate="180deg"/>
    </div>
  );
}

interface BottomProps {
  system: SystemState;
  videoMode: "video"|"photo"; onModeChange: (m: "video"|"photo") => void;
  activeRes: string; onResSelect: (id: string) => void;
  onDPadPress: (dir: string) => void;
}

function BottomPanel({ system, videoMode, onModeChange, activeRes, onResSelect, onDPadPress }: BottomProps) {
  const drone = system.droneConnected;
  return (
    <div style={{
      height: 210, flexShrink: 0,
      borderTop: `1px solid ${T.border}`,
      background: T.bg,
      display: "grid",
      gridTemplateColumns: "200px 1fr 220px 190px",
      gap: 0,
    }}>

      {/* 1 — Map */}
      <div style={{ padding: 12, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", gap: 8 }}>
        {/* Video/Photo toggle */}
        <Card style={{
          display: "flex", overflow: "hidden", flexShrink: 0, padding: 3,
        }}>
          {(["Video","Photo"] as const).map(m => {
            const on = videoMode === m.toLowerCase();
            return (
              <button key={m} id={`mode-${m.toLowerCase()}`}
                onClick={() => onModeChange(m.toLowerCase() as "video"|"photo")}
                style={{
                  flex: 1, padding: "5px 0", fontSize: 10, fontWeight: 600,
                  background: on ? T.text : "transparent", color: on ? "#fff" : T.muted,
                  border: "none", borderRadius: 7, cursor: "pointer", transition: "all 0.15s",
                }}>{m}</button>
            );
          })}
        </Card>

        {/* Map */}
        <Card style={{ flex: 1, overflow: "hidden", position: "relative", minHeight: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1569336415962-a4bd9f69c837?w=400&q=60"
            alt="Map"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }}
            draggable={false}
          />
          <div style={{
            position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{
              width: 8, height: 8, borderRadius: "50%", background: T.blue,
              boxShadow: `0 0 0 3px rgba(37,99,235,0.2)`,
              opacity: drone ? 1 : 0.35,
            }}/>
          </div>
        </Card>
      </div>

      {/* 2 — Stats */}
      <div style={{ padding: 12, borderRight: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 9, fontWeight: 600, color: T.faint, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
          Real-time View
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
          {STATS.map(({ label, val }) => (
            <Card key={label} style={{ padding: "8px 10px" }}>
              <div style={{ fontSize: 9, color: T.faint, marginBottom: 3 }}>{label}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: drone ? T.text : T.faint, fontFamily: "monospace" }}>
                {val(drone)}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* 3 — Resolution */}
      <div style={{ padding: 12, borderRight: `1px solid ${T.border}` }}>
        <div style={{ fontSize: 9, fontWeight: 600, color: T.faint, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
          Display Resolution
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {RES_OPTIONS.map(({ id, label }) => {
            const on = activeRes === id;
            return (
              <button key={id} id={`display-${id}`} onClick={() => onResSelect(id)}
                style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "5px 8px",
                  borderRadius: 7, cursor: "pointer", transition: "all 0.15s", border: "none",
                  background: on ? T.card : "transparent",
                  boxShadow: on ? T.shadow : "none",
                  outline: on ? `1.5px solid ${T.border}` : "none",
                }}>
                {/* Toggle pill */}
                <div style={{
                  width: 26, height: 14, borderRadius: 7,
                  background: on ? T.text : T.border,
                  position: "relative", flexShrink: 0, transition: "background 0.2s",
                }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: "50%", background: "#fff",
                    position: "absolute", top: 2, left: on ? 14 : 2, transition: "left 0.2s",
                  }}/>
                </div>
                <span style={{ fontSize: 11, fontFamily: "monospace", color: on ? T.text : T.muted, fontWeight: on ? 600 : 400 }}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4 — D-Pad */}
      <div style={{ padding: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <DPad onPress={onDPadPress}/>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════ */
function Toast({ message }: { message: string|null }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 12, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 12, x: "-50%" }}
          style={{
            position: "fixed", bottom: 28, left: "50%", zIndex: 999,
            display: "flex", alignItems: "center", gap: 8, padding: "8px 18px",
            borderRadius: 20, fontSize: 12, color: "#fff",
            background: T.text, boxShadow: T.shadowMd,
          }}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── useTimer ────────────────────────────────────── */
function useTimer(initialSeconds: number) {
  const [seconds, setSeconds] = useState(initialSeconds);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

/* ═══════════════════════════════════════════════
   PAGE ROOT
═══════════════════════════════════════════════ */
export default function ControllerPage() {
  const [system]        = useState<SystemState>(DEFAULT_STATE);
  const timer           = useTimer(0);
  const [altIdx,        setAltIdx]        = useState(4);
  const [resIdx,        setResIdx]        = useState(3);
  const [isoActive,     setIsoActive]     = useState(false);
  const [hdrActive,     setHdrActive]     = useState(true);
  const [dvrActive,     setDvrActive]     = useState(false);
  const [levelValue,    setLevelValue]    = useState(65);
  const [videoMode,     setVideoMode]     = useState<"video"|"photo">("photo");
  const [activeRes,     setActiveRes]     = useState("res-2");
  const [toast,         setToast]         = useState<string|null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout>|null>(null);

  const showToast = useCallback((msg: string) => {
    if (toastRef.current) clearTimeout(toastRef.current);
    setToast(msg);
    toastRef.current = setTimeout(() => setToast(null), 1800);
  }, []);

  const handleToggle = useCallback((k: "iso"|"hdr"|"dvr") => {
    if (k === "iso") setIsoActive(v => !v);
    if (k === "hdr") setHdrActive(v => !v);
    if (k === "dvr") setDvrActive(v => !v);
  }, []);

  useEffect(() => () => { if (toastRef.current) clearTimeout(toastRef.current); }, []);

  return (
    <div style={{
      display: "flex", flexDirection: "column",
      width: "100vw", height: "100vh", minWidth: 1280,
      background: T.bg, overflow: "hidden",
      fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
      paddingTop: 64,
    }}>

      {/* Main row */}
      <div style={{ flex: 1, display: "flex", padding: 12, gap: 12, minHeight: 0, overflow: "hidden" }}>
        <CameraFeed
          system={system} timer={timer}
          levelValue={levelValue} onLevelChange={setLevelValue}
        />
        <ControlPanel
          system={system}
          altIdx={altIdx} onAltChange={setAltIdx}
          resIdx={resIdx} onResChange={setResIdx}
          isoActive={isoActive} hdrActive={hdrActive} dvrActive={dvrActive}
          onToggle={handleToggle}
        />
      </div>

      <BottomPanel
        system={system}
        videoMode={videoMode} onModeChange={setVideoMode}
        activeRes={activeRes} onResSelect={setActiveRes}
        onDPadPress={dir => showToast(`Command: ${dir}`)}
      />

      <Toast message={toast}/>
    </div>
  );
}
