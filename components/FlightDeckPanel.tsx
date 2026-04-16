'use client';

import React, { useState } from 'react';

/* ── icons (inline svg — no lib needed) ─────────────────────────────────────── */

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.258 5.63 5.906-5.63Zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const DiscordIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const WifiIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01"/>
  </svg>
);

/* ── tab type ────────────────────────────────────────────────────────────────── */

type Tab = 'signin' | 'join';

/* ── main component ─────────────────────────────────────────────────────────── */

export default function FlightDeckPanel() {
  const [tab, setTab]         = useState<Tab>('signin');
  const [trusted, setTrusted] = useState(false);
  const [hovBtn, setHovBtn]   = useState(false);
  const [focusEmail, setFocusEmail] = useState(false);
  const [focusPwd,   setFocusPwd]   = useState(false);
  const [focusName,  setFocusName]  = useState(false);
  const [focusCPwd,  setFocusCPwd]  = useState(false);

  /* ── styles ─────────────────────────────────────────────────────────────────── */

  const card: React.CSSProperties = {
    position: 'absolute',
    top: '50%',
    right: '4%',
    transform: 'translateY(-50%)',
    zIndex: 10,
    width: '440px',
    background: 'rgba(10, 10, 15, 0.78)',
    backdropFilter: 'blur(32px) saturate(180%)',
    WebkitBackdropFilter: 'blur(32px) saturate(180%)',
    border: '1px solid rgba(249,115,22,0.15)',
    borderRadius: '24px',
    padding: '36px 40px 32px',
    boxShadow: '0 0 0 0.5px rgba(249,115,22,0.06) inset, 0 40px 100px rgba(0,0,0,0.7), 0 0 60px rgba(249,115,22,0.04)',
    fontFamily: 'Inter, system-ui, sans-serif',
    boxSizing: 'border-box',
    color: '#ffffff',
  };

  const badge: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    background: 'rgba(249,115,22,0.1)',
    border: '1px solid rgba(249,115,22,0.25)',
    borderRadius: '100px',
    padding: '4px 12px',
    fontSize: '10px',
    fontWeight: 600,
    letterSpacing: '0.12em',
    color: '#F97316',
    textTransform: 'uppercase' as const,
    marginBottom: '20px',
  };

  const heading: React.CSSProperties = {
    fontSize: '22px',
    fontWeight: 700,
    lineHeight: 1.3,
    marginBottom: '8px',
    background: 'linear-gradient(135deg, #ffffff 30%, #F97316 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };

  const desc: React.CSSProperties = {
    fontSize: '13px',
    color: 'rgba(255,255,255,0.4)',
    lineHeight: 1.6,
    marginBottom: '24px',
  };

  const tabRow: React.CSSProperties = {
    display: 'flex',
    gap: '4px',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '12px',
    padding: '4px',
    marginBottom: '24px',
  };

  const tabBtn = (active: boolean): React.CSSProperties => ({
    flex: 1,
    padding: '9px 0',
    background: active ? 'linear-gradient(135deg, #F97316, #EA580C)' : 'transparent',
    border: 'none',
    borderRadius: '9px',
    color: active ? '#fff' : 'rgba(255,255,255,0.4)',
    fontSize: '13px',
    fontWeight: active ? 600 : 400,
    cursor: 'pointer',
    transition: 'all 0.22s ease',
    boxShadow: active ? '0 2px 12px rgba(249,115,22,0.3)' : 'none',
    fontFamily: 'Inter, system-ui, sans-serif',
  });

  const inputWrap: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    marginBottom: '16px',
  };

  const label: React.CSSProperties = {
    fontSize: '11px',
    fontWeight: 500,
    letterSpacing: '0.06em',
    color: 'rgba(255,255,255,0.35)',
    textTransform: 'uppercase' as const,
    marginBottom: '5px',
    display: 'block',
  };

  const input = (focused: boolean): React.CSSProperties => ({
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: `1px solid ${focused ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: '10px',
    padding: '12px 14px',
    fontSize: '14px',
    color: '#fff',
    outline: 'none',
    boxShadow: focused ? '0 0 0 3px rgba(249,115,22,0.08)' : 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box' as const,
    fontFamily: 'Inter, system-ui, sans-serif',
  });

  const checkRow: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '20px',
    cursor: 'pointer',
  };

  const checkBox: React.CSSProperties = {
    width: '18px',
    height: '18px',
    minWidth: '18px',
    background: trusted ? 'linear-gradient(135deg, #F97316, #EA580C)' : 'rgba(255,255,255,0.06)',
    border: `1.5px solid ${trusted ? '#F97316' : 'rgba(255,255,255,0.15)'}`,
    borderRadius: '5px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.18s ease',
    flexShrink: 0,
  };

  const launchBtn: React.CSSProperties = {
    width: '100%',
    padding: '14px',
    background: hovBtn
      ? 'linear-gradient(135deg, #FB923C, #DC2626)'
      : 'linear-gradient(135deg, #F97316, #EA580C)',
    border: 'none',
    borderRadius: '12px',
    color: '#fff',
    fontSize: '15px',
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: '0.04em',
    transition: 'all 0.22s ease',
    boxShadow: hovBtn
      ? '0 8px 32px rgba(249,115,22,0.55), 0 2px 8px rgba(0,0,0,0.4)'
      : '0 4px 20px rgba(249,115,22,0.35)',
    transform: hovBtn ? 'translateY(-1px)' : 'none',
    fontFamily: 'Inter, system-ui, sans-serif',
    marginBottom: '20px',
  };

  const divider: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '16px',
  };

  const divLine: React.CSSProperties = {
    flex: 1,
    height: '1px',
    background: 'rgba(255,255,255,0.07)',
  };

  const socialRow: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '10px',
    marginBottom: '24px',
  };

  const socialBtn: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '10px 0',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '10px',
    color: 'rgba(255,255,255,0.6)',
    cursor: 'pointer',
    transition: 'all 0.18s ease',
    fontFamily: 'Inter, system-ui, sans-serif',
  };

  const infoRow: React.CSSProperties = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '10px',
  };

  const infoCard: React.CSSProperties = {
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.07)',
    borderRadius: '12px',
    padding: '12px 14px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  };

  /* ── render ─────────────────────────────────────────────────────────────────── */

  return (
    <div style={card}>

      {/* badge */}
      <div style={badge}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#F97316', boxShadow: '0 0 6px #F97316', flexShrink: 0 }} />
        DroneOS Secure Node
      </div>

      {/* heading */}
      <h2 style={heading}>Enter the autonomous<br />flight deck</h2>
      <p style={desc}>Authenticated access to the neural command grid.<br />All transmissions encrypted end-to-end.</p>

      {/* tabs */}
      <div style={tabRow}>
        <button style={tabBtn(tab === 'signin')} onClick={() => setTab('signin')}>Sign In</button>
        <button style={tabBtn(tab === 'join')}   onClick={() => setTab('join')}>Join</button>
      </div>

      {/* fields */}
      <div style={inputWrap}>
        {tab === 'join' && (
          <div>
            <label style={label}>Pilot Name</label>
            <input
              type="text"
              placeholder="Your full name"
              style={input(focusName)}
              onFocus={() => setFocusName(true)}
              onBlur={() => setFocusName(false)}
            />
          </div>
        )}
        <div>
          <label style={label}>Transponder ID</label>
          <input
            type="email"
            placeholder="hey@youremail.com"
            style={input(focusEmail)}
            onFocus={() => setFocusEmail(true)}
            onBlur={() => setFocusEmail(false)}
          />
        </div>
        <div>
          <label style={label}>Access Key</label>
          <input
            type="password"
            placeholder="At least 12 symbols…"
            style={input(focusPwd)}
            onFocus={() => setFocusPwd(true)}
            onBlur={() => setFocusPwd(false)}
          />
        </div>
        {tab === 'join' && (
          <div>
            <label style={label}>Confirm Key</label>
            <input
              type="password"
              placeholder="Confirm your access key"
              style={input(focusCPwd)}
              onFocus={() => setFocusCPwd(true)}
              onBlur={() => setFocusCPwd(false)}
            />
          </div>
        )}
      </div>

      {/* checkbox */}
      <div style={checkRow} onClick={() => setTrusted(!trusted)}>
        <div style={checkBox}>
          {trusted && (
            <svg width="10" height="10" viewBox="0 0 12 10" fill="none">
              <path d="M1 5l3.5 3.5L11 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
        <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', userSelect: 'none' }}>
          Keep this cockpit trusted
        </span>
      </div>

      {/* launch button */}
      <button
        style={launchBtn}
        onMouseEnter={() => setHovBtn(true)}
        onMouseLeave={() => setHovBtn(false)}
      >
        {tab === 'signin' ? '🚀 Launch Sign In' : '🛸 Initialize Pilot Account'}
      </button>

      {/* divider */}
      <div style={divider}>
        <div style={divLine} />
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.08em' }}>OR VIA</span>
        <div style={divLine} />
      </div>

      {/* social buttons */}
      <div style={socialRow}>
        {[
          { icon: <GoogleIcon />,  label: 'Google'  },
          { icon: <AppleIcon />,   label: 'Apple'   },
          { icon: <XIcon />,       label: 'X'       },
          { icon: <DiscordIcon />, label: 'Discord' },
        ].map(({ icon, label: lbl }) => (
          <button
            key={lbl}
            title={lbl}
            style={socialBtn}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.09)';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(249,115,22,0.25)';
              (e.currentTarget as HTMLButtonElement).style.color = '#fff';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)';
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.08)';
              (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.6)';
            }}
          >
            {icon}
          </button>
        ))}
      </div>

      {/* info cards */}
      <div style={infoRow}>
        <div style={infoCard}>
          <span style={{ color: '#22C55E' }}><WifiIcon /></span>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#22C55E' }}>ONLINE</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.3 }}>Neural telemetry</div>
          </div>
        </div>
        <div style={infoCard}>
          <span style={{ color: '#F97316' }}><ShieldIcon /></span>
          <div>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#F97316' }}>SECURE</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.3 }}>Quantum AES shield</div>
          </div>
        </div>
      </div>

    </div>
  );
}
