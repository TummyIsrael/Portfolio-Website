// components/Portfolio.tsx - Enhanced Version
"use client";

import { NAV_LINKS, BIO, PROJECTS, SKILLS, SOCIAL_LINKS } from "@/constants";
import { RotatingRoleText, RotatingTicker } from "@/components/RotatingTicker";
import { useEffect, useRef, useState } from "react";

interface Project {
  title: string;
  role: string;
  description: string;
  highlights: string[];
  stat?: string;
  image: string;
  tags: string[];
  link: string;
}

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-4 md:top-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-lg md:w-max -translate-x-1/2 rounded-full p-1.5 shadow-2xl transition-all duration-700 ease-expo
                  ${scrolled ? 'glass scale-[0.98] md:scale-95 border-emerald-500/20' : 'glass md:hover:scale-105'}
                  md:hover:bg-white/[0.08] md:hover:border-emerald-500/30`}
      >
        <div className="flex items-center justify-between gap-2 px-2 md:px-0">
          <span className="pl-2 text-[10px] font-black tracking-[0.2em] text-emerald-400 uppercase md:hidden">
            Menu
          </span>

          <ul className="hidden md:flex items-center gap-1">
            <li className="px-4 text-[10px] font-black tracking-[0.2em] text-white/20 uppercase transition-colors duration-500 group-hover:text-emerald-500/60">
              Navigate
            </li>
            {NAV_LINKS.map((link, index) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="relative block rounded-full px-5 py-2.5 text-sm font-medium text-zinc-400 transition-all duration-500 hover:text-white"
                  style={{ transitionDelay: `${index * 50}ms` }}
                >
                  <span className="absolute inset-0 -z-10 rounded-full bg-white/0 transition-all duration-500 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(16,185,129,0.3)]" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white md:hidden"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={closeMenu}
            aria-label="Close menu overlay"
          />
          <div className="absolute left-4 right-4 top-20 glass rounded-3xl p-4 shadow-2xl">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-2xl px-5 py-4 text-base font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
};

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="about" className="relative flex min-h-[100dvh] flex-col justify-center px-4 sm:px-6 pt-24 pb-20 md:pt-0 md:pb-0 overflow-hidden">
      {/* Dynamic Background Glow */}
      <div 
        className="absolute top-1/2 left-1/2 -z-10 h-[300px] w-[300px] sm:h-[450px] sm:w-[450px] md:h-[600px] md:w-[600px] -translate-x-1/2 -translate-y-1/2 bg-emerald-500/10 blur-[100px] md:blur-[150px] transition-transform duration-300"
        style={{
          transform: `translate(calc(-50% + ${mousePosition.x}px), calc(-50% + ${mousePosition.y}px))`
        }}
      />

      <div className="mx-auto max-w-6xl">
        {/* Animated Badge */}
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 text-xs font-bold tracking-widest text-emerald-400 uppercase backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          {BIO.role}
        </span>
        
        {/* Animated Name */}
        <h1 className="text-[14vw] sm:text-[12vw] font-black tracking-tighter text-white leading-[0.85] md:text-[10rem] md:leading-[0.8]">
          {BIO.name.split(" ").map((word, i) => (
            <span 
              key={i} 
              className="block transition-all duration-700 hover:translate-x-4 hover:text-emerald-400 cursor-default"
              style={{
                animation: `slideIn 0.8s ease-out ${i * 0.1}s both`,
                textShadow: '0 0 40px rgba(16, 185, 129, 0.3)'
              }}
            >
              {word.split('').map((char, j) => (
                <span
                  key={j}
                  className="inline-block transition-transform duration-300 hover:scale-125 hover:-rotate-6"
                  style={{ transitionDelay: `${j * 20}ms` }}
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h1>

        {/* Tagline + rotating role text */}
        <RotatingRoleText />

        <RotatingTicker variant="hero" />

        <div className="mt-8 sm:mt-12 flex flex-wrap justify-center sm:justify-start gap-6 sm:gap-8">
          {SOCIAL_LINKS.map((social, i) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold tracking-widest text-zinc-600 uppercase transition-all hover:text-emerald-400 hover:scale-110 active:opacity-40 relative group"
              style={{ animation: `fadeIn 0.6s ease-out ${0.7 + i * 0.1}s both` }}
            >
              <span className="absolute -inset-2 rounded-lg bg-emerald-500/0 group-hover:bg-emerald-500/10 transition-all duration-300 blur-sm" />
              <span className="relative">{social.label}</span>
            </a>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="hidden sm:flex absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 opacity-30 hover:opacity-100 transition-opacity">
            <span className="text-xs tracking-widest text-zinc-500 uppercase">Scroll</span>
            <div className="h-12 w-6 rounded-full border-2 border-zinc-700 flex items-start justify-center p-2">
              <div className="h-2 w-1 rounded-full bg-emerald-500 animate-scroll" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const SkillsSection = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 sm:px-6 py-16 md:py-32">
      <div className="mb-10 md:mb-20">
        <h2 className="text-sm font-black tracking-[0.3em] text-emerald-500 uppercase">Capabilities</h2>
        <p className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">Technical Arsenal</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
        {SKILLS.map((skill, index) => (
          <div 
            key={skill.category} 
            className="glass glass-card group relative rounded-3xl md:rounded-[3rem] p-6 sm:p-8 md:p-10 overflow-hidden"
            onMouseEnter={() => setHoveredCategory(skill.category)}
            onMouseLeave={() => setHoveredCategory(null)}
            style={{ animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both` }}
          >
            {/* Animated Border Gradient */}
            <div className="absolute inset-0 rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                 style={{
                   background: 'linear-gradient(45deg, transparent, rgba(16, 185, 129, 0.3), transparent)',
                   animation: hoveredCategory === skill.category ? 'borderRotate 3s linear infinite' : 'none'
                 }}
            />
            
            <div className="relative z-10">
              <h3 className="mb-6 md:mb-10 text-xs font-black tracking-widest text-zinc-500 uppercase flex items-center gap-3">
                <span className="h-px w-8 bg-emerald-500/50" />
                {skill.category}
              </h3>
              <div className="flex flex-col gap-4">
                {skill.items.map((item, i) => (
                  <span 
                    key={item} 
                    className="text-2xl sm:text-3xl font-bold text-white/40 md:text-white/20 transition-all duration-500 md:group-hover:text-white cursor-default relative"
                    style={{
                      transitionDelay: `${i * 50}ms`,
                      transform: hoveredCategory === skill.category ? `translateX(${i * 4}px)` : 'none'
                    }}
                  >
                    <span className="absolute -left-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 text-emerald-500 text-xl"
                          style={{ transitionDelay: `${i * 50}ms` }}>
                      ›
                    </span>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Corner Accent */}
            <div className="absolute top-4 right-4 h-20 w-20 rounded-full bg-emerald-500/5 blur-2xl group-hover:bg-emerald-500/20 transition-all duration-700" />
          </div>
        ))}
      </div>
    </section>
  );
};

