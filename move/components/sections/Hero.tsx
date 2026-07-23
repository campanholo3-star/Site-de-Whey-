'use client';

import { useState, useEffect } from 'react';
import DesktopHero from './DesktopHero';
import MobileHero from './MobileHero';

export default function Hero() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    // Initial check on mount
    const mql = window.matchMedia('(max-width: 768px)');
    setIsMobile(mql.matches);

    // Event listener for resizes
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);

    // Modern browsers
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  // During SSR or before hydration completes, render a dummy skeleton structure 
  // that mimics the dimensions and layout of the real hero, preventing hydration mismatches and layout shifts
  if (isMobile === null) {
    return (
      <section className="relative h-[100svh] md:h-screen w-full bg-musgo-preto z-0" aria-hidden="true" />
    );
  }

  // Render completely isolated components to avoid crossover bugs
  return isMobile ? <MobileHero /> : <DesktopHero />;
}
