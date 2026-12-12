import React, { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Quote } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { InteractiveBot } from './InteractiveBot';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onOpenConnect: () => void;
}

const ROTATING_QUOTES = [
  'B.Tech CSE graduate building scalable, production-ready MERN apps with polished UX.',
  'Figma prototypes turned into pixel-accurate React and Tailwind interfaces.',
  'Developing AI-powered MERN workflows with Google Generative AI integration.',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onOpenConnect,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lastScrollY = useRef(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrollVelocity, setScrollVelocity] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE_META.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let decayTimeout: ReturnType<typeof setTimeout> | null = null;
    let rafId: number | null = null;

    const updateScroll = () => {
      const y = window.scrollY;
      const velocity = y - lastScrollY.current;
      lastScrollY.current = y;

      const heroHeight = sectionRef.current?.offsetHeight || 680;
      const progress = Math.max(0, Math.min(1, y / (heroHeight * 0.75)));
      setScrollProgress(progress);
      setScrollVelocity(velocity);

      if (decayTimeout) clearTimeout(decayTimeout);
      decayTimeout = setTimeout(() => setScrollVelocity(0), 140);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (decayTimeout) clearTimeout(decayTimeout);
    };
  }, []);

  const cycleQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % ROTATING_QUOTES.length);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.09] architectural-grid"
    >
      <div className="pointer-events-none absolute inset-0 studio-spotlight" />

      <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-12 lg:pt-14 lg:pb-16">
        {/* Main Architectural 3-Column Studio Frame */}
        <div className="relative grid grid-cols-1 border border-white/[0.1] bg-[#08080a]/75 lg:grid-cols-12">
          <span aria-hidden="true" className="pointer-events-none absolute -top-1.5 -left-1.5 font-mono text-xs text-zinc-500">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -top-1.5 -right-1.5 font-mono text-xs text-zinc-500">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -left-1.5 font-mono text-xs text-zinc-500">+</span>
          <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 -right-1.5 font-mono text-xs text-zinc-500">+</span>

          {/* Left Column: Quote + Oversized Name Lockup */}
          <div className="flex flex-col justify-between border-b border-white/[0.09] p-7 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
            <div>
              <div className="flex items-center justify-between">
                <Quote className="h-5 w-5 text-zinc-500" />
                <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                  {PROFILE_META.handle}
                </span>
              </div>

              <p className="mt-5 font-mono text-xs leading-relaxed uppercase tracking-wider text-zinc-300">
                {ROTATING_QUOTES[quoteIndex]}
              </p>

              <p className="mt-3 font-mono text-[11px] text-zinc-500">
                {PROFILE_META.location} · {PROFILE_META.currentOrg}
              </p>
            </div>

            <div className="mt-12 lg:mt-16">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                Hello, world. I am
              </p>

              <h1 className="mt-3 text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[0.98]">
                Rohit Kashyap
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center border border-white/25 bg-white/[0.03] px-3 py-1.5 font-mono text-xs font-semibold tracking-wider uppercase text-white">
                  {PROFILE_META.roles[roleIndex]}
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {PROFILE_META.availability}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-2.5 text-xs font-semibold tracking-wide text-black transition-colors hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Capabilities
                  <ArrowDownRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 px-5 py-2.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white/40 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Connect Directly
                </button>
              </div>
            </div>
          </div>

          {/* Center Column: Interactive 3D-Style Companion */}
          <div className="relative flex min-h-[380px] flex-col items-center justify-between border-b border-white/[0.09] p-6 lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">
                Studio Viewport
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 tabular-nums">
                Node 0{quoteIndex + 1} / 03
              </span>
            </div>

            <div className="my-auto flex items-center justify-center py-4">
              <InteractiveBot
                activeQuoteIndex={quoteIndex}
                onBotClick={cycleQuote}
                scrollProgress={scrollProgress}
                scrollVelocity={scrollVelocity}
              />
            </div>

            <div className="flex w-full items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>MERN · GEN AI · 3D WEB</span>
              <span className="tabular-nums">PORTFOLIO 2026</span>
            </div>
          </div>

          {/* Right Column: Capability Index & GitHub Direct Link */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                Core Disciplines
              </p>
              <ul className="mt-5 space-y-3 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-300">
                <li className="flex items-center justify-between">
                  <span>Full Stack (MERN)</span>
                  <span className="text-zinc-600 tabular-nums">01</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>UI/UX &amp; Prototyping</span>
                  <span className="text-zinc-600 tabular-nums">02</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Generative AI</span>
                  <span className="text-zinc-600 tabular-nums">03</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Real-Time &amp; Payments</span>
                  <span className="text-zinc-600 tabular-nums">04</span>
                </li>
                <li className="flex items-center justify-between">
                  <span>Creative 3D Web</span>
                  <span className="text-zinc-600 tabular-nums">05</span>
                </li>
              </ul>
            </div>

            <div className="mt-10 border-t border-white/[0.08] pt-6">
              <p className="text-xs leading-relaxed text-zinc-400">
                Your engineering partner for scalable web apps, UI systems, and applied AI.
              </p>

              <a
                href={PROFILE_META.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-white transition-colors hover:text-zinc-300"
              >
                github.com/rohitkashyap7398
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Row Below Hero Frame */}
        <div className="mt-6 grid grid-cols-2 border border-white/[0.09] bg-[#08080a] lg:grid-cols-4">
          {PROFILE_META.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-6 ${
                idx < 3 ? 'border-b lg:border-b-0 lg:border-r border-white/[0.08]' : ''
              } ${idx % 2 === 0 ? 'border-r lg:border-r border-white/[0.08]' : ''}`}
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight text-white tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-zinc-400">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