export const ProjectCard = ({ project, index = 0 }: { project: Project; index?: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current || !isHovered) return;
      
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      cardRef.current.style.setProperty('--mouse-x', `${x}px`);
      cardRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHovered]);

  return (
    <div 
      ref={cardRef}
      className="group glass glass-card relative overflow-hidden rounded-3xl md:rounded-[3.5rem] p-3 sm:p-4 md:p-5"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ 
        animation: `fadeInUp 0.6s ease-out ${index * 0.15}s both`,
      }}
    >
      {/* Spotlight Effect — desktop only */}
      <div 
        className="pointer-events-none absolute -inset-px rounded-3xl md:rounded-[3.5rem] opacity-0 transition-opacity duration-500 max-md:hidden group-hover:opacity-100"
        style={{
          background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(16, 185, 129, 0.15), transparent 40%)'
        }}
      />

      <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden rounded-2xl sm:rounded-[2.8rem]">
        {/* Overlay — always visible on mobile, hover on desktop */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/70 to-black/10 p-4 sm:p-6 md:p-8 opacity-100 md:opacity-0 md:transition-all md:duration-500 md:group-hover:opacity-100">
          <div className="md:translate-y-4 md:transition-all md:duration-500 md:group-hover:translate-y-0">
            <ul className="mb-3 md:mb-4 space-y-1.5 md:space-y-2">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm leading-snug text-zinc-200"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>

            {project.stat && (
              <p className="mb-3 md:mb-5 text-[10px] sm:text-xs font-bold tracking-wider text-emerald-400 uppercase">
                {project.stat}
              </p>
            )}

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-black transition-all hover:bg-emerald-400 hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] active:scale-[0.98]"
              onClick={(e) => e.stopPropagation()}
            >
              View Live Site
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        
        {/* Image with Enhanced Effects */}
        <img 
          src={project.image} 
          alt={project.title} 
          className="img-smooth h-full w-full object-cover scale-105 max-md:grayscale-0 md:grayscale md:group-hover:scale-110 md:group-hover:grayscale-0 md:group-hover:brightness-110" 
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 md:opacity-60 md:group-hover:opacity-30 transition-opacity duration-700" />
      </div>

      <div className="px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter text-white md:group-hover:text-emerald-400 transition-colors duration-500">
            {project.title}
          </h3>
          <span className="w-fit rounded-full border border-white/10 px-3 py-1 sm:px-4 sm:py-1.5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 transition-all md:group-hover:border-emerald-500/50 md:group-hover:text-emerald-400">
            {project.role}
          </span>
        </div>

        <p className="mt-3 md:mt-4 text-sm leading-relaxed text-zinc-400">
          {project.description}
        </p>
        
        <div className="mt-5 md:mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {project.tags.map((tag, i) => (
              <span 
                key={tag} 
                className="text-xs font-bold tracking-widest text-zinc-600 uppercase transition-all duration-300 hover:text-emerald-400 relative group/tag"
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                <span className="absolute inset-0 -z-10 rounded bg-emerald-500/0 group-hover/tag:bg-emerald-500/10 transition-all duration-300" />
                {tag}
              </span>
            ))}
          </div>

          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-black tracking-widest text-emerald-500 uppercase transition-all hover:text-emerald-300 hover:translate-x-1"
          >
            Live Demo →
          </a>
        </div>
      </div>

      {/* Number Badge — desktop hover only */}
      <div className="absolute top-5 left-5 md:top-8 md:left-8 h-10 w-10 md:h-12 md:w-12 rounded-full glass hidden md:flex items-center justify-center text-xs font-black text-emerald-500 opacity-0 group-hover:opacity-100 transition-all duration-500">
        {String(index + 1).padStart(2, '0')}
      </div>
    </div>
  );
};
