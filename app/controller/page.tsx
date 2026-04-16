"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";

/* ══════════════════════════════════════════════════════════
   HOOKS
══════════════════════════════════════════════════════════ */
function useTimer(startSeconds: number) {
  const [secs, setSecs] = useState(startSeconds);
  useEffect(() => {
    const id = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const m = String(Math.floor(secs / 60)).padStart(2, "0");
  const s = String(secs % 60).padStart(2, "0");
  return `${m}:${s}`;
}

/* ══════════════════════════════════════════════════════════
   COMPASS ROSE
   All trig values computed at module-level and rounded to
   2 dp so SSR and client render identical strings (no
   hydration mismatch).
══════════════════════════════════════════════════════════ */
const r2dp = (n: number) => Math.round(n * 100) / 100;

interface TickLine { x1:number; y1:number; x2:number; y2:number; major:boolean; med:boolean; }
const COMPASS_TICKS: TickLine[] = Array.from({ length: 36 }, (_, i) => {
  const angle = i * 10;
  const rad   = ((angle - 90) * Math.PI) / 180;
  const major = angle % 90 === 0;
  const med   = angle % 45 === 0;
  const ri    = major ? 28 : med ? 30 : 32;
  return {
    x1: r2dp(38 + Math.cos(rad) * ri),
    y1: r2dp(38 + Math.sin(rad) * ri),
    x2: r2dp(38 + Math.cos(rad) * 35),
    y2: r2dp(38 + Math.sin(rad) * 35),
    major, med,
  };
});

interface CardinalLabel { lbl:string; x:number; y:number; }
const CARDINALS: CardinalLabel[] = (
  [["N",0],["E",90],["S",180],["W",270]] as [string,number][]
).map(([lbl,angle]) => {
  const rad = ((angle - 90) * Math.PI) / 180;
  return { lbl, x: r2dp(38 + Math.cos(rad)*22), y: r2dp(38 + Math.sin(rad)*22 + 3.5) };
});

const NEEDLE_TIP = {
  x: r2dp(38 + Math.cos(((335-90)*Math.PI)/180)*15),
  y: r2dp(38 + Math.sin(((335-90)*Math.PI)/180)*15),
};
const NEEDLE_TAIL = {
  x: r2dp(38 + Math.cos(((335+180-90)*Math.PI)/180)*9),
  y: r2dp(38 + Math.sin(((335+180-90)*Math.PI)/180)*9),
};

function CompassRose() {
  return (
    <div className="relative flex flex-col items-center gap-1">
      <div style={{ width: 76, height: 76, position: "relative" }}>
        {/* Outer rotating ring */}
        <div className="absolute inset-0"
          style={{ animation: "compass-rotate 60s linear infinite" }}>
          <svg viewBox="0 0 76 76" width="76" height="76">
            <circle cx="38" cy="38" r="36" stroke="#2A2A2A" strokeWidth="1" fill="none" />
            {COMPASS_TICKS.map((t, i) => (
              <line key={i}
                x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}
                stroke={t.major ? "#F97316" : "#333"}
                strokeWidth={t.major ? 1.5 : 0.8}
              />
            ))}
            {CARDINALS.map(({ lbl, x, y }) => (
              <text key={lbl} x={x} y={y}
                textAnchor="middle" fontSize="7"
                fill={lbl === "N" ? "#F97316" : "#666"} fontWeight="700">
                {lbl}
              </text>
            ))}
          </svg>
        </div>

        {/* Fixed needle */}
        <div className="absolute inset-0">
          <svg viewBox="0 0 76 76" width="76" height="76">
            <circle cx="38" cy="38" r="18" fill="#161616" stroke="#2A2A2A" strokeWidth="1" />
            <line x1="38" y1="38" x2={NEEDLE_TIP.x}  y2={NEEDLE_TIP.y}
              stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
            <line x1="38" y1="38" x2={NEEDLE_TAIL.x} y2={NEEDLE_TAIL.y}
              stroke="#555" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="38" cy="38" r="2.5" fill="#F97316" />
          </svg>
        </div>
      </div>
      <span className="text-[9px] text-[#A3A3A3] font-mono whitespace-nowrap">335° NW</span>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   HISTOGRAM
══════════════════════════════════════════════════════════ */
function Histogram() {
  const heights = [12, 22, 40, 62, 78, 88, 82, 70, 55, 35, 20, 11];
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[9px] text-[#A3A3A3] font-mono">H2.85</span>
      <div className="flex items-end gap-[2px]" style={{ height: 28 }}>
        {heights.map((h, i) => (
          <div
            key={i}
            className="rounded-sm bg-[#F97316]"
            style={{ width: 5, height: `${h}%`, opacity: 0.85 }}
          />
        ))}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   COLOR CHANNEL TOGGLES
══════════════════════════════════════════════════════════ */
const CHANNELS = [
  { key: "R", color: "#EF4444" },
  { key: "G", color: "#22C55E" },
  { key: "B", color: "#3B82F6" },
  { key: "Y", color: "#EAB308" },
] as const;

function ChannelButtons({
  active,
  onToggle,
}: {
  active: string | null;
  onToggle: (k: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {CHANNELS.map(({ key, color }) => {
        const isOn = active === key;
        return (
          <button
            key={key}
            id={`channel-${key.toLowerCase()}`}
            onClick={() => onToggle(key)}
            aria-pressed={isOn}
            className="w-7 h-7 rounded-lg text-[11px] font-bold flex items-center justify-center border transition-all duration-200"
            style={
              isOn
                ? { backgroundColor: color, borderColor: color, color: "#fff" }
                : { backgroundColor: "#1C1C1C", borderColor: "#2A2A2A", color: "#A3A3A3" }
            }
          >
            {key}
          </button>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   CROSSHAIR RETICLE
══════════════════════════════════════════════════════════ */
function Crosshair() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden>
        <line x1="6"  y1="32" x2="26" y2="32" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
        <line x1="38" y1="32" x2="58" y2="32" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
        <line x1="32" y1="6"  x2="32" y2="26" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
        <line x1="32" y1="38" x2="32" y2="58" stroke="rgba(255,255,255,0.65)" strokeWidth="1" />
        <circle cx="32" cy="32" r="2" fill="rgba(255,255,255,0.75)" />
        {/* Corner brackets (orange) */}
        <path d="M10 22 L10 10 L22 10" stroke="rgba(249,115,22,0.7)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M42 10 L54 10 L54 22" stroke="rgba(249,115,22,0.7)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M10 42 L10 54 L22 54" stroke="rgba(249,115,22,0.7)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <path d="M54 42 L54 54 L42 54" stroke="rgba(249,115,22,0.7)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   FEED PANEL  (left ~60%)
══════════════════════════════════════════════════════════ */
interface FeedPanelProps {
  timer: string;
  activeChannel: string | null;
  onChannelToggle: (k: string) => void;
  levelValue: number;
  onLevelChange: (v: number) => void;
}

function FeedPanel({
  timer, activeChannel, onChannelToggle, levelValue, onLevelChange,
}: FeedPanelProps) {
  return (
    <div className="relative flex-1 m-3 mr-0 rounded-xl overflow-hidden bg-[#0A0A0A] live-border">
      {/* Aerial image */}
      <img
        src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1400&q=80"
        alt="Live aerial farmland feed"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.68 }}
        draggable={false}
      />
      <div className="absolute inset-0 bg-[#0D0D0D]/25" />

      {/* ── TOP-LEFT: HDR badge ─────────────────────── */}
      <div className="absolute top-3 left-14 flex items-center gap-2 z-10">
        <span
          className="w-2 h-2 rounded-full bg-[#EF4444]"
          style={{ animation: "blink 1.2s ease-in-out infinite" }}
        />
        <span className="text-[10px] font-bold text-white/90 bg-black/50 px-2 py-0.5 rounded tracking-widest">
          HDR
        </span>
        <span className="text-[11px] font-bold text-[#F97316] bg-black/40 px-2 py-0.5 rounded ml-1">
          4K&nbsp;·&nbsp;19.67 FPS
        </span>
      </div>

      {/* ── TOP-RIGHT: Pause + Timer ─────────────────── */}
      <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
        <button
          id="feed-pause"
          className="w-7 h-7 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center text-white/70 hover:bg-white/10 transition-colors"
          aria-label="Pause recording"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <rect x="1" y="1" width="3" height="8" rx="0.5" />
            <rect x="6" y="1" width="3" height="8" rx="0.5" />
          </svg>
        </button>
        <span
          className="text-[#EF4444] text-[12px] font-bold font-mono bg-black/50 px-2 py-0.5 rounded"
          style={{ animation: "blink 1.2s ease-in-out infinite" }}
        >
          {timer}
        </span>
      </div>

      {/* ── LEFT VERTICAL PANEL: Level + RGBY ────────── */}
      <div className="absolute left-0 top-0 bottom-0 w-12 z-10 flex flex-col items-center py-3 gap-2 bg-black/40 backdrop-blur-sm border-r border-white/5">
        {/* Level label */}
        <span className="text-[8px] text-[#A3A3A3] uppercase tracking-wider">Level</span>
        {/* Vertical slider */}
        <div className="flex-1 flex items-center justify-center relative">
          <input
            type="range"
            min={0}
            max={100}
            value={levelValue}
            onChange={(e) => onLevelChange(Number(e.target.value))}
            aria-label="Camera level"
            style={{
              writingMode: "vertical-lr",
              direction: "rtl",
              WebkitAppearance: "slider-vertical",
              width: 3,
              height: 110,
              cursor: "pointer",
              background: `linear-gradient(to top, #F97316 ${levelValue}%, #2A2A2A ${levelValue}%)`,
              borderRadius: 9999,
              outline: "none",
              border: "none",
            } as React.CSSProperties}
          />
        </div>
        <span className="text-[9px] text-[#F97316] font-bold">{levelValue}</span>

        {/* Divider */}
        <div className="w-6 h-px bg-[#2A2A2A]" />

        {/* Color channel buttons */}
        <ChannelButtons active={activeChannel} onToggle={onChannelToggle} />
      </div>

      {/* ── CENTER: Crosshair ────────────────────────── */}
      <Crosshair />

      {/* ── BOTTOM ROW: Histogram + Compass ─────────── */}
      <div className="absolute bottom-3 left-14 right-3 flex items-end justify-between z-10">
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/5">
          <Histogram />
        </div>
        <div className="bg-black/50 backdrop-blur-sm rounded-lg px-3 pt-2 pb-7 border border-white/5">
          <CompassRose />
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   DRONE ICON SVG
══════════════════════════════════════════════════════════ */
function DroneIcon() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden>
      <line x1="22" y1="22" x2="7"  y2="7"  stroke="#555" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="22" x2="37" y2="7"  stroke="#555" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="22" x2="7"  y2="37" stroke="#555" strokeWidth="2" strokeLinecap="round" />
      <line x1="22" y1="22" x2="37" y2="37" stroke="#555" strokeWidth="2" strokeLinecap="round" />
      <circle cx="7"  cy="7"  r="4" stroke="#F97316" strokeWidth="1.5" fill="none" />
      <circle cx="37" cy="7"  r="4" stroke="#F97316" strokeWidth="1.5" fill="none" />
      <circle cx="7"  cy="37" r="4" stroke="#F97316" strokeWidth="1.5" fill="none" />
      <circle cx="37" cy="37" r="4" stroke="#F97316" strokeWidth="1.5" fill="none" />
      <rect x="16" y="16" width="12" height="12" rx="2.5" fill="#252525" stroke="#666" strokeWidth="1.5" />
      <circle cx="22" cy="22" r="2.5" fill="#F97316" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════════════
   RIGHT PANEL
══════════════════════════════════════════════════════════ */
const ALT_LABELS = ["10ML","50ML","100ML","150ML","200ML","250ML","300ML"];
const RES_LABELS = ["2px","4px","6px","8px","10px","12px","14px"];

interface RightPanelProps {
  altIdx: number;
  onAltChange: (v: number) => void;
  resIdx: number;
  onResChange: (v: number) => void;
  isoActive: boolean;
  hdrActive: boolean;
  dvrActive: boolean;
  onToggle: (k: "iso" | "hdr" | "dvr") => void;
}

function RightPanel({
  altIdx, onAltChange, resIdx, onResChange,
  isoActive, hdrActive, dvrActive, onToggle,
}: RightPanelProps) {
  return (
    <div
      className="flex-shrink-0 flex flex-col bg-[#111111] border-l border-[#2A2A2A] overflow-y-auto no-scrollbar"
      style={{ width: 300 }}
    >
      {/* Drone name */}
      <div className="flex items-start justify-between p-4 border-b border-[#2A2A2A]">
        <div className="flex-1 pr-2">
          <h2 className="text-[17px] font-bold text-white leading-tight">DHMR-3200</h2>
          <p className="text-[#A3A3A3] text-[11px] mt-1.5 leading-relaxed">
            We&apos;ve increased the range of droplet size from 50 to 500µm.
          </p>
        </div>
        <DroneIcon />
      </div>

      {/* Battery */}
      <div className="p-4 border-b border-[#2A2A2A]">
        <div className="flex items-center gap-2 mb-2.5">
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
            <rect x="0.75" y="0.75" width="14.5" height="12.5" rx="2.25" stroke="#F97316" strokeWidth="1.5" fill="none" />
            <path d="M15.5 4.5V9.5" stroke="#F97316" strokeWidth="2" strokeLinecap="round" />
            <rect x="2.5" y="2.5" width="7" height="9" rx="1" fill="#F97316" />
          </svg>
          <span className="text-[#F97316] text-[20px] font-bold leading-none">50%</span>
          <div className="ml-auto text-right">
            <div className="text-[11px] text-white font-semibold">2663 / 4366 mAh</div>
            <div className="text-[10px] text-[#A3A3A3]">27°C</div>
          </div>
        </div>
        {/* Battery bar */}
        <div className="w-full h-1.5 bg-[#2A2A2A] rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-[#F97316] rounded-full" />
        </div>
      </div>

      {/* Altitude Slider */}
      <div className="p-4 border-b border-[#2A2A2A]">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[11px] text-[#A3A3A3] uppercase tracking-wider font-medium">
            Altitude limited
          </span>
          <span className="text-[#F97316] text-[12px] font-bold">{ALT_LABELS[altIdx]}</span>
        </div>
        <input
          id="altitude-slider"
          type="range"
          min={0} max={6} step={1}
          value={altIdx}
          onChange={(e) => onAltChange(Number(e.target.value))}
          className="w-full"
          aria-label="Altitude limit selection"
        />
        <div className="flex justify-between mt-1.5 px-0.5">
          {ALT_LABELS.map((lbl, i) => (
            <span
              key={lbl}
              className="text-[8px]"
              style={{ color: i === altIdx ? "#F97316" : "#3A3A3A" }}
            >
              {lbl}
            </span>
          ))}
        </div>
      </div>

      {/* Resolution Slider */}
      <div className="p-4 border-b border-[#2A2A2A]">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[11px] text-[#A3A3A3] uppercase tracking-wider font-medium">
            Resolution px
          </span>
          <span className="text-[#F97316] text-[12px] font-bold">{RES_LABELS[resIdx]}</span>
        </div>
        <input
          id="resolution-slider"
          type="range"
          min={0} max={6} step={1}
          value={resIdx}
          onChange={(e) => onResChange(Number(e.target.value))}
          className="w-full"
          aria-label="Camera resolution selection"
        />
        <div className="flex justify-between mt-1.5 px-0.5">
          {RES_LABELS.map((lbl, i) => (
            <span
              key={lbl}
              className="text-[8px]"
              style={{ color: i === resIdx ? "#F97316" : "#3A3A3A" }}
            >
              {lbl}
            </span>
          ))}
        </div>
      </div>

      {/* ISO / HDR / DVR */}
      <div className="p-4">
        <div className="flex gap-2">
          {(["iso","hdr","dvr"] as const).map((key) => {
            const on = key === "iso" ? isoActive : key === "hdr" ? hdrActive : dvrActive;
            return (
              <button
                key={key}
                id={`toggle-${key}`}
                onClick={() => onToggle(key)}
                aria-pressed={on}
                className="flex-1 py-2.5 rounded-lg text-[11px] font-bold uppercase tracking-widest transition-all duration-200 border"
                style={
                  on
                    ? { background: "#F97316", borderColor: "#F97316", color: "#fff",
                        boxShadow: "0 0 14px rgba(249,115,22,0.4)" }
                    : { background: "#1C1C1C", borderColor: "#2A2A2A", color: "#A3A3A3" }
                }
              >
                {key.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   D-PAD
══════════════════════════════════════════════════════════ */
function DPad({ onPress }: { onPress: (dir: string) => void }) {
  const [pressed, setPressed] = useState<string | null>(null);

  const fire = (dir: string) => {
    setPressed(dir);
    onPress(dir);
    setTimeout(() => setPressed(null), 160);
  };

  const Btn = ({
    dir, rotate,
  }: {
    dir: string;
    rotate: string;
  }) => (
    <button
      id={`dpad-${dir.toLowerCase()}`}
      onMouseDown={() => fire(dir)}
      onTouchStart={() => fire(dir)}
      aria-label={`Move ${dir}`}
      className="w-9 h-9 flex items-center justify-center rounded-lg border transition-all duration-100"
      style={
        pressed === dir
          ? { background: "rgba(249,115,22,0.2)", borderColor: "#F97316",
              color: "#F97316", transform: "scale(0.88)" }
          : { background: "#1C1C1C", borderColor: "#2A2A2A", color: "#A3A3A3" }
      }
    >
      <svg
        width="12" height="12" viewBox="0 0 12 12" fill="currentColor"
        style={{ transform: `rotate(${rotate})` }}
        aria-hidden
      >
        <path d="M6 1.5L11 10H1L6 1.5Z" />
      </svg>
    </button>
  );

  return (
    <div className="flex flex-col items-center gap-1">
      {/* AWB / DISP row */}
      <div className="flex justify-between w-full mb-0.5">
        <button id="dpad-awb"
          className="text-[9px] text-[#A3A3A3] border border-[#2A2A2A] px-2 py-1 rounded-md hover:border-[#F97316]/40 hover:text-white transition-colors">
          AWB
        </button>
        <button id="dpad-disp"
          className="text-[9px] text-[#A3A3A3] border border-[#2A2A2A] px-2 py-1 rounded-md hover:border-[#F97316]/40 hover:text-white transition-colors">
          DISP
        </button>
      </div>
      <Btn dir="UP"    rotate="0deg"    />
      <div className="flex items-center gap-1">
        <Btn dir="LEFT"  rotate="-90deg" />
        <div className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "#161616", border: "1px solid #2A2A2A" }}>
          <div className="w-2 h-2 rounded-full bg-[#2A2A2A]" />
        </div>
        <Btn dir="RIGHT" rotate="90deg"  />
      </div>
      <Btn dir="DOWN"  rotate="180deg"  />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   RESOLUTION ROWS
══════════════════════════════════════════════════════════ */
const RES_ROWS = [
  { id: "res-1", label: "1280:720"  },
  { id: "res-2", label: "1920:1080" },
  { id: "res-3", label: "854:480"   },
  { id: "res-4", label: "640:360"   },
] as const;

function ResolutionRows({
  active, onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[10px] text-[#A3A3A3] uppercase tracking-wider mb-1 font-medium">
        Display resolution
      </span>
      {RES_ROWS.map(({ id, label }) => {
        const isOn = active === id;
        return (
          <button
            key={id}
            id={`display-${id}`}
            onClick={() => onSelect(id)}
            aria-selected={isOn}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg transition-all duration-200 text-left"
            style={
              isOn
                ? { background: "#1C1C1C", border: "1px solid rgba(249,115,22,0.25)" }
                : { background: "transparent", border: "1px solid transparent" }
            }
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: isOn ? "#2DD4BF" : "#2A2A2A" }}
            />
            <span
              className="text-[11px] font-medium flex-1"
              style={{ color: isOn ? "#fff" : "#A3A3A3" }}
            >
              {label}
            </span>
            <div className="flex gap-1.5">
              {isOn && (
                <span className="text-[8px] px-1 py-0.5 rounded text-[#2DD4BF]"
                  style={{ background: "rgba(45,212,191,0.12)" }}>
                  Status
                </span>
              )}
              <span className="text-[8px] text-[#333]">D</span>
              <span className="text-[8px] text-[#333]">C</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   BOTTOM BAR
══════════════════════════════════════════════════════════ */
const STATS = [
  { label: "Speed",       value: "23 km/h" },
  { label: "Lens",        value: "25mm"    },
  { label: "Height",      value: "85 m"    },
  { label: "ISO",         value: "600"     },
  { label: "Flight time", value: "5h 34m"  },
  { label: "Shutter",     value: "180.0"   },
] as const;

interface BottomBarProps {
  videoMode: "video" | "photo";
  onModeChange: (m: "video" | "photo") => void;
  activeRes: string;
  onResSelect: (id: string) => void;
  onDPadPress: (dir: string) => void;
}

function BottomBar({
  videoMode, onModeChange, activeRes, onResSelect, onDPadPress,
}: BottomBarProps) {
  return (
    <div
      className="flex-shrink-0 flex border-t border-[#2A2A2A] bg-[#111111]"
      style={{ height: 188 }}
    >
      {/* 1 ── Video / Photo + map */}
      <div className="flex flex-col gap-2 px-4 py-3 border-r border-[#2A2A2A]" style={{ width: 150 }}>
        <div className="flex rounded-lg overflow-hidden border border-[#2A2A2A]">
          {(["Video","Photo"] as const).map((m) => (
            <button
              key={m}
              id={`mode-${m.toLowerCase()}`}
              onClick={() => onModeChange(m.toLowerCase() as "video" | "photo")}
              aria-pressed={videoMode === m.toLowerCase()}
              className="flex-1 py-1.5 text-[10px] font-bold transition-all duration-200"
              style={
                videoMode === m.toLowerCase()
                  ? { background: "#F97316", color: "#fff" }
                  : { background: "transparent", color: "#A3A3A3" }
              }
            >
              {m}
            </button>
          ))}
        </div>
        {/* Map thumbnail */}
        <div
          className="flex-1 rounded-lg overflow-hidden border border-[#2A2A2A] relative"
          style={{ minHeight: 100 }}
        >
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=300&q=60"
            alt="Satellite map"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ opacity: 0.65 }}
            draggable={false}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#F97316]"
              style={{ boxShadow: "0 0 8px rgba(249,115,22,0.8)" }} />
          </div>
        </div>
      </div>

      {/* 2 ── Real-time stats */}
      <div className="flex-1 px-6 py-3 border-r border-[#2A2A2A]">
        <h3 className="text-[10px] font-bold text-white uppercase tracking-widest mb-3">
          Real time view
        </h3>
        <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
          {STATS.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-[10px] text-[#A3A3A3]">{label}</span>
              <span className="text-[11px] font-bold text-white">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3 ── Display resolution */}
      <div className="px-4 py-3 border-r border-[#2A2A2A]" style={{ width: 210 }}>
        <ResolutionRows active={activeRes} onSelect={onResSelect} />
      </div>

      {/* 4 ── D-Pad */}
      <div className="px-4 py-3 flex items-center justify-center" style={{ width: 150 }}>
        <DPad onPress={onDPadPress} />
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   CONTROLLER TOP NAV
══════════════════════════════════════════════════════════ */
const NAV_LINKS = [
  { label: "Overview",   href: "/" },
  { label: "Controller", href: "/controller" },
  { label: "Routes",     href: "#" },
  { label: "All Drones", href: "#" },
  { label: "Map View",   href: "#" },
] as const;

function ControllerTopNav() {
  return (
    <nav
      className="flex-shrink-0 flex items-center gap-5 px-5 border-b border-[#2A2A2A] bg-[#111111]"
      style={{ height: 48 }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 flex-shrink-0 mr-2">
        <svg width="20" height="24" viewBox="0 0 26 30" fill="none" aria-hidden>
          <path d="M13 0L26 7.5V22.5L13 30L0 22.5V7.5L13 0Z" fill="#F97316"/>
          <path d="M13 8L8.5 16H17.5L13 8Z" fill="#0D0D0D" fillOpacity="0.9"/>
          <rect x="11.5" y="16" width="3" height="5" rx="0.5" fill="#0D0D0D" fillOpacity="0.9"/>
        </svg>
        <span className="font-bold text-[13px] text-white tracking-tight">AG.Drone</span>
      </Link>

      {/* Links */}
      <div className="flex items-center gap-5 flex-1">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="text-[12px] font-medium transition-colors"
            style={{ color: link.href === "/controller" ? "#F97316" : "#A3A3A3" }}
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Right badges */}
      <div className="flex items-center gap-2.5">
        <Pill>
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden>
            <polygon points="5,1 9,9 1,9" stroke="#F97316" strokeWidth="1.2" fill="none"/>
          </svg>
          243.4 km²
        </Pill>
        <Pill>Rain 36°C</Pill>
        <Pill>
          <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"
            style={{ animation: "pulse-dot 1.8s ease-in-out infinite" }} />
          Ongoing&nbsp;<span className="text-[#F97316] font-bold">12</span>
        </Pill>
        <span className="text-[11px] text-[#A3A3A3] font-mono">11:43 AM</span>
      </div>
    </nav>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] text-[#A3A3A3]"
      style={{ background: "#1C1C1C", border: "1px solid #2A2A2A" }}>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════════════════ */
function Toast({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <div
      className="fixed bottom-8 left-1/2 z-50 animate-fade-up"
      style={{ transform: "translateX(-50%)" }}
    >
      <div
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-full text-[12px] text-white"
        style={{
          background: "#1C1C1C",
          border: "1px solid rgba(249,115,22,0.3)",
          boxShadow: "0 4px 24px rgba(0,0,0,0.5)",
        }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
        {message}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   PAGE EXPORT
══════════════════════════════════════════════════════════ */
export default function ControllerPage() {
  const timer               = useTimer(131); // starts at 02:11

  const [altIdx,         setAltIdx]         = useState(4);     // 200ML
  const [resIdx,         setResIdx]         = useState(3);     // 8px
  const [isoActive,      setIsoActive]      = useState(false);
  const [hdrActive,      setHdrActive]      = useState(true);
  const [dvrActive,      setDvrActive]      = useState(false);
  const [activeChannel,  setActiveChannel]  = useState<string | null>(null);
  const [levelValue,     setLevelValue]     = useState(65);
  const [videoMode,      setVideoMode]      = useState<"video"|"photo">("photo");
  const [activeRes,      setActiveRes]      = useState("res-2");
  const [toast,          setToast]          = useState<string | null>(null);
  const toastRef = useRef<ReturnType<typeof setTimeout>|null>(null);

  const handleToggle = useCallback((k: "iso"|"hdr"|"dvr") => {
    if (k === "iso") setIsoActive((v) => !v);
    if (k === "hdr") setHdrActive((v) => !v);
    if (k === "dvr") setDvrActive((v) => !v);
  }, []);

  const handleChannelToggle = useCallback((k: string) => {
    setActiveChannel((prev) => (prev === k ? null : k));
  }, []);

  const handleDPadPress = useCallback((dir: string) => {
    if (toastRef.current) clearTimeout(toastRef.current);
    setToast(`Command sent · ${dir}`);
    toastRef.current = setTimeout(() => setToast(null), 1800);
  }, []);

  useEffect(() => () => { if (toastRef.current) clearTimeout(toastRef.current); }, []);

  return (
    <div
      className="flex flex-col bg-[#0D0D0D] overflow-hidden"
      style={{ width: "100vw", height: "100vh", minWidth: 1200 }}
    >
      <ControllerTopNav />

      {/* Main area */}
      <div className="flex-1 flex overflow-hidden">
        <FeedPanel
          timer={timer}
          activeChannel={activeChannel}
          onChannelToggle={handleChannelToggle}
          levelValue={levelValue}
          onLevelChange={setLevelValue}
        />
        <RightPanel
          altIdx={altIdx}   onAltChange={setAltIdx}
          resIdx={resIdx}   onResChange={setResIdx}
          isoActive={isoActive}
          hdrActive={hdrActive}
          dvrActive={dvrActive}
          onToggle={handleToggle}
        />
      </div>

      <BottomBar
        videoMode={videoMode}
        onModeChange={setVideoMode}
        activeRes={activeRes}
        onResSelect={setActiveRes}
        onDPadPress={handleDPadPress}
      />

      <Toast message={toast} />
    </div>
  );
}
