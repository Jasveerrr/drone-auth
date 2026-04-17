'use client';

import { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { setToken, getUser, signup } from '@/lib/auth';

/* ═══════════════════════════════════════════════════════════
   GLOBAL CSS — keyframes + resets
═══════════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; width: 100%; overflow: hidden; background: #0a0d0a; }

  @keyframes ag-pulse {
    0%, 100% { opacity: 1; transform: scale(1); box-shadow: 0 0 6px rgba(127,169,110,0.6); }
    50%       { opacity: 0.45; transform: scale(1.35); box-shadow: 0 0 14px rgba(127,169,110,0.9); }
  }
  @keyframes ag-live-blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0.25; }
  }
  @keyframes ag-fadein {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes ag-fadein-left {
    from { opacity: 0; transform: translateX(-18px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes ag-fadein-right {
    from { opacity: 0; transform: translateX(18px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes ag-scan-line {
    0%   { top: -2px; opacity: 0; }
    5%   { opacity: 0.55; }
    95%  { opacity: 0.25; }
    100% { top: 100%; opacity: 0; }
  }
  @keyframes ag-dash-flow {
    0%   { stroke-dashoffset: 0; }
    100% { stroke-dashoffset: -80; }
  }
  @keyframes ag-radar-sweep {
    0%   { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes ag-float {
    0%, 100% { transform: translateY(0px); }
    50%       { transform: translateY(-6px); }
  }
  @keyframes ag-grid-fade {
    0%   { opacity: 0; }
    100% { opacity: 1; }
  }
  @keyframes ag-crosshair-rotate {
    0%   { transform: rotate(0deg); }
    100% { transform: rotate(90deg); }
  }
  @keyframes ag-thermal-pulse {
    0%, 100% { opacity: 0.6; }
    50%       { opacity: 1; }
  }
  @keyframes ag-underline-slide {
    from { transform: scaleX(0); transform-origin: left; }
    to   { transform: scaleX(1); transform-origin: left; }
  }

  input::placeholder {
    color: rgba(127,169,110,0.28);
    font-family: 'JetBrains Mono', 'Courier New', monospace;
  }
  input:-webkit-autofill,
  input:-webkit-autofill:hover,
  input:-webkit-autofill:focus {
    -webkit-box-shadow: 0 0 0 1000px rgba(14,20,14,0.98) inset !important;
    -webkit-text-fill-color: #e8f5e2 !important;
    caret-color: #7fa96e;
  }
  button { font-family: 'Space Grotesk', system-ui, sans-serif; }

  .ag-forgot-link {
    position: relative;
    text-decoration: none;
    color: rgba(127,169,110,0.55);
    font-size: 11px;
    transition: color 0.18s ease;
  }
  .ag-forgot-link::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    width: 100%;
    height: 1px;
    background: #7fa96e;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.22s ease;
  }
  .ag-forgot-link:hover {
    color: #9bc48a;
  }
  .ag-forgot-link:hover::after {
    transform: scaleX(1);
  }
`;

/* ═══════════════════════════════════════════════════════════
   GLOBE / SATELLITE LOGO ICON  (same as sign-in page)
═══════════════════════════════════════════════════════════ */
function GlobeSatelliteIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="13" cy="15" r="11" stroke="#7fa96e" strokeWidth="1.4" />
      <path d="M2 15 Q13 9 24 15" stroke="#7fa96e" strokeWidth="1" fill="none" />
      <path d="M2 15 Q13 21 24 15" stroke="#7fa96e" strokeWidth="1" fill="none" />
      <ellipse cx="13" cy="15" rx="4.5" ry="11" stroke="#7fa96e" strokeWidth="1" />
      <line x1="2" y1="15" x2="24" y2="15" stroke="#7fa96e" strokeWidth="0.9" />
      <circle cx="22" cy="4" r="2.2" fill="#7fa96e" />
      <line x1="19.5" y1="4" x2="17" y2="4" stroke="#7fa96e" strokeWidth="1.1" />
      <line x1="24.5" y1="4" x2="27" y2="4" stroke="#7fa96e" strokeWidth="1.1" />
      <path d="M 8 6 Q 16 1 22 6" stroke="rgba(127,169,110,0.45)" strokeWidth="0.9" fill="none" strokeDasharray="2 3" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   EYE ICON — open / closed SVG toggle
═══════════════════════════════════════════════════════════ */
function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="rgba(127,169,110,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ) : (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="rgba(127,169,110,0.6)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   KEY / SSO ICON
═══════════════════════════════════════════════════════════ */
function KeyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(127,169,110,0.7)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   LOCK ICON  (security signal)
═══════════════════════════════════════════════════════════ */
function LockIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="rgba(127,169,110,0.35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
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
        htmlFor="ag-login-email"
        style={{
          display: 'block',
          fontSize: '10.5px',
          fontWeight: 600,
          letterSpacing: '0.13em',
          textTransform: 'uppercase',
          color: focused ? 'rgba(127,169,110,0.85)' : 'rgba(127,169,110,0.5)',
          marginBottom: '8px',
          transition: 'color 0.2s',
          fontFamily: "'Space Grotesk', system-ui, sans-serif",
        }}
      >
        Email
      </label>
      <input
        id="ag-login-email"
        type="email"
        autoComplete="email"
        placeholder="your@email.com"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          background: focused ? 'rgba(127,169,110,0.06)' : '#111611',
          border: `1.5px solid ${focused ? '#7fa96e' : 'rgba(127,169,110,0.16)'}`,
          borderRadius: '10px',
          padding: '13px 16px',
          fontSize: '14px',
          color: '#e8f5e2',
          outline: 'none',
          fontFamily: "'JetBrains Mono', 'Courier New', monospace",
          boxShadow: focused
            ? '0 0 0 3px rgba(127,169,110,0.1), 0 0 20px rgba(127,169,110,0.06)'
            : 'none',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
          letterSpacing: '0.02em',
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   PASSWORD INPUT  (with eye toggle)
═══════════════════════════════════════════════════════════ */
function PasswordInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '8px' }}>
        <label
          htmlFor="ag-login-password"
          style={{
            fontSize: '10.5px',
            fontWeight: 600,
            letterSpacing: '0.13em',
            textTransform: 'uppercase',
            color: focused ? 'rgba(127,169,110,0.85)' : 'rgba(127,169,110,0.5)',
            transition: 'color 0.2s',
            fontFamily: "'Space Grotesk', system-ui, sans-serif",
          }}
        >
          Password
        </label>
      </div>
      <div style={{ position: 'relative' }}>
        <input
          id="ag-login-password"
          type={visible ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="••••••••"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: '100%',
            background: focused ? 'rgba(127,169,110,0.06)' : '#111611',
            border: `1.5px solid ${focused ? '#7fa96e' : 'rgba(127,169,110,0.16)'}`,
            borderRadius: '10px',
            padding: '13px 44px 13px 16px',
            fontSize: '14px',
            color: '#e8f5e2',
            outline: 'none',
            fontFamily: "'JetBrains Mono', 'Courier New', monospace",
            boxShadow: focused
              ? '0 0 0 3px rgba(127,169,110,0.1), 0 0 20px rgba(127,169,110,0.06)'
              : 'none',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease',
            letterSpacing: visible ? '0.02em' : '0.14em',
          }}
        />
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
          style={{
            position: 'absolute',
            right: '13px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'opacity 0.15s',
          }}
        >
          <EyeIcon open={visible} />
        </button>
      </div>
      {/* Forgot password link — right aligned, below field */}
      <div style={{ textAlign: 'right', marginTop: '7px' }}>
        <a href="#" className="ag-forgot-link" tabIndex={0}>
          Forgot password?
        </a>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TACTICAL DRONE FEED SVG OVERLAY
   — Targeting reticle, flight path arcs, golden-ratio grid,
     radar sweep, corner brackets
