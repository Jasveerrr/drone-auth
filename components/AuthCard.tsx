'use client';

import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

/* ─── Icons ──────────────────────────────────────────────────────────────────── */

const EyeOpen = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeClosed = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

const GoogleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const DiscordIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
);

const WifiIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

/* ─── Types ──────────────────────────────────────────────────────────────────── */

type Tab = 'signin' | 'join';

/* ─── Small reusable input ───────────────────────────────────────────────────── */

function Field({
  label,
  type,
  placeholder,
  id,
}: {
  label: string;
  type: string;
  placeholder: string;
  id: string;
}) {
  const [focused, setFocused] = useState(false);
  const [showPwd, setShowPwd] = useState(false);
  const isPwd = type === 'password';

  return (
    <div>
      <label
        htmlFor={id}
        style={{
          display: 'block',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.08em',
          color: 'rgba(255,255,255,0.35)',
          textTransform: 'uppercase',
          marginBottom: '6px',
        }}
      >
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <input
          id={id}
          type={isPwd && showPwd ? 'text' : type}
          placeholder={placeholder}
          autoComplete={isPwd ? 'current-password' : type === 'email' ? 'email' : 'name'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{
            width: '100%',
            boxSizing: 'border-box',
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${focused ? 'rgba(249,115,22,0.55)' : 'rgba(255,255,255,0.08)'}`,
            borderRadius: '12px',
            padding: isPwd ? '13px 46px 13px 16px' : '13px 16px',
            fontSize: '14px',
            color: '#fff',
            outline: 'none',
            fontFamily: 'Inter, system-ui, sans-serif',
            boxShadow: focused ? '0 0 0 3px rgba(249,115,22,0.1)' : 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
          }}
        />
        {isPwd && (
          <button
            type="button"
            tabIndex={-1}
            onClick={() => setShowPwd(v => !v)}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'rgba(255,255,255,0.35)',
              display: 'flex',
              padding: 0,
            }}
          >
            {showPwd ? <EyeOpen /> : <EyeClosed />}
          </button>
        )}
      </div>
    </div>
  );
}

/* ─── Social button ──────────────────────────────────────────────────────────── */

function SocialBtn({ icon, label }: { icon: React.ReactNode; label: string }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      title={label}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '7px',
        padding: '11px 0',
        background: hov ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${hov ? 'rgba(249,115,22,0.22)' : 'rgba(255,255,255,0.07)'}`,
        borderRadius: '11px',
        cursor: 'pointer',
        color: hov ? '#fff' : 'rgba(255,255,255,0.55)',
        fontSize: '12px',
        fontWeight: 500,
        fontFamily: 'Inter, system-ui, sans-serif',
        transition: 'all 0.18s ease',
      }}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

/* ─── Main component ─────────────────────────────────────────────────────────── */

export default function AuthCard() {
  const [tab, setTab]       = useState<Tab>('signin');
  const [trusted, setTrusted] = useState(false);
  const [hovLaunch, setHovLaunch] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  /* entry animation */
  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out', delay: 0.3 }
      );
    }
  }, []);

  /* tab crossfade */
  const switchTab = (t: Tab) => {
    if (t === tab) return;
    if (formRef.current) {
      gsap.to(formRef.current, {
        opacity: 0, y: -6, duration: 0.14,
        onComplete: () => {
          setTab(t);
          gsap.to(formRef.current, { opacity: 1, y: 0, duration: 0.2 });
        },
      });
    } else {
      setTab(t);
    }
  };

  /* ─── Styles ──────────────────────────────────────────────────────────────── */

  return (
    /* overlay — dark gradient + vignette */
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 5,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        /* radial vignette */
        background:
          'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.65) 100%)',
      }}
    >
      {/* tint gradient bottom */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(160deg, rgba(15,10,5,0.45) 0%, rgba(0,0,0,0) 50%, rgba(249,115,22,0.06) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* The card itself */}
      <div
        ref={cardRef}
        style={{
          position: 'relative',
          pointerEvents: 'all',
          width: '100%',
          maxWidth: '448px',
          margin: '0 16px',
          background: 'rgba(8, 8, 12, 0.80)',
          backdropFilter: 'blur(36px) saturate(180%)',
          WebkitBackdropFilter: 'blur(36px) saturate(180%)',
          border: '1px solid rgba(255,255,255,0.07)',
          borderRadius: '24px',
          padding: '40px 44px 36px',
          boxShadow: [
            '0 0 0 0.5px rgba(249,115,22,0.08) inset',
            '0 40px 100px rgba(0,0,0,0.75)',
            '0 0 80px rgba(249,115,22,0.03)',
          ].join(', '),
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#fff',
          opacity: 0,                   /* GSAP animates this to 1 */
          overflowY: 'auto',
          maxHeight: '96vh',
        }}
      >

        {/* ── Badge ─────────────────────────────────────────────────────────── */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '7px',
            background: 'rgba(249,115,22,0.09)',
            border: '1px solid rgba(249,115,22,0.22)',
            borderRadius: '100px',
            padding: '5px 14px',
            marginBottom: '22px',
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#F97316',
              boxShadow: '0 0 8px #F97316',
              flexShrink: 0,
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          <span
            style={{
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.14em',
              color: '#FB923C',
              textTransform: 'uppercase',
            }}
          >
            DroneOS Secure Node
          </span>
        </div>

        {/* ── Heading ───────────────────────────────────────────────────────── */}
        <h1
          style={{
            fontSize: '24px',
            fontWeight: 800,
            lineHeight: 1.25,
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #ffffff 35%, #F97316 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Enter the autonomous<br />flight deck
        </h1>

        <p
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.38)',
            lineHeight: 1.65,
            marginBottom: '28px',
          }}
        >
          Access the command layer for next-generation drone operations
          with encrypted biometric-grade sign-in.
        </p>

        {/* ── Tabs ──────────────────────────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            gap: '4px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '14px',
            padding: '4px',
            marginBottom: '26px',
          }}
        >
          {(['signin', 'join'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => switchTab(t)}
              style={{
                flex: 1,
                padding: '10px 0',
                border: 'none',
                borderRadius: '11px',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '13px',
                fontWeight: tab === t ? 600 : 400,
                cursor: 'pointer',
                transition: 'all 0.22s ease',
                background: tab === t
                  ? 'linear-gradient(135deg, #F97316, #EA580C)'
                  : 'transparent',
                color: tab === t ? '#fff' : 'rgba(255,255,255,0.38)',
                boxShadow: tab === t ? '0 3px 14px rgba(249,115,22,0.35)' : 'none',
              }}
            >
              {t === 'signin' ? 'Sign In' : 'Join'}
            </button>
          ))}
        </div>

        {/* ── Form ──────────────────────────────────────────────────────────── */}
        <div ref={formRef}>
          <form onSubmit={e => e.preventDefault()} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '16px' }}>
              {tab === 'join' && (
                <Field id="fd-name"    label="Pilot Name"    type="text"     placeholder="Your full name" />
              )}
              <Field id="fd-email"   label="Email"          type="email"    placeholder="hey@youremail.com" />
              <Field id="fd-pwd"     label="Password"       type="password" placeholder="At least 12 symbols…" />
              {tab === 'join' && (
                <Field id="fd-cpwd"  label="Confirm Password" type="password" placeholder="Repeat password" />
              )}
            </div>

            {/* ── Checkbox row ──────────────────────────────────────────────── */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '22px',
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
                onClick={() => setTrusted(v => !v)}
              >
                <div
                  style={{
                    width: '17px',
                    height: '17px',
                    minWidth: '17px',
                    borderRadius: '5px',
                    background: trusted ? 'linear-gradient(135deg,#F97316,#EA580C)' : 'rgba(255,255,255,0.05)',
                    border: `1.5px solid ${trusted ? '#F97316' : 'rgba(255,255,255,0.14)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.18s',
                    flexShrink: 0,
                  }}
                >
                  {trusted && (
                    <svg width="9" height="9" viewBox="0 0 12 10" fill="none">
                      <path d="M1 5l3.5 3.5L11 1" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', userSelect: 'none' }}>
                  Keep this cockpit trusted
                </span>
              </div>

              <button
                type="button"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '12px',
                  color: '#F97316',
                  fontFamily: 'Inter, system-ui, sans-serif',
                  padding: 0,
                  opacity: 0.85,
                }}
              >
                Recover access
              </button>
            </div>

            {/* ── Launch button ─────────────────────────────────────────────── */}
            <button
              type="submit"
              onMouseEnter={() => setHovLaunch(true)}
              onMouseLeave={() => setHovLaunch(false)}
              style={{
                width: '100%',
                padding: '15px',
                border: 'none',
                borderRadius: '13px',
                fontFamily: 'Inter, system-ui, sans-serif',
                fontSize: '15px',
                fontWeight: 700,
                letterSpacing: '0.03em',
                cursor: 'pointer',
                color: '#fff',
                background: hovLaunch
                  ? 'linear-gradient(135deg, #FB923C 0%, #F97316 50%, #DC2626 100%)'
                  : 'linear-gradient(135deg, #ff7a18 0%, #F97316 50%, #EA580C 100%)',
                boxShadow: hovLaunch
                  ? '0 10px 36px rgba(249,115,22,0.6), 0 2px 8px rgba(0,0,0,0.5)'
                  : '0 5px 22px rgba(249,115,22,0.38)',
                transform: hovLaunch ? 'translateY(-2px)' : 'translateY(0)',
                transition: 'all 0.22s ease',
                marginBottom: '22px',
              }}
            >
              {tab === 'signin' ? '🚀 Launch Sign In' : '🛸 Initialize Account'}
            </button>
          </form>

          {/* ── Divider ───────────────────────────────────────────────────────── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
            <span style={{ fontSize: '10px', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.2)' }}>
              OR CONTINUE WITH
            </span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {/* ── Social buttons ────────────────────────────────────────────────── */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '22px' }}>
            <SocialBtn icon={<GoogleIcon />}  label="Google"  />
            <SocialBtn icon={<AppleIcon />}   label="Apple"   />
            <SocialBtn icon={<XIcon />}       label="X"       />
            <SocialBtn icon={<DiscordIcon />} label="Discord" />
          </div>
        </div>

        {/* ── Info cards ────────────────────────────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {/* left */}
          <div
            style={{
              background: 'rgba(34,197,94,0.04)',
              border: '1px solid rgba(34,197,94,0.14)',
              borderRadius: '14px',
              padding: '13px 15px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ color: '#22C55E', flexShrink: 0 }}><WifiIcon /></span>
            <div>
              <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#22C55E', marginBottom: '2px' }}>
                SYSTEM STATE
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.35 }}>
                Neural telemetry online
              </div>
            </div>
          </div>

          {/* right */}
          <div
            style={{
              background: 'rgba(249,115,22,0.04)',
              border: '1px solid rgba(249,115,22,0.14)',
              borderRadius: '14px',
              padding: '13px 15px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span style={{ color: '#F97316', flexShrink: 0 }}><ShieldIcon /></span>
            <div>
              <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', color: '#F97316', marginBottom: '2px' }}>
                SECURITY LAYER
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.35 }}>
                Quantum-ready AES shield
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
