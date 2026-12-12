import React, { useState } from 'react';
import { Bot } from 'lucide-react';
import { ORBIT_NODES, TECH_STACK, TechItem } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

type DomainFilter =
  | 'All'
  | 'Frontend'
  | 'Backend'
  | 'Design & Motion'
  | 'Tools & Platforms'
  | 'AI & Integrations';

const DOMAINS: DomainFilter[] = [
  'All',
  'Frontend',
  'Backend',
  'Design & Motion',
  'Tools & Platforms',
  'AI & Integrations',
];

export const TechStackSection: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<DomainFilter>('All');
  const [activeTool, setActiveTool] = useState<TechItem>(TECH_STACK[0]);

  const filteredTools =
    selectedDomain === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((t) => t.domain === selectedDomain);

  const handleOrbitSelect = (nodeId: string) => {
    const found = TECH_STACK.find((t) => t.name === nodeId);
    if (found) {
      setActiveTool(found);
    }
  };

  return (
    <section id="stack" className="border-b border-white/[0.09] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Engineering Stack · Clean Vector Icons
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Tools I{' '}
              <span className="font-serif font-semibold italic text-zinc-300">
                ship with
              </span>
            </h2>

            <div className="mt-8 flex items-baseline gap-4">
              <span className="font-display text-5xl font-extrabold tracking-tight text-white tabular-nums">
                {TECH_STACK.length}
              </span>
              <div>
                <p className="text-sm font-medium text-zinc-200">
                  Production tools across 5 domains
                </p>
                <p className="mt-0.5 font-mono text-xs text-zinc-500">
                  MERN · Gen AI · ML · Cloud · 3D Web
                </p>
              </div>
            </div>

            {/* Active Tool Inspector with Full-Color Icon Tile */}
            <div className="mt-8 border border-white/[0.1] bg-[#09090c] p-5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-zinc-400">
                  {activeTool.domain}
                </span>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {activeTool.shortCode}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3.5">
                <div
                  style={{ borderColor: activeTool.tint }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-[#0e0e13]"
                >
                  <TechIcon name={activeTool.name} className="h-6 w-6" />
                </div>
                <p className="text-lg font-bold text-white">{activeTool.name}</p>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                {activeTool.summary}
              </p>
            </div>
          </div>

          {/* Interactive Full Stack Architecture Orbit */}
          <div className="lg:col-span-7">
            <div className="relative h-[350px] w-full overflow-hidden border border-white/[0.1] bg-[#08080a]">
              <div className="pointer-events-none absolute inset-0 studio-spotlight" />

              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {ORBIT_NODES.map((node) => {
                  const isSelected = activeTool.name === node.id;
                  return (
                    <line
                      key={node.id}
                      x1="50"
                      y1="50"
                      x2={node.x}
                      y2={node.y}
                      stroke={isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.14)'}
                      strokeWidth={isSelected ? '0.45' : '0.22'}
                      strokeDasharray={isSelected ? undefined : '1.4 1.4'}
                    />
                  );
                })}
              </svg>

              {/* Center Hub with Prismatic Ring */}
              <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="rounded-full prismatic-visor-ring p-[2px] shadow-[0_0_28px_rgba(255,255,255,0.12)]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#08080a]">
                    <Bot className="h-6 w-6 text-white" />
                  </div>
                </div>
                <span className="mt-2 font-mono text-[10px] font-semibold tracking-widest uppercase text-zinc-300">
                  Full Stack
                </span>
              </div>

              {/* Orbit Nodes with Language Icons */}
              {ORBIT_NODES.map((node) => {
                const isSelected = activeTool.name === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => handleOrbitSelect(node.id)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 font-mono text-xs transition-all duration-150 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'border-white bg-[#18181f] text-white font-semibold shadow-lg'
                        : 'border-white/15 bg-[#0c0c10]/95 text-zinc-300 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    <TechIcon name={node.id} className="h-3.5 w-3.5 shrink-0" />
                    <span>{node.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Domain Filter Tabs */}
        <div className="mt-12 flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-4">
          {DOMAINS.map((domain) => {
            const isActive = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                onClick={() => setSelectedDomain(domain)}
                className={`rounded-md px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black font-semibold'
                    : 'border border-white/[0.08] bg-[#0a0a0d] text-zinc-400 hover:border-white/25 hover:text-white'
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>

        {/* Sleek Rounded-2xl Full-Color Icon Tiles matching Reference Screenshot */}
        <div className="mt-8 grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
          {filteredTools.map((tool) => {
            const isActive = activeTool.name === tool.name;
            return (
              <button
                key={tool.name}
                type="button"
                onClick={() => setActiveTool(tool)}
                className="group flex flex-col items-center gap-2.5 text-center cursor-pointer focus-visible:outline-none"
              >
                <div
                  style={{
                    borderColor: isActive ? '#ffffff' : tool.tint,
                    background: isActive
                      ? `radial-gradient(circle at center, ${tool.tint}, rgba(14,14,19,0.95))`
                      : `radial-gradient(circle at center, ${tool.tint.replace('0.2', '0.1')}, rgba(11,11,15,0.95))`,
                  }}
                  className={`flex h-20 w-20 items-center justify-center rounded-2xl border transition-transform duration-200 group-hover:-translate-y-1 ${
                    isActive ? 'shadow-[0_0_24px_rgba(255,255,255,0.12)]' : ''
                  }`}
                >
                  <TechIcon name={tool.name} className="h-9 w-9 transition-transform duration-200 group-hover:scale-110" />
                </div>
                <span
                  className={`max-w-full truncate font-mono text-xs transition-colors ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-zinc-400 group-hover:text-zinc-200'
                  }`}
                >
                  {tool.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
