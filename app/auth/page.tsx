'use client';

import dynamic from 'next/dynamic';
import AuthCard from '@/components/AuthCard';

// Dynamically import DroneScene (client-only, no SSR) with pure black fallback
const DroneScene = dynamic(() => import('@/components/DroneScene'), {
  ssr: false,
  loading: () => <div style={{ position: 'absolute', inset: 0, background: '#000000' }} />,
});

export default function AuthPage() {
  return (
    <main
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        background: '#000000',
      }}
    >
      {/* Three.js scene — full background, pointer-events: none */}
      <DroneScene />

      {/* Glassmorphism auth card — centered */}
      <AuthCard />
    </main>
  );
}
