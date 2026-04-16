'use client';

import { useEffect, useRef } from 'react';

export interface MousePosition {
  x: number; // -1 to 1
  y: number; // -1 to 1
}

export function useMouseParallax(): { current: MousePosition } {
  const mouse = useRef<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return mouse;
}
