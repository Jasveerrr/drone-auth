'use client';

import dynamic from 'next/dynamic';
import AuthCard from '@/components/AuthCard';

const DroneScene = dynamic(() => import('@/components/DroneScene'), {
  ssr: false,
  loading: () => <div style={{ position: 'absolute', inset: 0, background: '#000' }} />,
});

export default function AuthPage() {
  return (
    <main style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#000' }}>
      {/* Drone background — z:0, pointer-events:none (set inside DroneScene) */}
      <DroneScene />

      {/* Single centered auth card — z:5 overlay + z:10 card inside */}
      <AuthCard />
    </main>
  );
}
