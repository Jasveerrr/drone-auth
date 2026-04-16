'use client';

import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import SocialButtons from './SocialButtons';

type Tab = 'signin' | 'join';

const EyeOpenIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const EyeClosedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  </svg>
);

const inputStyle: React.CSSProperties = {
  background: 'rgba(255, 255, 255, 0.06)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '12px',
  padding: '14px 18px',
  fontSize: '16px',
  color: '#FFFFFF',
  width: '100%',
  outline: 'none',
  boxSizing: 'border-box',
  fontFamily: 'Inter, sans-serif',
  transition: 'border-color 0.2s, box-shadow 0.2s',
};

const inputFocusStyle: React.CSSProperties = {
  ...inputStyle,
  borderColor: 'rgba(249,115,22,0.6)',
  boxShadow: '0 0 0 3px rgba(249,115,22,0.1)',
};

const labelStyle: React.CSSProperties = {
  fontSize: '13px',
  color: 'rgba(255,255,255,0.45)',
  marginBottom: '8px',
  fontWeight: 400,
  display: 'block',
};

function StyledInput({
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
  const [eyeHover, setEyeHover] = useState(false);
  const isPwd = type === 'password';

  return (
    <div>
      <label htmlFor={id} style={labelStyle}>{label}</label>
      <div style={{ position: 'relative' }}>
        <input
          id={id}
          type={isPwd && showPwd ? 'text' : type}
          placeholder={placeholder}
          style={focused ? { ...inputFocusStyle, paddingRight: isPwd ? '48px' : '18px' } : { ...inputStyle, paddingRight: isPwd ? '48px' : '18px' }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete={isPwd ? 'current-password' : type === 'email' ? 'email' : 'name'}
        />
        {isPwd && (
          <button
            type="button"
            onClick={() => setShowPwd(!showPwd)}
            onMouseEnter={() => setEyeHover(true)}
            onMouseLeave={() => setEyeHover(false)}
            style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: eyeHover ? '#fff' : 'rgba(255,255,255,0.4)',
              display: 'flex',
              alignItems: 'center',
              padding: 0,
              transition: 'color 0.2s',
            }}
          >
            {showPwd ? <EyeOpenIcon /> : <EyeClosedIcon />}
          </button>
        )}
      </div>
    </div>
  );
}

export default function AuthCard() {
  const [activeTab, setActiveTab] = useState<Tab>('signin');
  const cardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  // Card entrance animation
  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 0.5 }
      );
    }
  }, []);

  // Crossfade form on tab switch
  const switchTab = (tab: Tab) => {
    if (tab === activeTab) return;
    if (formRef.current) {
      gsap.to(formRef.current, {
        opacity: 0,
        duration: 0.15,
        onComplete: () => {
          setActiveTab(tab);
          gsap.to(formRef.current, { opacity: 1, duration: 0.2 });
        },
      });
    } else {
      setActiveTab(tab);
    }
  };

  return (
    <div
      ref={cardRef}
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        opacity: 0,
        width: '520px',
        background: 'rgba(18, 18, 18, 0.72)',
        backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        padding: '48px 52px',
        boxShadow: '0 0 0 0.5px rgba(255,255,255,0.04) inset, 0 32px 80px rgba(0,0,0,0.6)',
        fontFamily: 'Inter, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      {/* Header row with tabs + close */}
      <div style={{ display: 'flex', alignItems: 'flex-end', marginBottom: '36px', position: 'relative' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-end' }}>
          {/* Sign In tab */}
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => switchTab('signin')}>
            <span
              style={{
                fontSize: '32px',
                fontWeight: 700,
                color: activeTab === 'signin' ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                lineHeight: 1,
                transition: 'color 0.25s ease',
                userSelect: 'none',
              }}
            >
              Sign In
            </span>
            <div
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: 0,
                width: activeTab === 'signin' ? '100%' : '0%',
                height: '2px',
                background: '#F97316',
                borderRadius: '2px',
                transition: 'width 0.25s ease',
              }}
            />
          </div>

          {/* Join tab */}
          <div style={{ position: 'relative', cursor: 'pointer' }} onClick={() => switchTab('join')}>
            <span
              style={{
                fontSize: '32px',
                fontWeight: 700,
                color: activeTab === 'join' ? '#FFFFFF' : 'rgba(255,255,255,0.35)',
                lineHeight: 1,
                transition: 'color 0.25s ease',
                userSelect: 'none',
              }}
            >
              Join
            </span>
            <div
              style={{
                position: 'absolute',
                bottom: '-6px',
                left: 0,
                width: activeTab === 'join' ? '100%' : '0%',
                height: '2px',
                background: '#F97316',
                borderRadius: '2px',
                transition: 'width 0.25s ease',
              }}
            />
          </div>
        </div>

        {/* Close button */}
        <CloseButton />
      </div>

      {/* Form content */}
      <div ref={formRef}>
        {activeTab === 'signin' ? (
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <StyledInput id="signin-email" label="Email" type="email" placeholder="hey@youremail.com" />
              <StyledInput id="signin-password" label="Password" type="password" placeholder="At least 12 symbols..." />
            </div>
          </form>
        ) : (
          <form onSubmit={(e) => e.preventDefault()} noValidate>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <StyledInput id="join-name" label="Name" type="text" placeholder="Your full name" />
              <StyledInput id="join-email" label="Email" type="email" placeholder="hey@youremail.com" />
              <StyledInput id="join-password" label="Password" type="password" placeholder="At least 12 symbols..." />
              <StyledInput id="join-confirm" label="Confirm Password" type="password" placeholder="Confirm your password" />
            </div>
          </form>
        )}

        <SocialButtons />
      </div>
    </div>
  );
}

function CloseButton() {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      style={{
        position: 'absolute',
        right: 0,
        top: 0,
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        color: hovered ? '#ffffff' : 'rgba(255,255,255,0.3)',
        fontSize: '20px',
        lineHeight: 1,
        padding: '4px',
        transition: 'color 0.2s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Close"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="18" y1="6" x2="6" y2="18"/>
        <line x1="6" y1="6" x2="18" y2="18"/>
      </svg>
    </button>
  );
}