═══════════════════════════════════════════════════════════ */
function TacticalOverlaySVG() {
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 4 }}
      viewBox="0 0 720 920"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="lg-glow">
          <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <filter id="lg-glow-strong">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        {/* Radar sweep gradient */}
        <linearGradient id="lg-radar-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(127,169,110,0)" />
          <stop offset="100%" stopColor="rgba(127,169,110,0.18)" />
        </linearGradient>
        {/* Thermal amber gradient overlay */}
        <radialGradient id="lg-thermal-grad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(210,130,40,0.12)" />
          <stop offset="60%" stopColor="rgba(180,100,20,0.06)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      {/* ── Thermal tint overlay ── */}
      <rect x="0" y="0" width="720" height="920" fill="url(#lg-thermal-grad)" />

      {/* ── Golden-ratio composition grid (38.2% / 61.8%) ── */}
      <line x1="275" y1="0" x2="275" y2="920" stroke="rgba(210,175,60,0.07)" strokeWidth="0.7" />
      <line x1="445" y1="0" x2="445" y2="920" stroke="rgba(210,175,60,0.07)" strokeWidth="0.7" />
      <line x1="0" y1="352" x2="720" y2="352" stroke="rgba(210,175,60,0.065)" strokeWidth="0.7" />
      <line x1="0" y1="568" x2="720" y2="568" stroke="rgba(210,175,60,0.065)" strokeWidth="0.7" />

      {/* ── Ghost rule-of-thirds ── */}
      <line x1="240" y1="0" x2="240" y2="920" stroke="rgba(255,255,255,0.022)" strokeWidth="0.5" />
      <line x1="480" y1="0" x2="480" y2="920" stroke="rgba(255,255,255,0.022)" strokeWidth="0.5" />
      <line x1="0" y1="307" x2="720" y2="307" stroke="rgba(255,255,255,0.022)" strokeWidth="0.5" />
      <line x1="0" y1="613" x2="720" y2="613" stroke="rgba(255,255,255,0.022)" strokeWidth="0.5" />

      {/* ── Primary TARGETING RETICLE — center of frame ── */}
      {/* Outer ring */}
      <circle cx="360" cy="460" r="54" stroke="rgba(255,255,255,0.28)" strokeWidth="0.9" fill="none" />
      {/* Middle ring */}
      <circle cx="360" cy="460" r="34" stroke="rgba(255,255,255,0.2)" strokeWidth="0.7" fill="none" />
      {/* Inner dot */}
      <circle cx="360" cy="460" r="3.5" fill="rgba(255,255,255,0.55)" filter="url(#lg-glow)" />
      {/* Crosshair lines — horizontal, with gap at center */}
      <line x1="286" y1="460" x2="322" y2="460" stroke="rgba(255,255,255,0.38)" strokeWidth="0.9" strokeLinecap="round" />
      <line x1="398" y1="460" x2="434" y2="460" stroke="rgba(255,255,255,0.38)" strokeWidth="0.9" strokeLinecap="round" />
      {/* Crosshair lines — vertical */}
      <line x1="360" y1="386" x2="360" y2="422" stroke="rgba(255,255,255,0.38)" strokeWidth="0.9" strokeLinecap="round" />
      <line x1="360" y1="498" x2="360" y2="534" stroke="rgba(255,255,255,0.38)" strokeWidth="0.9" strokeLinecap="round" />
      {/* Diagonal tick marks at 45° increments */}
      <line x1="322" y1="422" x2="330" y2="430" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
      <line x1="398" y1="422" x2="390" y2="430" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
      <line x1="322" y1="498" x2="330" y2="490" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
      <line x1="398" y1="498" x2="390" y2="490" stroke="rgba(255,255,255,0.22)" strokeWidth="0.7" />
      {/* Range marks on outer ring */}
      {[0,45,90,135,180,225,270,315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = 50, r2 = 58;
        const x1 = 360 + r1 * Math.cos(rad), y1 = 460 + r1 * Math.sin(rad);
        const x2 = 360 + r2 * Math.cos(rad), y2 = 460 + r2 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.22)" strokeWidth="0.8" />;
      })}

      {/* ── Primary dashed FLIGHT PATH arc (top-down trajectory) ── */}
      <path
        d="M 80 820 Q 260 560 380 210 Q 460 60 590 30"
        fill="none"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.2"
        strokeDasharray="8 6"
        strokeLinecap="round"
        style={{ animation: 'ag-dash-flow 3.5s linear infinite' }}
      />
      {/* Arrow at arc end */}
      <polygon points="590,30 577,42 595,48" fill="rgba(255,255,255,0.5)" />

      {/* ── Secondary arc — returning path (sage green) ── */}
      <path
        d="M 620 860 Q 480 640 380 460 Q 260 260 140 80"
        fill="none"
        stroke="rgba(127,169,110,0.2)"
        strokeWidth="0.85"
        strokeDasharray="3 10"
        strokeLinecap="round"
      />

      {/* ── Tertiary arc — previous pass (amber/warm) ── */}
      <path
        d="M 40 700 Q 200 460 460 180"
        fill="none"
        stroke="rgba(210,150,50,0.14)"
        strokeWidth="0.7"
        strokeDasharray="2 14"
        strokeLinecap="round"
      />

      {/* ── Corner frame brackets ── */}
      <path d="M 22 22 L 22 64 M 22 22 L 64 22" stroke="rgba(127,169,110,0.35)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 698 22 L 698 64 M 698 22 L 656 22" stroke="rgba(127,169,110,0.35)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 22 898 L 22 856 M 22 898 L 64 898" stroke="rgba(127,169,110,0.35)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M 698 898 L 698 856 M 698 898 L 656 898" stroke="rgba(127,169,110,0.35)" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* ── Active drone markers ── */}
      {/* Primary: at center of reticle (the locked target) */}
      <circle cx="380" cy="210" r="5" fill="rgba(255,80,80,0.7)" filter="url(#lg-glow-strong)" />
      <circle cx="380" cy="210" r="14" stroke="rgba(255,80,80,0.3)" strokeWidth="1.1" fill="none" />
      <circle cx="380" cy="210" r="22" stroke="rgba(255,80,80,0.12)" strokeWidth="0.7" fill="none" />
      {/* Secondary drone */}
      <circle cx="180" cy="580" r="4" fill="rgba(127,169,110,0.7)" filter="url(#lg-glow)" />
      <circle cx="180" cy="580" r="12" stroke="rgba(127,169,110,0.25)" strokeWidth="0.9" fill="none" />
      {/* Tertiary drone */}
      <circle cx="560" cy="330" r="3.5" fill="rgba(210,175,60,0.65)" filter="url(#lg-glow)" />
      <circle cx="560" cy="330" r="11" stroke="rgba(210,175,60,0.22)" strokeWidth="0.8" fill="none" />

      {/* ── Radar sweep arc (subtle, bottom-right quadrant) ── */}
      <path
        d="M 620 730 L 680 540 A 180 180 0 0 1 700 730 Z"
        fill="rgba(127,169,110,0.04)"
        stroke="rgba(127,169,110,0.12)"
        strokeWidth="0.6"
      />

      {/* ── Thin scan line ── */}
      <line x1="0" y1="460" x2="720" y2="460" stroke="rgba(127,169,110,0.04)" strokeWidth="1.5" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   TELEMETRY CARD —  floating monospace info box
