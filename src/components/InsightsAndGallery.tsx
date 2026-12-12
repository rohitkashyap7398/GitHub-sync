import React, { useEffect, useState } from 'react';
import { AI_MARKET_DATA } from '../data/portfolioData';
import { DotMatrixText } from './DotMatrixWidgets';

const ML_TOOLS = [
  { label: 'TF', level: 8 },
  { label: 'PT', level: 7 },
  { label: 'CV', level: 6 },
  { label: 'SK', level: 6 },
  { label: 'NP', level: 5 },
  { label: 'PD', level: 5 },
  { label: 'AI', level: 8 },
];

const NLP_WAVEFORM = [3, 4, 3, 5, 8, 2, 4, 4, 6, 9, 3, 4, 5, 4, 7, 3, 5, 4, 6, 8, 3, 4];

const SENSOR_CLUSTER = [
  [0, 0, 1, 1, 1, 0, 0, 0, 0],
  [0, 1, 1, 1, 1, 1, 0, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 0, 2, 0, 2, 0, 2, 0, 0],
  [0, 2, 0, 0, 2, 0, 0, 2, 0],
];

export const InsightsAndGallery: React.FC = () => {
  const [activeSegmentId, setActiveSegmentId] = useState<string>('ml');
  const [tick, setTick] = useState(0);
  const [focusActive, setFocusActive] = useState(true);
  const [focusSeconds, setFocusSeconds] = useState(29 * 60 + 49);

  // Subtle LED pulse & focus timer tick matching the living dot-matrix video
  useEffect(() => {
    const pulse = setInterval(() => {
      setTick((t) => (t + 1) % 24);
      if (focusActive) {
        setFocusSeconds((s) => (s > 0 ? s - 1 : 30 * 60));
      }
    }, 1000);
    return () => clearInterval(pulse);
  }, [focusActive]);

  const activeSegment =
    AI_MARKET_DATA.find((s) => s.id === activeSegmentId) ?? AI_MARKET_DATA[4];

  const focusMins = String(Math.floor(focusSeconds / 60)).padStart(2, '0');
  const focusSecs = String(focusSeconds % 60).padStart(2, '0');
  const litFocusBlocks = Math.max(1, Math.round((focusSeconds / (30 * 60)) * 24));

  // Total 144 LED cells in Tile 1 waffle grid (18 cols x 8 rows) -> 66% = 95 lit cells
  const totalWaffleDots = 18 * 8;
  const mlLitCount = Math.round(totalWaffleDots * 0.66);

  return (
    <section id="ai-market" className="border-b border-white/[0.09] py-20">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              AI Market &amp; Telemetry · 2024
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              The AI market{' '}
              <span className="font-serif font-semibold italic text-zinc-300">
                in 2024
              </span>
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-400">
            Interactive dot-matrix telemetry · Click any tile to inspect takeaway
          </p>
        </div>

        {/* 6-Tile Dot-Matrix Bento Grid (Inspired directly by reference video) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* TILE 1: Machine Learning (66%) — LED Waffle Grid */}
          <button
            type="button"
            onClick={() => setActiveSegmentId('ml')}
            className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-200 cursor-pointer ${
              activeSegmentId === 'ml'
                ? 'border-white/30 bg-[#121216]'
                : 'border-white/[0.07] bg-[#0e0e11] hover:border-white/20'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-white">Machine Learning</p>
                <p className="mt-0.5 text-xs text-zinc-500">Dominant Market Share</p>
              </div>
              <span className="font-mono text-[11px] text-sky-400 tabular-nums">
                2024
              </span>
            </div>

            {/* Dot-Matrix Waffle Grid + Dot Digits */}
            <div className="my-6 space-y-5">
              <DotMatrixText value="66%" dotSize={4.5} gap={2} />

              <div
                style={{ gridTemplateColumns: 'repeat(18, minmax(0, 1fr))' }}
                className="grid gap-1.5"
              >
                {Array.from({ length: totalWaffleDots }).map((_, idx) => {
                  const isLit = idx < mlLitCount;
                  const isHighlight = isLit && (idx + tick) % 19 === 0;
                  return (
                    <span
                      key={idx}
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                        isHighlight
                          ? 'bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.75)]'
                          : isLit
                          ? 'bg-zinc-200'
                          : 'bg-white/[0.08]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-xs text-zinc-500 tabular-nums">
              <span>of 100% AI market</span>
              <span className="font-semibold text-white">66%</span>
            </div>
          </button>

          {/* TILE 2: Emerging Segments Breakdown — Vertical LED Equalizer */}
          <button
            type="button"
            onClick={() => setActiveSegmentId('autonomous')}
            className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-200 cursor-pointer ${
              activeSegmentId === 'autonomous'
                ? 'border-white/30 bg-[#121216]'
                : 'border-white/[0.07] bg-[#0e0e11] hover:border-white/20'
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-white">Market Breakdown</p>
              <p className="mt-0.5 text-xs text-zinc-500">5 Global Categories</p>
            </div>

            <div className="my-6 flex items-end justify-between gap-3 px-1">
              {[
                { id: 'nlp', label: 'NLP', dots: 5, activeDots: 3 },
                { id: 'autonomous', label: 'Auto', dots: 5, activeDots: 3 },
                { id: 'vision', label: 'Vis', dots: 5, activeDots: 3 },
                { id: 'robotics', label: 'Bot', dots: 4, activeDots: 2 },
                { id: 'ml', label: 'ML', dots: 9, activeDots: 8 },
              ].map((col) => {
                const isSelected = activeSegmentId === col.id;
                return (
                  <div
                    key={col.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSegmentId(col.id);
                    }}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <div className="flex flex-col-reverse gap-1.5">
                      {Array.from({ length: 9 }).map((_, rowIdx) => {
                        const lit = rowIdx < col.dots;
                        const blueAccent = lit && rowIdx >= col.activeDots;
                        return (
                          <span
                            key={rowIdx}
                            className={`h-2 w-2 rounded-full transition-colors ${
                              blueAccent || (lit && isSelected)
                                ? 'bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.65)]'
                                : lit
                                ? 'bg-zinc-200'
                                : 'bg-white/[0.07]'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? 'text-white font-semibold' : 'text-zinc-500'
                      }`}
                    >
                      {col.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between font-mono text-xs text-zinc-500 tabular-nums">
              <span>NLP · Auto · Vision · Bot · ML</span>
              <span className="text-zinc-300">100%</span>
            </div>
          </button>

          {/* TILE 3: Natural Language Processing (10%) — Dot-Matrix Waveform */}
          <button
            type="button"
            onClick={() => setActiveSegmentId('nlp')}
            className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-200 cursor-pointer ${
              activeSegmentId === 'nlp'
                ? 'border-white/30 bg-[#121216]'
                : 'border-white/[0.07] bg-[#0e0e11] hover:border-white/20'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Language &amp; LLM</p>
                <p className="mt-0.5 text-xs text-zinc-500">NLP Market Share</p>
              </div>
              <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                10% · GEN AI
              </span>
            </div>

            <div className="my-5 flex items-baseline justify-between gap-4">
              <DotMatrixText value="10%" dotSize={4.5} gap={2} />
              <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                Gemini · Prompting
              </span>
            </div>

            {/* Dot-Matrix Pulse Waveform */}
            <div className="my-2 flex h-16 items-end justify-between gap-1">
              {NLP_WAVEFORM.map((height, colIdx) => {
                const shifted = (colIdx + tick) % NLP_WAVEFORM.length;
                const val = NLP_WAVEFORM[shifted];
                return (
                  <div key={colIdx} className="flex flex-col-reverse gap-1">
                    {Array.from({ length: 9 }).map((_, rIdx) => {
                      const isPeak = rIdx === val - 1;
                      const isUnder = rIdx < val - 1;
                      return (
                        <span
                          key={rIdx}
                          className={`h-1.5 w-1.5 rounded-full ${
                            isPeak
                              ? 'bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.85)]'
                              : isUnder
                              ? 'bg-white/20'
                              : 'bg-white/[0.04]'
                          }`}
                        />
                      );
                    })}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-xs text-zinc-500">
              <span>Live signal</span>
              <span className="text-zinc-200">Active</span>
            </div>
          </button>

          {/* TILE 4: Build Focus Timer & LED Progress Blocks (Exact Focus Tile aesthetic) */}
          <button
            type="button"
            onClick={() => setFocusActive((prev) => !prev)}
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-[#0e0e11] p-6 text-left transition-colors duration-200 hover:border-white/25 cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Focus Sprint</p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  {focusActive ? 'Running · Click to pause' : 'Paused · Click to resume'}
                </p>
              </div>
              <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                Session 2 of 4
              </span>
            </div>

            <div className="my-5 flex justify-center py-1">
              <DotMatrixText
                value={`${focusMins}:${focusSecs}`}
                dotSize={4.5}
                gap={2}
              />
            </div>

            {/* Signature 2-Row Chunky LED Block Progress Bar */}
            <div className="grid grid-cols-12 gap-1.5">
              {Array.from({ length: 24 }).map((_, idx) => {
                const isLit = idx < litFocusBlocks;
                return (
                  <span
                    key={idx}
                    className={`h-3 rounded-[4px] transition-colors duration-200 ${
                      isLit
                        ? 'bg-zinc-100 shadow-[0_0_8px_rgba(255,255,255,0.22)]'
                        : 'bg-white/[0.08]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-xs text-zinc-500">
              <span>Deep work</span>
              <span className="tabular-nums text-zinc-200">30 min</span>
            </div>
          </button>

          {/* TILE 5: Computer Vision & Sensor AI (9% + 9%) — Dot-Matrix Sensor Constellation */}
          <button
            type="button"
            onClick={() => setActiveSegmentId('vision')}
            className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-200 cursor-pointer ${
              activeSegmentId === 'vision'
                ? 'border-white/30 bg-[#121216]'
                : 'border-white/[0.07] bg-[#0e0e11] hover:border-white/20'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Vision &amp; Sensors</p>
                <p className="mt-0.5 text-xs text-zinc-500">OpenCV + Autonomous</p>
              </div>
              <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                9% + 9%
              </span>
            </div>

            <div className="my-5 flex items-center justify-between gap-4">
              <DotMatrixText value="18%" dotSize={4.5} gap={2} />

              {/* Dot-Matrix Cloud/Sensor Constellation */}
              <div className="grid grid-cols-9 gap-1.5">
                {SENSOR_CLUSTER.map((row, rIdx) =>
                  row.map((cell, cIdx) => {
                    const shimmer = cell === 2 && (rIdx + cIdx + tick) % 3 === 0;
                    return (
                      <span
                        key={`${rIdx}-${cIdx}`}
                        className={`h-1.5 w-1.5 rounded-full transition-opacity duration-300 ${
                          cell === 1
                            ? 'bg-zinc-200'
                            : cell === 2
                            ? shimmer
                              ? 'bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.85)]'
                              : 'bg-sky-400/35'
                            : 'bg-transparent'
                        }`}
                      />
                    );
                  })
                )}
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-xs text-zinc-500 tabular-nums">
              <span>Vision 9% · Auto 9%</span>
              <span className="text-zinc-200">18% total</span>
            </div>
          </button>

          {/* TILE 6: AI Robotics (6%) & ML Framework Activity — Vertical Dotted Histogram */}
          <button
            type="button"
            onClick={() => setActiveSegmentId('robotics')}
            className={`group flex flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-200 cursor-pointer ${
              activeSegmentId === 'robotics'
                ? 'border-white/30 bg-[#121216]'
                : 'border-white/[0.07] bg-[#0e0e11] hover:border-white/20'
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-white">AI Robotics &amp; ML</p>
                <p className="mt-0.5 text-xs text-zinc-500">Core Frameworks</p>
              </div>
              <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                6% Share
              </span>
            </div>

            <div className="my-5 flex items-end justify-between gap-4">
              <div className="self-start">
                <DotMatrixText value="06%" dotSize={4.5} gap={2} />
                <p className="mt-2 font-mono text-[10px] text-zinc-500">
                  Robotics · Edge
                </p>
              </div>

              <div className="flex items-end gap-2">
                {ML_TOOLS.map((tool) => (
                  <div key={tool.label} className="flex flex-col items-center gap-1.5">
                    <div className="flex flex-col-reverse gap-1">
                      {Array.from({ length: 8 }).map((_, rIdx) => {
                        const isTop = rIdx === tool.level - 1;
                        const isLit = rIdx < tool.level - 1;
                        return (
                          <span
                            key={rIdx}
                            className={`h-1.5 w-1.5 rounded-full ${
                              isTop
                                ? 'bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.85)]'
                                : isLit
                                ? 'bg-zinc-300'
                                : 'bg-white/[0.06]'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <span className="font-mono text-[9px] text-zinc-500">
                      {tool.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
              <span>TF · PT · CV · SK · NP · PD</span>
              <span className="text-zinc-200 tabular-nums">06%</span>
            </div>
          </button>
        </div>

        {/* Active Segment Takeaway Footer */}
        <div className="mt-6 flex flex-col justify-between gap-4 border border-white/[0.08] bg-[#0a0a0d] px-6 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Dev Takeaway · {activeSegment.label} ({activeSegment.share}%)
            </p>
            <p className="mt-1 text-sm text-zinc-200">{activeSegment.takeaway}</p>
          </div>
          <span className="font-mono text-[11px] text-zinc-500 shrink-0">
            Source: Statista Market Insights
          </span>
        </div>
      </div>
    </section>
  );
};
