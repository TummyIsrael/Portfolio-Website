// components/CustomCursor.tsx
"use client";

import { useEffect, useRef, useState } from 'react';

export const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const cursorPos = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)');

    const updateViewport = () => setIsDesktop(mediaQuery.matches);
    updateViewport();

    mediaQuery.addEventListener('change', updateViewport);
    return () => mediaQuery.removeEventListener('change', updateViewport);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      cursorPos.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      followerPos.current.x += (cursorPos.current.x - followerPos.current.x) * 0.15;
      followerPos.current.y += (cursorPos.current.y - followerPos.current.y) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${cursorPos.current.x}px, ${cursorPos.current.y}px)`;
      }

      if (followerRef.current) {
        followerRef.current.style.transform = `translate(${followerPos.current.x}px, ${followerPos.current.y}px)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseEnterLink = () => {
      if (cursorRef.current && followerRef.current) {
        cursorRef.current.style.transform += ' scale(0.5)';
        followerRef.current.style.transform += ' scale(1.5)';
      }
    };

    const handleMouseLeaveLink = () => {
      if (cursorRef.current && followerRef.current) {
        cursorRef.current.style.transform = cursorRef.current.style.transform.replace(' scale(0.5)', '');
        followerRef.current.style.transform = followerRef.current.style.transform.replace(' scale(1.5)', '');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const interactiveElements = document.querySelectorAll('a, button');
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnterLink);
      el.addEventListener('mouseleave', handleMouseLeaveLink);
    });

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnterLink);
        el.removeEventListener('mouseleave', handleMouseLeaveLink);
      });
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDesktop]);

  if (!isDesktop) {
    return null;
  }

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 bg-emerald-500 rounded-full pointer-events-none z-[9999] mix-blend-screen"
        style={{
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.1s ease-out',
        }}
      />

      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-8 h-8 border border-emerald-500/30 rounded-full pointer-events-none z-[9998]"
        style={{
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.15s ease-out',
        }}
      />
    </>
  );
};
