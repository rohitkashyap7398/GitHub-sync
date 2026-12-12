import React, { useEffect, useState } from 'react';

const RULER_SECTIONS = [
  { id: 'top', label: 'INTRO' },
  { id: 'capabilities', label: 'BUILD' },
  { id: 'stack', label: 'STACK' },
  { id: 'experience', label: 'WORK' },
  { id: 'identity', label: 'DEV ID' },
  { id: 'ai-market', label: 'GRAPH' },
  { id: 'connect', label: 'CONNECT' },
];

export const SectionRuler: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const handleScroll = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let current = RULER_SECTIONS[0].id;
      for (const sec of RULER_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollMid) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Section progress ruler"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2"
    >
      {RULER_SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <button
            key={sec.id}
            type="button"
            onClick={() => jumpTo(sec.id)}
            className="group flex items-center gap-2.5 py-1 text-right cursor-pointer focus-visible:outline-none"
          >
            <span
              className={`font-mono text-[9px] tracking-[0.18em] transition-colors ${
                isActive
                  ? 'text-white font-semibold'
                  : 'text-zinc-600 group-hover:text-zinc-300'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block h-px transition-all duration-200 ${
                isActive ? 'w-5 bg-white' : 'w-2.5 bg-zinc-700 group-hover:w-4 group-hover:bg-zinc-400'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
};
