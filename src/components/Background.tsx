// components/Background.tsx - Optimized Version (No Cascading Renders)
"use client";

import { useEffect, useRef, useMemo } from 'react';

interface Particle {
  id: number;
  left: number;
  top: number;
  duration: number;
  delay: number;
  size: number;
  opacity: number;
}

// Generate particles outside component to avoid recreation
const generateParticles = (count: number): Particle[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 15 + Math.random() * 20,
    delay: Math.random() * 10,
    size: 1 + Math.random() * 2,
    opacity: 0.05 + Math.random() * 0.15
  }));
};

export const Background = () => {
  const cursorGlowRef = useRef<HTMLDivElement>(null);
  
  // Use useMemo to generate particles only once on mount (client-side)
  const particles = useMemo(() => {
    // This only runs on client side because it's in a useMemo
    if (typeof window === 'undefined') return [];
    const isMobile = window.innerWidth < 768;
    return generateParticles(isMobile ? 10 : 20);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorGlowRef.current) {
        cursorGlowRef.current.style.background = `radial-gradient(circle 600px at ${e.clientX}px ${e.clientY}px, rgba(16, 185, 129, 0.08), transparent 40%)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#010101]">
      {/* Cursor Follow Glow */}
      <div 
        ref={cursorGlowRef}
        className="pointer-events-none fixed inset-0 transition-all duration-300"
      />

      {/* Multiple Ambient Orbs with Different Colors */}
      <div className="absolute top-[-15%] left-[-15%] h-[700px] w-[700px] rounded-full bg-emerald-500/10 blur-[140px] animate-orb" />
      <div className="absolute bottom-[-15%] right-[-15%] h-[650px] w-[650px] rounded-full bg-blue-500/8 blur-[140px] animate-orb-reverse" />
      <div className="absolute top-[40%] left-[60%] h-[500px] w-[500px] rounded-full bg-purple-500/6 blur-[120px] animate-orb-slow" />
      
      {/* Animated Mesh Gradient Grid */}
      <div 
        className="absolute inset-0 opacity-[0.12]" 
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(180deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
          animation: 'grid-pan 120s linear infinite'
        }}
      />

      {/* Diagonal Lines Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 2px,
            rgba(255,255,255,0.03) 2px,
            rgba(255,255,255,0.03) 4px
          )`
        }}
      />

      {/* Radial Gradient Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

      {/* Film Grain */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none mix-blend-overlay">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] animate-grain" />
      </div>

      {/* Floating Particles - No cascading renders with useMemo */}
      {particles.length > 0 && (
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
      )}
    </div>
  );
};
