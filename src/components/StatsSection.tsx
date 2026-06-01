// components/StatsSection.tsx
"use client";

import { useEffect, useRef, useState } from 'react';

interface Stat {
  value: number;
  label: string;
  suffix?: string;
  prefix?: string;
}

const stats: Stat[] = [
  { value: 50, label: "Projects Completed", suffix: "+" },
  { value: 98, label: "Client Satisfaction", suffix: "%" },
  { value: 5, label: "Years Experience", suffix: "+" },
  { value: 15, label: "Technologies Mastered", suffix: "+" },
];

export const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative mx-auto max-w-7xl px-4 py-32"
    >
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent -z-10" />
      
      <div className="glass rounded-[4rem] p-12 md:p-20 overflow-hidden relative">
        {/* Animated Background Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.4) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
            animation: 'grid-pan 60s linear infinite'
          }}
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-xs font-black tracking-widest text-emerald-400 uppercase mb-6">
              Achievements
            </span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
              Results That Matter
            </h2>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <StatCard 
                key={stat.label} 
                stat={stat} 
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>

        {/* Decorative Orbs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] -z-0" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] -z-0" />
      </div>
    </section>
  );
};

const StatCard = ({ 
  stat, 
  index, 
  isVisible 
}: { 
  stat: Stat; 
  index: number;
  isVisible: boolean;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = stat.value / steps;
    const stepDuration = duration / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setCount(stat.value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(increment * currentStep));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isVisible, stat.value]);

  return (
    <div 
      className="group relative text-center"
      style={{ 
        animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 0.1}s both` : 'none',
      }}
    >
      {/* Number */}
      <div className="mb-4 relative">
        <span className="text-6xl md:text-7xl font-black text-white transition-all duration-500 group-hover:text-emerald-400 inline-block">
          {stat.prefix}
          {count}
          {stat.suffix}
        </span>
        
        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 blur-2xl bg-emerald-500/0 group-hover:bg-emerald-500/20 transition-all duration-500 -z-10" />
      </div>

      {/* Label */}
      <p className="text-sm md:text-base text-zinc-500 font-medium tracking-wide uppercase">
        {stat.label}
      </p>

      {/* Decorative Line */}
      <div className="mt-6 h-1 w-16 mx-auto bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
    </div>
  );
};
