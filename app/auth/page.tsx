'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { signup } from '@/lib/auth';

/* ═══════════════════════════════════════════════════════════
   KEYFRAMES + GLOBAL RESETS  (injected once into <head>)
═══════════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; width: 100%; overflow: hidden; background: #0a0d0a; }

  @keyframes ag-pulse {
    0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 6px rgba(127,169,110,0.6); }
    50%       { opacity: 0.45; transform: scale(1.35); box-shadow: 0 0 14px rgba(127,169,110,0.9); }
  }
  @keyframes ag-blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.2; }
  }
  @keyframes ag-fadein {
    from { opacity: 0; transform: translateY(22px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes ag-fadein-right {
    from { opacity: 0; transform: translateX(16px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes ag-scan-line {
    0%   { top: -2px; opacity: 0; }
    5%   { opacity: 0.6; }
    95%  { opacity: 0.3; }
    100% { top: 100%; opacity: 0; }
  }
  @keyframes ag-dash-flow {
    0%   { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: -60; }
  }
  @keyframes ag-crosshair-spin {
    0%   { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes ag-float {
    0%, 100% { transform: translateY(0); }
    50%       { transform: translateY(-5px); }
  }
  @keyframes ag-grid-fade {
    0%   { opacity: 0; }
    100% { opacity: 1; }
  }

  input::placeholder { color: rgba(127,169,110,0.28); font-family: 'Space Grotesk', system-ui, sans-serif; }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px rgba(14,20,14,0.98) inset !important;
    -webkit-text-fill-color: #e8f5e2 !important;
    caret-color: #7fa96e;
  }

  a { transition: color 0.15s ease; }
  a:hover { color: #9fc98d !important; }
  button { font-family: 'Space Grotesk', system-ui, sans-serif; }
`;

/* ═══════════════════════════════════════════════════════════
   GLOBE / SATELLITE LOGO ICON
═══════════════════════════════════════════════════════════ */
function GlobeSatelliteIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      {/* Globe sphere */}
      <circle cx="13" cy="15" r="11" stroke="#7fa96e" strokeWidth="1.4" />
      {/* Latitude lines */}
      <path d="M2 15 Q13 9 24 15" stroke="#7fa96e" strokeWidth="1" fill="none" />
      <path d="M2 15 Q13 21 24 15" stroke="#7fa96e" strokeWidth="1" fill="none" />
      {/* Central meridian */}
      <ellipse cx="13" cy="15" rx="4.5" ry="11" stroke="#7fa96e" strokeWidth="1" />
      {/* Equator */}
      <line x1="2" y1="15" x2="24" y2="15" stroke="#7fa96e" strokeWidth="0.9" />
      {/* Satellite dot */}
      <circle cx="22" cy="4" r="2.2" fill="#7fa96e" />
      {/* Satellite panel lines */}
      <line x1="19.5" y1="4" x2="17" y2="4" stroke="#7fa96e" strokeWidth="1.1" />
      <line x1="24.5" y1="4" x2="27" y2="4" stroke="#7fa96e" strokeWidth="1.1" />
      {/* Orbit arc */}
      <path d="M 8 6 Q 16 1 22 6" stroke="rgba(127,169,110,0.45)" strokeWidth="0.9" fill="none" strokeDasharray="2 3" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   EMAIL INPUT
