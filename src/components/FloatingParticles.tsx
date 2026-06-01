// components/FloatingParticles.tsx
"use client";

import { useMemo } from 'react';

interface Particle {
  id: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
  size: number;
  opacity: number;
}

// Helper function to generate particles
const generateParticles = (count: number): Particle[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 15 + Math.random() * 20, // 15-35 seconds
    delay: Math.random() * 10, // 0-10 seconds
    size: 1 + Math.random() * 2, // 1-3px
    opacity: 0.05 + Math.random() * 0.15 // 0.05-0.2 opacity
  }));
};

export const FloatingParticles = ({ count = 20 }: { count?: number }) => {
  // Use useMemo to generate particles once on mount (client-side only)
  const particles = useMemo(() => {
    // Only run on client side
    if (typeof window === 'undefined') return [];
    
    // Reduce particles on mobile for better performance
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? Math.floor(count / 2) : count;

    return generateParticles(particleCount);
  }, [count]);

  // Don't render anything on server side
  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            opacity: particle.opacity,
            animation: `float ${particle.duration}s linear infinite`,
            animationDelay: `${particle.delay}s`,
            willChange: 'transform, opacity'
          }}
        />
      ))}
    </div>
  );
};
