import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Eye } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import {
  buildVisualGithubReadme,
  getAllGithubBundleFiles,
} from '../utils/githubSvgGenerator';
import { createZipBlob } from '../utils/zipBuilder';

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  downloadBlob(filename, new Blob([content], { type: mime }));
}

export const DeveloperIdAndShowreel: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [previewOpen, setPreviewOpen] = useState(true);

  const svgFiles = useMemo(() => getAllGithubBundleFiles(), []);
  const visualReadme = useMemo(() => buildVisualGithubReadme(), []);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleDownloadZipBundle = () => {
    const zipBlob = createZipBlob([
      { name: 'README.md', content: visualReadme },
      ...svgFiles.map((file) => ({ name: file.filename, content: file.content })),
    ]);
    downloadBlob('rohit-github-profile.zip', zipBlob);
  };

  return (
    <section id="identity" className="border-b border-white/[0.09] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Developer ID · 2026
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white">
              GitHub Identity &amp; Animated SVG README Pack
            </h2>
            <p className="mt-1 text-xs text-zinc-400">
              No folder needed: unzip <code className="font-mono text-zinc-200">rohit-github-profile.zip</code> and drag all 6 files straight onto{' '}
              <code className="font-mono text-zinc-200">rohitkashyap7398/rohitkashyap7398</code> — or copy each file below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadZipBundle}
              className="inline-flex items-center gap-2 bg-white px-4 py-2 font-mono text-xs font-semibold text-black transition-colors hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download ZIP (All 6 Files)
            </button>

            <button
              type="button"
              onClick={() => copyText('readme', visualReadme)}
              className="inline-flex items-center gap-2 border border-white/20 bg-[#0c0c10] px-4 py-2 font-mono text-xs text-white transition-colors hover:border-white/40 hover:bg-white/[0.06] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedKey === 'readme' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
              )}
              {copiedKey === 'readme' ? 'README.md Copied' : 'Copy README.md'}
            </button>

            <a
              href="https://github.com/rohitkashyap7398/rohitkashyap7398/upload/main"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 bg-[#0c0c10] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-white/40 hover:text-white whitespace-nowrap shrink-0"
            >
              Upload on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setPreviewOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-white/20 bg-[#0c0c10] px-3.5 py-2 font-mono text-xs text-zinc-300 transition-colors hover:border-white/40 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" />
              {previewOpen ? 'Hide SVG Files' : 'Inspect SVGs'}
            </button>
          </div>
        </div>

        {/* Individual SVG Download + Copy Bar */}
        {previewOpen && (
          <div className="mb-8 border border-white/[0.12] bg-[#09090c] p-5">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Root SVG Files for <span className="text-white">rohitkashyap7398/rohitkashyap7398</span> (Upload or Copy-Paste via Add file → Create new file)
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {svgFiles.map((file) => (
                <div
                  key={file.filename}
                  className="flex flex-col gap-2.5 border border-white/[0.1] bg-[#060608] p-3 font-mono text-xs text-zinc-200"
                >
                  <img
                    src={`data:image/svg+xml;utf8,${encodeURIComponent(file.content)}`}
                    alt={file.label}
                    className="h-24 w-full border border-white/[0.06] bg-[#060607] object-contain"
                  />
                  <span className="truncate font-semibold text-white">{file.filename}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => copyText(file.filename, file.content)}
                      className="flex flex-1 items-center justify-center gap-1.5 border border-white/15 bg-white/[0.04] px-2 py-1.5 text-[11px] text-zinc-200 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
                    >
                      {copiedKey === file.filename ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3 text-zinc-400" />
                      )}
                      {copiedKey === file.filename ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          file.filename,
                          file.content,
                          'image/svg+xml;charset=utf-8'
                        )
                      }
                      aria-label={`Download ${file.filename}`}
                      className="flex items-center justify-center border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-zinc-300 transition-colors hover:border-white/35 hover:text-white cursor-pointer"
                    >
                      <Download className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Identity Pass */}
          <div className="flex flex-col justify-between border border-white/[0.1] bg-[#08080a] p-7 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div className="rounded-full prismatic-visor-ring p-[2px]">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#08080a]">
                  <span className="font-serif text-xl font-bold italic text-white">
                    RK
                  </span>
                </div>
              </div>
              <span className="font-mono text-xs text-zinc-500 tabular-nums">
                {PROFILE_META.idCode}
              </span>
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-extrabold uppercase tracking-tight text-white">
                {PROFILE_META.name}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-300">
                FULL STACK DEVELOPER · MERN
              </p>
              <p className="mt-2 font-mono text-xs text-zinc-400">
                {PROFILE_META.handle} · {PROFILE_META.location}
              </p>
            </div>

            {/* Clean SVG Barcode */}
            <div className="mt-8 border-t border-white/[0.08] pt-5">
              <svg
                viewBox="0 0 240 34"
                className="h-8 w-full text-zinc-300"
                aria-label="Developer identification barcode"
              >
                {[
                  2, 6, 12, 16, 22, 26, 30, 38, 42, 46, 54, 58, 66, 72, 76, 84, 88, 96,
                  102, 108, 114, 122, 128, 134, 142, 148, 154, 162, 168, 174, 182, 188,
                  196, 202, 210, 218, 226, 232,
                ].map((x, idx) => (
                  <rect
                    key={x}
                    x={x}
                    y={2}
                    width={idx % 3 === 0 ? 3.2 : idx % 2 === 0 ? 1.8 : 1.1}
                    height={30}
                    fill="currentColor"
                    opacity={idx % 4 === 0 ? 0.95 : 0.65}
                  />
                ))}
              </svg>
              <div className="mt-3 flex items-center justify-between font-mono text-xs">
                <span className="text-zinc-400">Availability</span>
                <span className="text-white font-medium">
                  Available · Full-Time
                </span>
              </div>
            </div>
          </div>

          {/* Right Metrics & Current Assignment */}
          <div className="grid grid-cols-1 gap-px border border-white/[0.1] bg-white/[0.08] sm:grid-cols-2 lg:col-span-7">
            <div className="flex flex-col justify-between bg-[#08080a] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Public Repos
              </p>
              <p className="mt-4 font-display text-5xl font-extrabold tracking-tight text-white tabular-nums">
                56
              </p>
              <p className="mt-4 font-mono text-xs text-zinc-400">
                GitHub · RK · Oct 2026
              </p>
            </div>

            <div className="flex flex-col justify-between bg-[#08080a] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Tools &amp; Stack
              </p>
              <p className="mt-4 font-display text-5xl font-extrabold tracking-tight text-white tabular-nums">
                43
              </p>
              <p className="mt-4 font-mono text-xs text-zinc-400">
                5 Domains · MERN, ML &amp; Gen AI
              </p>
            </div>

            <div className="flex flex-col justify-between bg-[#08080a] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Building Since
              </p>
              <p className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white tabular-nums">
                JAN 2024
              </p>
              <p className="mt-4 font-mono text-xs text-zinc-400">
                Frontend · Full Stack
              </p>
            </div>

            <div className="flex flex-col justify-between bg-[#08080a] p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Current Role
              </p>
              <div className="mt-3">
                <p className="text-base font-bold text-white">
                  {PROFILE_META.currentOrg}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  Full Stack Developer Intern · UI/UX Designer
                </p>
              </div>
              <p className="mt-4 font-mono text-xs text-zinc-300">
                Sep 2025 – Present
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