═══════════════════════════════════════════════════════════ */
function EmailInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label
        htmlFor="ag-email"
        style={{
          display: 'block',
          fontSize: '10.5px',
          fontWeight: 600,
          letterSpacing: '0.13em',
          textTransform: 'uppercase',
          color: focused ? 'rgba(127,169,110,0.85)' : 'rgba(127,169,110,0.55)',
          marginBottom: '9px',
          transition: 'color 0.2s',
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
        }}
      >
        Email
      </label>
      <input
        id="ag-email"
        type="email"
        autoComplete="email"
        placeholder="Your email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          background: focused ? 'rgba(127,169,110,0.055)' : 'rgba(127,169,110,0.03)',
          border: `1.5px solid ${focused ? 'rgba(127,169,110,0.5)' : 'rgba(127,169,110,0.16)'}`,
          borderRadius: '10px',
          padding: '13px 16px',
          fontSize: '14px',
          color: '#e8f5e2',
          outline: 'none',
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
          boxShadow: focused
            ? '0 0 0 3px rgba(127,169,110,0.09), 0 0 24px rgba(127,169,110,0.05)'
            : 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s, background 0.2s',
          letterSpacing: '0.01em',
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SVG PANEL OVERLAY — grid + trajectory arcs
═══════════════════════════════════════════════════════════ */
function PanelOverlaySVG() {
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 4 }}
      viewBox="0 0 720 920"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="ag-glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* ── Golden-ratio grid verticals (38.2% / 61.8%) ── */}
      <line x1="275" y1="0" x2="275" y2="920" stroke="rgba(210,185,90,0.08)" strokeWidth="0.8" />
      <line x1="445" y1="0" x2="445" y2="920" stroke="rgba(210,185,90,0.08)" strokeWidth="0.8" />
      {/* horizontals */}
      <line x1="0" y1="352" x2="720" y2="352" stroke="rgba(210,185,90,0.07)" strokeWidth="0.8" />
      <line x1="0" y1="568" x2="720" y2="568" stroke="rgba(210,185,90,0.07)" strokeWidth="0.8" />

      {/* ── Rule-of-thirds ghost grid ── */}
      <line x1="240" y1="0" x2="240" y2="920" stroke="rgba(255,255,255,0.025)" strokeWidth="0.6" />
      <line x1="480" y1="0" x2="480" y2="920" stroke="rgba(255,255,255,0.025)" strokeWidth="0.6" />
      <line x1="0" y1="307" x2="720" y2="307" stroke="rgba(255,255,255,0.025)" strokeWidth="0.6" />
      <line x1="0" y1="613" x2="720" y2="613" stroke="rgba(255,255,255,0.025)" strokeWidth="0.6" />

      {/* ── Crosshair circles at golden-ratio intersections ── */}
      {([[275,352],[445,352],[275,568],[445,568]] as [number,number][]).map(([cx,cy],i) => (
        <g key={i} filter="url(#ag-glow)">
          <circle cx={cx} cy={cy} r="18" stroke="rgba(210,185,90,0.14)" strokeWidth="0.7" fill="none" />
          <circle cx={cx} cy={cy} r="4"  fill="rgba(210,185,90,0.22)" />
          <line x1={cx-26} y1={cy} x2={cx-8}  y2={cy} stroke="rgba(210,185,90,0.18)" strokeWidth="0.7" />
          <line x1={cx+8}  y1={cy} x2={cx+26} y2={cy} stroke="rgba(210,185,90,0.18)" strokeWidth="0.7" />
          <line x1={cx} y1={cy-26} x2={cx} y2={cy-8}  stroke="rgba(210,185,90,0.18)" strokeWidth="0.7" />
          <line x1={cx} y1={cy+8}  x2={cx} y2={cy+26} stroke="rgba(210,185,90,0.18)" strokeWidth="0.7" />
        </g>
      ))}

      {/* ── Primary dashed trajectory arc (flight path) ── */}
      <path
        d="M 60 880 Q 180 560 380 320 Q 530 180 660 70"
        fill="none"
        stroke="rgba(255,255,255,0.42)"
        strokeWidth="1.3"
        strokeDasharray="7 6"
        strokeLinecap="round"
        style={{ animation: 'ag-dash-flow 4s linear infinite' }}
      />

      {/* Arrow tip at arc end */}
      <polygon points="660,70 647,83 667,89" fill="rgba(255,255,255,0.48)" />

      {/* ── Secondary arc (green tint) ── */}
      <path
        d="M 40 820 Q 300 600 580 230"
        fill="none"
        stroke="rgba(127,169,110,0.22)"
        strokeWidth="0.9"
        strokeDasharray="3 9"
        strokeLinecap="round"
      />

      {/* ── Tertiary scan sweep ── */}
      <path
        d="M 120 760 Q 360 500 640 160"
        fill="none"
        stroke="rgba(210,185,90,0.11)"
        strokeWidth="0.7"
        strokeDasharray="2 12"
        strokeLinecap="round"
      />

      {/* ── Corner frame brackets ── */}
      <path d="M 24 24 L 24 62 M 24 24 L 62 24" stroke="rgba(127,169,110,0.32)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M 696 24 L 696 62 M 696 24 L 658 24" stroke="rgba(127,169,110,0.32)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M 24 896 L 24 858 M 24 896 L 62 896" stroke="rgba(127,169,110,0.32)" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M 696 896 L 696 858 M 696 896 L 658 896" stroke="rgba(127,169,110,0.32)" strokeWidth="1.4" fill="none" strokeLinecap="round" />

      {/* ── Drone unit marker dots ── */}
      <circle cx="380" cy="320" r="5"  fill="rgba(127,169,110,0.65)" filter="url(#ag-glow)" />
      <circle cx="380" cy="320" r="13" stroke="rgba(127,169,110,0.28)" strokeWidth="1.1" fill="none" />
      <circle cx="200" cy="560" r="3.5" fill="rgba(255,255,255,0.45)" />
      <circle cx="200" cy="560" r="10" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" fill="none" />
      <circle cx="540" cy="210" r="3" fill="rgba(210,185,90,0.5)" filter="url(#ag-glow)" />
      <circle cx="540" cy="210" r="9" stroke="rgba(210,185,90,0.2)" strokeWidth="0.8" fill="none" />

      {/* ── Thin horizontal scan line ── */}
      <line x1="0" y1="460" x2="720" y2="460" stroke="rgba(127,169,110,0.055)" strokeWidth="1.8" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   TELEMETRY ANNOTATION BOX
