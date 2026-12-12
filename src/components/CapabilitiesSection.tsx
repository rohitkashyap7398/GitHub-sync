import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { CAPABILITIES } from '../data/portfolioData';

export const CapabilitiesSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(CAPABILITIES[1].id);
  const activeItem = CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];

  return (
    <section id="capabilities" className="border-b border-white/[0.09] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              About & Capabilities
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              What I{' '}
              <span className="font-serif font-semibold italic text-zinc-300">
                build
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Select any capability cell across the architectural rail to inspect deliverables and core technologies.
          </p>
        </div>

        {/* Horizontal Architectural Index Strip (Inspired by 00:12-00:19 of reference) */}
        <div className="grid grid-cols-1 border border-white/[0.1] bg-[#08080a] sm:grid-cols-2 lg:grid-cols-5">
          {CAPABILITIES.map((cap, idx) => {
            const isActive = cap.id === activeItem.id;
            return (
              <button
                key={cap.id}
                type="button"
                onClick={() => setActiveId(cap.id)}
                className={`group relative flex flex-col justify-between p-5 text-left transition-colors duration-150 cursor-pointer ${
                  idx < CAPABILITIES.length - 1
                    ? 'border-b lg:border-b-0 lg:border-r border-white/[0.08]'
                    : ''
                } ${
                  isActive
                    ? 'bg-white/[0.06]'
                    : 'hover:bg-white/[0.02]'
                }`}
              >
                {/* Top prismatic indicator on active tab */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[2px] prismatic-hairline"
                  />
                )}

                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'text-white font-semibold' : 'text-zinc-500'
                    }`}
                  >
                    {cap.index}
                  </span>
                  {isActive && (
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                      Active
                    </span>
                  )}
                </div>

                <div className="mt-6">
                  <h3
                    className={`text-sm font-bold uppercase tracking-wide ${
                      isActive ? 'text-white' : 'text-zinc-300 group-hover:text-white'
                    }`}
                  >
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-zinc-500 line-clamp-2">
                    {cap.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Split Focus Spotlight Panel */}
        <div className="grid grid-cols-1 border-x border-b border-white/[0.1] bg-[#0a0a0d] lg:grid-cols-12">
          <div className="flex flex-col justify-between border-b border-white/[0.08] p-8 lg:col-span-6 lg:border-r lg:border-b-0 sm:p-10">
            <div>
              <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                <span className="tabular-nums text-white font-semibold">
                  Focus {activeItem.index} / 05
                </span>
                <span aria-hidden="true" className="text-zinc-700">
                  ·
                </span>
                <span>{activeItem.title}</span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {activeItem.focusTitle}
              </h3>

              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                {activeItem.focusDescription}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/[0.08] pt-5 font-mono text-xs text-zinc-400">
              <span className="text-zinc-500">Core Stack:</span>
              {activeItem.coreStack.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="text-white">{tech}</span>
                  {idx < activeItem.coreStack.length - 1 && (
                    <span aria-hidden="true" className="text-zinc-700">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 lg:col-span-6 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
              Production Deliverables
            </p>
            <ul className="mt-5 space-y-4">
              {activeItem.deliverables.map((line) => (
                <li key={line} className="flex items-start gap-3.5 text-sm leading-relaxed text-zinc-200">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-white/20 bg-white/[0.04] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