═══════════════════════════════════════════════════════════ */
interface TelCardProps {
  lines: string[];
  top: string;
  left?: string;
  right?: string;
  delay?: string;
  accent?: string;
}
function TelemetryCard({ lines, top, left, right, delay = '0s', accent = 'rgba(127,169,110,0.22)' }: TelCardProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        right,
        background: 'rgba(6,10,6,0.82)',
        backdropFilter: 'blur(12px)',
        border: `1px solid ${accent}`,
        borderRadius: '7px',
        padding: '9px 13px 10px',
        fontFamily: "'JetBrains Mono', 'Courier New', monospace",
        fontSize: '10.5px',
        color: 'rgba(240,240,236,0.88)',
        lineHeight: 1.7,
        zIndex: 10,
        boxShadow: '0 4px 28px rgba(0,0,0,0.6), 0 0 0 0.5px rgba(127,169,110,0.06) inset',
        animation: `ag-fadein 0.7s ease ${delay} both, ag-float 7s ease-in-out ${delay} infinite`,
        whiteSpace: 'nowrap',
        letterSpacing: '0.01em',
      }}
    >
      {/* accent top line */}
      <div style={{
        position: 'absolute', top: 0, left: '10px', right: '10px', height: '1.5px',
        background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        borderRadius: '2px',
      }} />
      {lines.map((line, i) => (
        <div key={i} style={{ color: i === 0 ? 'rgba(255,255,255,0.92)' : 'rgba(200,220,195,0.65)', fontSize: i === 0 ? '10.5px' : '9.5px' }}>
          {line}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
export function LoginPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');
  const safeRedirect = redirect?.startsWith('/') ? redirect : '/landing';

  const prefillEmail = searchParams.get('email') ?? '';
  const [email, setEmail] = useState(prefillEmail);
  const [password, setPassword] = useState('');
  const [hovLogin, setHovLogin] = useState(false);
  const [hovSSO, setHovSSO] = useState(false);
  const [hovSignup, setHovSignup] = useState(false);

  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) { setError('Enter your email'); return; }

    const stored = getUser();

    if (stored) {
      // Validate email matches stored account
      if (stored.email.toLowerCase() !== email.toLowerCase()) {
        setError('Email not found. Please sign up.');
        return;
      }
      // Email matches — log in
      setToken('dronex_session_' + Date.now());
    } else {
      // No account exists — create a guest profile
      signup({ name: email.split('@')[0], email, phone: '' });
    }

    router.push(safeRedirect);
  };

  // Parallax state for the right panel image
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const panelRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!panelRef.current) return;
    const rect = panelRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setParallax({ x: dx * 3, y: dy * 2.5 });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setParallax({ x: 0, y: 0 });
  }, []);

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
            RIGHT PANEL — Tactical Drone Feed  (rendered first so
            the form panel sits on top of right-edge gradient)
        ══════════════════════════════════════════════════════ */}
        <div
          ref={panelRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            flex: '1',
            minWidth: 0,
            position: 'relative',
            padding: '18px 18px 18px 10px',
            display: 'flex',
            alignItems: 'stretch',
            order: 2,
            animation: 'ag-fadein-right 1s ease 0.25s both',
          }}
        >
          {/* Arched container */}
          <div
            style={{
              flex: 1,
              position: 'relative',
              borderRadius: '28px 28px 18px 18px',
              overflow: 'hidden',
              border: '1px solid rgba(127,169,110,0.1)',
              boxShadow: [
                '0 0 0 1px rgba(127,169,110,0.04) inset',
                '0 28px 80px rgba(0,0,0,0.7)',
                '6px 0 60px rgba(10,13,10,0.5)',
              ].join(', '),
            }}
          >
            {/* ── Aerial photograph — top-down tactical view ── */}
            <img
              src="https://images.unsplash.com/photo-1508444845599-5c89863b1c44?w=1400&q=85&auto=format&fit=crop"
              alt="Top-down aerial drone tactical view of terrain"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center center',
                // Parallax transform
                transform: `translate(${parallax.x}px, ${parallax.y}px) scale(1.04)`,
                transition: 'transform 0.15s ease-out',
                // Thermal / tactical processing look
                filter: 'brightness(0.32) saturate(0.4) hue-rotate(10deg) contrast(1.15)',
              }}
              draggable={false}
            />

            {/* ── Thermal amber-green atmosphere tint ── */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(165deg, rgba(6,16,8,0.55) 0%, rgba(30,18,4,0.22) 45%, rgba(6,18,10,0.7) 100%)',
            }} />

            {/* ── Radial vignette ── */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'radial-gradient(ellipse 80% 75% at 50% 48%, transparent 20%, rgba(4,8,4,0.72) 100%)',
            }} />

            {/* ── Bottom fade-out ── */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '32%',
              background: 'linear-gradient(to top, rgba(10,13,10,0.96) 0%, transparent 100%)',
            }} />

            {/* ── SVG Tactical overlays ── */}
            <TacticalOverlaySVG />

            {/* ── Animated scan line ── */}
            <div style={{
              position: 'absolute', left: 0, right: 0, height: '2px',
              background: 'linear-gradient(90deg, transparent, rgba(127,169,110,0.15), rgba(210,150,50,0.1), transparent)',
              animation: 'ag-scan-line 9s linear 0.8s infinite',
              pointerEvents: 'none',
              zIndex: 5,
            }} />

            {/* ── Telemetry floating cards ── */}
            <TelemetryCard
              lines={['drone_id: AG-07', 'alt: 318m | spd: 42km/h']}
              top="11%"
              left="6%"
              delay="0.5s"
            />
            <TelemetryCard
              lines={['battery: 87%', 'signal: strong']}
              top="28%"
              right="6%"
              delay="0.7s"
              accent="rgba(127,169,110,0.28)"
            />
            <TelemetryCard
              lines={['zone: restricted', 'status: active']}
              top="55%"
              left="8%"
              delay="0.9s"
              accent="rgba(220,60,60,0.35)"
            />
            <TelemetryCard
              lines={['lat: 19.0760° N', 'lon: 72.8777° E']}
              top="70%"
              right="7%"
              delay="1.1s"
            />

            {/* ── "LIVE" badge — top-right of arch panel ── */}
            <div style={{
              position: 'absolute', top: '14px', right: '14px',
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'rgba(10,10,10,0.78)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(200,50,50,0.3)',
              borderRadius: '6px',
              padding: '5px 10px',
              zIndex: 14,
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#c0392b',
                boxShadow: '0 0 8px rgba(192,57,43,0.8)',
                animation: 'ag-live-blink 1.2s ease-in-out infinite',
                flexShrink: 0,
              }} />
              <span style={{
                fontSize: '9px',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.2em',
                color: 'rgba(220,80,80,0.85)',
              }}>
                LIVE
              </span>
            </div>

            {/* ── Top bar — feed identifier ── */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: '48px',
              background: 'linear-gradient(to bottom, rgba(6,10,6,0.78) 0%, transparent 100%)',
              display: 'flex', alignItems: 'center',
              padding: '0 18px', gap: '10px',
              zIndex: 12,
            }}>
              <span style={{
                fontSize: '8px', fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.2em', color: 'rgba(127,169,110,0.45)',
                textTransform: 'uppercase',
              }}>
                TACTICAL FEED — AG/UAV/07 — MISSION: ACTIVE
              </span>
            </div>

            {/* ── Bottom branding strip ── */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: '52px',
              display: 'flex', alignItems: 'flex-end',
              padding: '0 18px 12px',
              zIndex: 12,
            }}>
              <span style={{
                fontSize: '7.5px', fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.12em', color: 'rgba(127,169,110,0.22)',
                textTransform: 'uppercase',
              }}>
                AntiGravity Command Layer — Restricted Operations View — v2.4.1-rc
              </span>
            </div>
          </div>
        </div>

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
            order: 1,
          }}
        >
          {/* Grid texture */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: [
              'linear-gradient(rgba(26,42,26,0.06) 1px, transparent 1px)',
              'linear-gradient(90deg, rgba(26,42,26,0.06) 1px, transparent 1px)',
              'linear-gradient(rgba(26,42,26,0.025) 1px, transparent 1px)',
              'linear-gradient(90deg, rgba(26,42,26,0.025) 1px, transparent 1px)',
            ].join(', '),
            backgroundSize: '72px 72px, 72px 72px, 18px 18px, 18px 18px',
            backgroundPosition: '-1px -1px, -1px -1px, -1px -1px, -1px -1px',
            pointerEvents: 'none',
            animation: 'ag-grid-fade 1.6s ease both',
          }} />

          {/* Radial vignette */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 88% 88% at 30% 52%, transparent 22%, rgba(10,13,10,0.85) 100%)',
          }} />

          {/* Right edge blend */}
          <div style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: '70px',
            background: 'linear-gradient(to right, transparent, rgba(10,13,10,0.55))',
            pointerEvents: 'none',
          }} />

          {/* Content container */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              padding: '40px 52px 32px',
              animation: 'ag-fadein-left 0.9s ease both',
            }}
          >
            {/* ── Logo ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <GlobeSatelliteIcon />
              <span style={{
                fontSize: '16px', fontWeight: 800,
                letterSpacing: '-0.01em', color: '#e8f5e2',
              }}>
                DRONEX
              </span>
              <span style={{
                marginLeft: '2px', fontSize: '7.5px', fontWeight: 700,
                letterSpacing: '0.22em', color: 'rgba(127,169,110,0.42)',
                textTransform: 'uppercase',
                border: '1px solid rgba(127,169,110,0.16)',
                borderRadius: '4px', padding: '2px 6px',
                fontFamily: "'JetBrains Mono', monospace",
              }}>
                CMD
              </span>
            </div>

            {/* ── Hero copy ── */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: '12px' }}>

              {/* Clearance status pill */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(127,169,110,0.07)',
                border: '1px solid rgba(127,169,110,0.15)',
                borderRadius: '100px', padding: '5px 13px',
                marginBottom: '24px', width: 'fit-content',
              }}>
                <span style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: '#7fa96e',
                  boxShadow: '0 0 8px rgba(127,169,110,0.7)',
                  animation: 'ag-pulse 2.2s ease-in-out infinite',
                  flexShrink: 0,
                }} />
                <span style={{
                  fontSize: '9px', fontWeight: 700, letterSpacing: '0.2em',
                  color: 'rgba(127,169,110,0.72)', textTransform: 'uppercase',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  Clearance confirmed
                </span>
              </div>

              {/* Headline */}
              <h1 style={{
                fontSize: 'clamp(26px, 3vw, 40px)',
                fontWeight: 700,
                lineHeight: 1.1,
                color: '#f0f0ec',
                letterSpacing: '-0.022em',
                marginBottom: '14px',
              }}>
                Welcome back,<br />
                <span style={{ color: '#7fa96e' }}>Commander.</span>
              </h1>

              {/* Subtext */}
              <p style={{
                fontSize: '12.5px',
                color: '#4a5c45',
                lineHeight: 1.75,
                maxWidth: '295px',
                letterSpacing: '0.015em',
              }}>
                Access your fleet data, active missions, and research logs.
              </p>
            </div>

            {/* ── Form ── */}
            <form onSubmit={handleLogin} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

              <EmailInput value={email} onChange={setEmail} />
              <PasswordInput value={password} onChange={setPassword} />

              {/* Primary CTA — Log in */}
              <button
                id="ag-login-submit-btn"
                type="submit"
                onMouseEnter={() => setHovLogin(true)}
                onMouseLeave={() => setHovLogin(false)}
                style={{
                  marginTop: '4px',
                  width: '100%',
                  padding: '14px 20px',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '14.5px',
                  fontWeight: 600,
                  cursor: hovLogin ? 'crosshair' : 'pointer',
                  color: '#fff',
                  background: hovLogin
                    ? 'linear-gradient(135deg, #9bc48a 0%, #88b877 50%, #6a9e5a 100%)'
                    : 'linear-gradient(135deg, #7fa96e 0%, #6d9860 50%, #5c8750 100%)',
                  boxShadow: hovLogin
                    ? '0 10px 40px rgba(127,169,110,0.55), 0 2px 12px rgba(0,0,0,0.5)'
                    : '0 4px 22px rgba(127,169,110,0.3), 0 1px 6px rgba(0,0,0,0.4)',
                  transform: hovLogin ? 'translateY(-2px)' : 'translateY(0)',
                  transition: 'all 0.22s ease',
                  letterSpacing: '0.04em',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
              >
                Log in to DRONEX
                <span style={{ fontSize: '16px', lineHeight: 1 }}>→</span>
              </button>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: '2px 0' }}>
                <div style={{ flex: 1, height: '1px', background: 'rgba(127,169,110,0.1)' }} />
                <span style={{
                  fontSize: '8.5px', letterSpacing: '0.18em',
                  color: 'rgba(127,169,110,0.25)', textTransform: 'uppercase',
                  fontFamily: "'JetBrains Mono', monospace",
                }}>
                  or
                </span>
                <div style={{ flex: 1, height: '1px', background: 'rgba(127,169,110,0.1)' }} />
              </div>

              {/* SSO button */}
              <button
                id="ag-sso-btn"
                type="button"
                onMouseEnter={() => setHovSSO(true)}
                onMouseLeave={() => setHovSSO(false)}
                style={{
                  width: '100%',
                  padding: '12px 20px',
                  border: `1.5px solid ${hovSSO ? 'rgba(127,169,110,0.5)' : 'rgba(127,169,110,0.18)'}`,
                  borderRadius: '10px',
                  background: hovSSO ? 'rgba(127,169,110,0.07)' : 'transparent',
                  color: hovSSO ? '#9bc48a' : 'rgba(127,169,110,0.6)',
                  fontSize: '13.5px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  letterSpacing: '0.03em',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                }}
              >
                <KeyIcon />
                Continue with SSO
              </button>

              {/* Bottom row — Sign up */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginTop: '2px' }}>
                <span style={{ fontSize: '12.5px', color: 'rgba(127,169,110,0.38)' }}>
                  Don&apos;t have an account?
                </span>
                <button
                  id="ag-signup-btn"
                  type="button"
                  onClick={() => router.push('/auth')}
                  onMouseEnter={() => setHovSignup(true)}
                  onMouseLeave={() => setHovSignup(false)}
                  style={{
                    padding: '7px 20px',
                    border: `1.5px solid ${hovSignup ? 'rgba(127,169,110,0.5)' : 'rgba(127,169,110,0.2)'}`,
                    borderRadius: '8px',
                    background: hovSignup ? 'rgba(127,169,110,0.08)' : 'transparent',
                    color: hovSignup ? '#b5d9a8' : 'rgba(127,169,110,0.55)',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                    letterSpacing: '0.02em',
                  }}
                >
                  Sign up
                </button>
              </div>
            </form>

            {/* ── Security signals ── */}
            <div style={{
              marginTop: '22px',
              paddingTop: '16px',
              borderTop: '1px solid rgba(127,169,110,0.06)',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}>
              {/* Encryption badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <LockIcon />
                <span style={{
                  fontSize: '10.5px',
                  color: 'rgba(127,169,110,0.3)',
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.04em',
                }}>
                  256-bit encrypted session
                </span>
              </div>

              {/* Last login hint */}
              <span style={{
                fontSize: '9.5px',
                color: 'rgba(127,169,110,0.18)',
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.03em',
              }}>
                Last login: Today, 09:42 AM — Mumbai, IN
              </span>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default function AntiGravityLoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageInner />
    </Suspense>
  );
}