═══════════════════════════════════════════════════════════ */
interface AnnotationProps {
  label: string;
  value: string;
  unit?: string;
  top: string;
  left?: string;
  right?: string;
  pulse?: boolean;
  delay?: string;
}

function Annotation({ label, value, unit, top, left, right, pulse, delay = '0s' }: AnnotationProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        right,
        background: 'rgba(8, 12, 8, 0.86)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(127,169,110,0.22)',
        borderRadius: '7px',
        padding: '8px 13px 9px',
        fontFamily: "'JetBrains Mono', 'Courier New', monospace",
        display: 'flex',
        flexDirection: 'column',
        gap: '3px',
        zIndex: 10,
        boxShadow: '0 4px 28px rgba(0,0,0,0.55), 0 0 0 0.5px rgba(127,169,110,0.08) inset',
        animation: `ag-fadein-right 0.7s ease ${delay} both, ag-float 6s ease-in-out ${delay} infinite`,
        minWidth: '90px',
      }}
    >
      {/* top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: '12px', right: '12px', height: '1.5px',
        background: 'linear-gradient(90deg, transparent, rgba(127,169,110,0.4), transparent)',
        borderRadius: '2px',
      }} />

      <span style={{ fontSize: '7.5px', letterSpacing: '0.18em', color: 'rgba(127,169,110,0.55)', textTransform: 'uppercase' }}>
        {label}
      </span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
        <span style={{ fontSize: '16px', fontWeight: 700, color: '#e8f5e2', lineHeight: 1 }}>
          {value}
        </span>
        {unit && (
          <span style={{ fontSize: '9px', color: 'rgba(127,169,110,0.5)', letterSpacing: '0.06em' }}>
            {unit}
          </span>
        )}
      </div>
      {pulse && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '1px' }}>
          <span style={{
            width: 5, height: 5, borderRadius: '50%',
            background: '#7fa96e',
            boxShadow: '0 0 6px rgba(127,169,110,0.7)',
            animation: 'ag-pulse 2s ease-in-out infinite',
            flexShrink: 0,
          }} />
          <span style={{ fontSize: '7px', color: 'rgba(127,169,110,0.5)', letterSpacing: '0.14em' }}>LIVE</span>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
═══════════════════════════════════════════════════════════ */
export default function AntiGravityLoginPage() {
  const router = useRouter();

  // ── Signup step state ──
  const [step,     setStep]     = useState<1 | 2>(1);
  const [email,    setEmail]    = useState('');
  const [name,     setName]     = useState('');
  const [phone,    setPhone]    = useState('');
  const [password, setPassword] = useState('');

  const [hovContinue, setHovContinue] = useState(false);
  const [hovLogin,    setHovLogin]    = useState(false);
  const scanRef = useRef<HTMLDivElement>(null);

  // ── Step 1: capture email → go to step 2 ──
  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStep(2);
  };

  // ── Step 2: full signup ──
  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !password) return;
    signup({ name, email, phone });
    router.push('/get-quote');
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />

      <main
        style={{
          display: 'flex',
          width: '100vw',
          height: '100vh',
          overflow: 'hidden',
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
          background: '#0a0d0a',
        }}
      >
        {/* ══════════════════════════════════════════════════════
            LEFT PANEL — Login form
        ══════════════════════════════════════════════════════ */}
        <div
          style={{
            flex: '0 0 46%',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            background: '#0a0d0a',
            overflow: 'hidden',
          }}
        >
          {/* Graph-paper grid texture overlay — major + minor lines */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: [
                'linear-gradient(rgba(127,169,110,0.038) 1px, transparent 1px)',
                'linear-gradient(90deg, rgba(127,169,110,0.038) 1px, transparent 1px)',
                'linear-gradient(rgba(127,169,110,0.016) 1px, transparent 1px)',
                'linear-gradient(90deg, rgba(127,169,110,0.016) 1px, transparent 1px)',
              ].join(', '),
              backgroundSize: '72px 72px, 72px 72px, 18px 18px, 18px 18px',
              backgroundPosition: '-1px -1px, -1px -1px, -1px -1px, -1px -1px',
              pointerEvents: 'none',
              animation: 'ag-grid-fade 1.4s ease both',
            }}
          />

          {/* Radial vignette — softens grid edges */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 90% 90% at 25% 55%, transparent 20%, rgba(10,13,10,0.82) 100%)',
          }} />

          {/* Right edge gradient blending into right panel */}
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: '80px',
            background: 'linear-gradient(to right, transparent, rgba(10,13,10,0.6))',
            pointerEvents: 'none',
          }} />

          {/* Content */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              padding: '44px 56px 36px',
              animation: 'ag-fadein 0.9s ease both',
            }}
          >
            {/* ── Logo ─────────────────────────────────── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <GlobeSatelliteIcon />
              <span style={{
                fontSize: '16px',
                fontWeight: 800,
                letterSpacing: '-0.01em',
                color: '#e8f5e2',
              }}>
                DRONEX
              </span>
              <span style={{
                marginLeft: '2px',
                fontSize: '7.5px',
                fontWeight: 700,
                letterSpacing: '0.22em',
                color: 'rgba(127,169,110,0.45)',
                textTransform: 'uppercase',
                border: '1px solid rgba(127,169,110,0.18)',
                borderRadius: '4px',
                padding: '2px 6px',
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                BETA
              </span>
            </div>

            {/* ── Spacer + Hero copy ────────────────────── */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: '16px' }}>

              {/* Status pill */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(127,169,110,0.07)',
                border: '1px solid rgba(127,169,110,0.16)',
                borderRadius: '100px', padding: '5px 13px',
                marginBottom: '26px',
                width: 'fit-content',
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: '#7fa96e',
                  boxShadow: '0 0 8px rgba(127,169,110,0.7)',
                  animation: 'ag-pulse 2.4s ease-in-out infinite',
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: '9px', fontWeight: 700,
                  letterSpacing: '0.2em', color: 'rgba(127,169,110,0.75)',
                  textTransform: 'uppercase',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  All systems nominal
                </span>
              </div>

              {/* Headline */}
              <h1 style={{
                fontSize: 'clamp(28px, 3.2vw, 44px)',
                fontWeight: 800,
                lineHeight: 1.08,
                color: '#f0f7ed',
                letterSpacing: '-0.025em',
                marginBottom: '18px',
              }}>
                We track the skies<br />
                <span style={{ color: '#7fa96e' }}>so your mission</span><br />
                doesn&apos;t have to.
              </h1>

              {/* Subtext */}
              <p style={{
                fontSize: '13px',
                color: 'rgba(127,169,110,0.6)',
                lineHeight: 1.72,
                maxWidth: '300px',
                letterSpacing: '0.015em',
              }}>
                Drone telemetry, flight logs, and aerial research — all in one place.
              </p>
            </div>

            {/* ── Form ─────────────────────────────────── */}
            {step === 1 ? (
              /* STEP 1 — Email */
              <form
                onSubmit={handleContinue}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: '0' }}
              >
                <EmailInput value={email} onChange={setEmail} />

                {/* Primary CTA */}
                <button
                  id="ag-continue-btn"
                  type="submit"
                  onMouseEnter={() => setHovContinue(true)}
                  onMouseLeave={() => setHovContinue(false)}
                  style={{
                    marginTop: '14px',
                    width: '100%',
                    padding: '14px 20px',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    color: hovContinue ? '#fff' : '#0f1a0f',
                    background: hovContinue
                      ? 'linear-gradient(135deg, #9fc98d 0%, #7fa96e 60%, #5d8552 100%)'
                      : 'linear-gradient(135deg, #8aba7a 0%, #7fa96e 60%, #638f52 100%)',
                    boxShadow: hovContinue
                      ? '0 8px 36px rgba(127,169,110,0.5), 0 2px 10px rgba(0,0,0,0.5)'
                      : '0 4px 20px rgba(127,169,110,0.28), 0 1px 6px rgba(0,0,0,0.4)',
                    transform: hovContinue ? 'translateY(-2px)' : 'translateY(0)',
                    transition: 'all 0.22s ease',
                    letterSpacing: '0.025em',
                  }}
                >
                  Continue with email
                </button>
              </form>
            ) : (
              /* STEP 2 — Name / Phone / Password */
              <form
                onSubmit={handleSignup}
                noValidate
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                {/* Back link */}
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    color: 'rgba(127,169,110,0.6)', fontSize: '12px',
                    textAlign: 'left', padding: 0, marginBottom: 4,
                    fontFamily: "'Space Grotesk', system-ui, sans-serif",
                  }}
                >
                  ← Back
                </button>

                {/* Readonly email badge */}
                <div style={{
                  padding: '8px 14px',
                  background: 'rgba(127,169,110,0.06)',
                  border: '1px solid rgba(127,169,110,0.16)',
                  borderRadius: 8,
                  fontSize: 12,
                  color: 'rgba(127,169,110,0.7)',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  {email}
                </div>

                {(['Name', 'Phone', 'Password'] as const).map((label) => {
                  const val   = label === 'Name' ? name : label === 'Phone' ? phone : password;
                  const setFn = label === 'Name' ? setName : label === 'Phone' ? setPhone : setPassword;
                  return (
                    <div key={label}>
                      <label style={{
                        display: 'block', fontSize: '10px', fontWeight: 600,
                        letterSpacing: '0.13em', textTransform: 'uppercase',
                        color: 'rgba(127,169,110,0.55)', marginBottom: 7,
                        fontFamily: "'Space Grotesk', system-ui, sans-serif",
                      }}>{label}</label>
                      <input
                        type={label === 'Password' ? 'password' : label === 'Phone' ? 'tel' : 'text'}
                        value={val}
                        onChange={(e) => setFn(e.target.value)}
                        placeholder={label === 'Name' ? 'Full name' : label === 'Phone' ? '+91 XXXXX XXXXX' : '••••••••'}
                        style={{
                          width: '100%',
                          background: 'rgba(127,169,110,0.03)',
                          border: '1.5px solid rgba(127,169,110,0.16)',
                          borderRadius: 10, padding: '12px 16px',
                          fontSize: 14, color: '#e8f5e2', outline: 'none',
                          fontFamily: "'Space Grotesk', system-ui, sans-serif",
                          transition: 'border-color 0.2s',
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = 'rgba(127,169,110,0.5)')}
                        onBlur={(e)  => (e.currentTarget.style.borderColor = 'rgba(127,169,110,0.16)')}
                      />
                    </div>
                  );
                })}

                <button
                  id="ag-signup-submit-btn"
                  type="submit"
                  onMouseEnter={() => setHovContinue(true)}
                  onMouseLeave={() => setHovContinue(false)}
                  style={{
                    marginTop: '6px',
                    width: '100%',
                    padding: '14px 20px',
                    border: 'none',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    color: hovContinue ? '#fff' : '#0f1a0f',
                    background: hovContinue
                      ? 'linear-gradient(135deg, #9fc98d 0%, #7fa96e 60%, #5d8552 100%)'
                      : 'linear-gradient(135deg, #8aba7a 0%, #7fa96e 60%, #638f52 100%)',
                    boxShadow: hovContinue
                      ? '0 8px 36px rgba(127,169,110,0.5), 0 2px 10px rgba(0,0,0,0.5)'
                      : '0 4px 20px rgba(127,169,110,0.28), 0 1px 6px rgba(0,0,0,0.4)',
                    transition: 'all 0.22s ease',
                    letterSpacing: '0.025em',
                  }}
                >
                  Create account →
                </button>
              </form>
            )}




            {/* ── Already have an account? ─────────────── */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginTop: '16px' }}>
              <span style={{
                fontSize: '12.5px',
                color: 'rgba(127,169,110,0.38)',
                fontFamily: "'Space Grotesk', system-ui, sans-serif",
              }}>
                Already have an account?
              </span>
              <button
                id="ag-login-switch-btn"
                type="button"
                onClick={() => router.push('/login' + (email ? '?email=' + encodeURIComponent(email) : ''))}
                onMouseEnter={() => setHovLogin(true)}
                onMouseLeave={() => setHovLogin(false)}
                style={{
                  padding: '6px 18px',
                  border: `1.5px solid ${hovLogin ? 'rgba(127,169,110,0.5)' : 'rgba(127,169,110,0.2)'}`,
                  borderRadius: '8px',
                  background: hovLogin ? 'rgba(127,169,110,0.08)' : 'transparent',
                  color: hovLogin ? '#b5d9a8' : 'rgba(127,169,110,0.55)',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  letterSpacing: '0.02em',
                  fontFamily: "'Space Grotesk', system-ui, sans-serif",
                }}
              >
                Log in
              </button>
            </div>

            {/* ── Footer metadata ─────────────────────── */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              marginTop: '32px', paddingTop: '18px',
              borderTop: '1px solid rgba(127,169,110,0.07)',
            }}>
              <div style={{ display: 'flex', gap: '18px' }}>
                {['Docs', 'Status', 'API'].map((lbl) => (
                  <a key={lbl} href="#" style={{
                    fontSize: '10px', color: 'rgba(127,169,110,0.3)',
                    textDecoration: 'none', letterSpacing: '0.09em',
                  }}>
                    {lbl}
                  </a>
                ))}
              </div>
              <span style={{
                fontSize: '9.5px', color: 'rgba(127,169,110,0.22)',
                fontFamily: "'JetBrains Mono', monospace", letterSpacing: '0.05em',
              }}>
                v2.4.1-rc
              </span>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════
            RIGHT PANEL — Arched aerial image + overlays
        ══════════════════════════════════════════════════════ */}
        <div
          style={{
            flex: '1',
            minWidth: 0,
            position: 'relative',
            padding: '18px 18px 18px 10px',
            display: 'flex',
            alignItems: 'stretch',
            animation: 'ag-fadein-right 1s ease 0.2s both',
          }}
        >
          {/* Arched container */}
          <div
            style={{
              flex: 1,
              position: 'relative',
              borderRadius: '28px 28px 18px 18px',
              overflow: 'hidden',
              border: '1px solid rgba(127,169,110,0.12)',
              boxShadow: [
                '0 0 0 1px rgba(127,169,110,0.05) inset',
                '0 28px 80px rgba(0,0,0,0.65)',
                '-6px 0 60px rgba(10,13,10,0.5)',
              ].join(', '),
            }}
          >
            {/* Aerial photograph */}
            <img
              src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1400&q=85&auto=format&fit=crop"
              alt="Aerial drone perspective showing dark sky"
              style={{
                position: 'absolute', inset: 0,
                width: '100%', height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 30%',
                filter: 'brightness(0.38) saturate(0.6) hue-rotate(25deg)',
              }}
              draggable={false}
            />

            {/* Dark green atmosphere tint */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(155deg, rgba(8,18,10,0.6) 0%, rgba(4,12,6,0.28) 38%, rgba(8,22,10,0.72) 100%)',
            }} />

            {/* Radial vignette — deep edges */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse 78% 72% at 52% 42%, transparent 18%, rgba(4,8,4,0.7) 100%)',
            }} />

            {/* Bottom fade */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: '35%',
              background: 'linear-gradient(to top, rgba(10,13,10,0.95) 0%, transparent 100%)',
            }} />

            {/* SVG overlays */}
            <PanelOverlaySVG />

            {/* Animated scan line */}
            <div
              ref={scanRef}
              style={{
                position: 'absolute', left: 0, right: 0, height: '2px',
                background: 'linear-gradient(90deg, transparent, rgba(127,169,110,0.18), rgba(127,169,110,0.06), transparent)',
                animation: 'ag-scan-line 8s linear 1s infinite',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            />

            {/* ── Telemetry annotation boxes ── */}
            <Annotation label="altitude" value="412"  unit="m"   top="12%" left="7%"  pulse  delay="0.4s" />
            <Annotation label="status"   value="100"  unit="%"   top="30%" right="7%" delay="0.6s" />
            <Annotation label="unit"     value="13"              top="56%" left="10%" pulse  delay="0.8s" />
            <Annotation label="velocity" value="24.3" unit="m/s" top="70%" right="9%" delay="1s"   />
            <Annotation label="heading"  value="NNW"             top="16%" right="11%" delay="0.5s" />

            {/* ── Top bar (panel chrome) ── */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              height: '46px',
              background: 'linear-gradient(to bottom, rgba(8,12,8,0.72) 0%, transparent 100%)',
              display: 'flex', alignItems: 'center',
              padding: '0 18px', gap: '10px',
              zIndex: 12,
            }}>
              <span style={{
                fontSize: '8.5px', fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.18em', color: 'rgba(127,169,110,0.52)',
                textTransform: 'uppercase',
              }}>
                LIVE FEED — AG/UAV/13
              </span>
              <div style={{ flex: 1 }} />
              {/* rec dot */}
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#dc2626',
                boxShadow: '0 0 8px rgba(220,38,38,0.7)',
                animation: 'ag-blink 1.4s ease-in-out infinite',
                flexShrink: 0,
              }} />
              <span style={{
                fontSize: '8.5px', fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.14em', color: 'rgba(220,38,38,0.7)',
              }}>
                REC
              </span>
            </div>

            {/* ── Bottom branding bar ── */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              height: '64px',
              display: 'flex', alignItems: 'flex-end',
              padding: '0 18px 14px',
              zIndex: 12,
            }}>
              <span style={{
                fontSize: '8px', fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.13em', color: 'rgba(127,169,110,0.25)',
                textTransform: 'uppercase',
              }}>
                AntiGravity Aerial Intelligence Platform — Restricted Telemetry View
              </span>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
