import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { PROFILE_META } from '../data/portfolioData';
import { TechIcon } from './TechIcon';

export const ConnectSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [composedSuccess, setComposedSuccess] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_META.links.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSendNote = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${senderName.trim() ? ` from ${senderName.trim()}` : ''}`
    );
    const body = encodeURIComponent(messageText.trim() || 'Hi Rohit, let us connect!');
    window.location.href = `mailto:${PROFILE_META.links.email}?subject=${subject}&body=${body}`;
    setComposedSuccess(true);
    setTimeout(() => setComposedSuccess(false), 3000);
  };

  const channels = [
    {
      index: '01',
      label: 'LinkedIn',
      iconName: 'LinkedIn',
      value: PROFILE_META.links.linkedinLabel,
      href: PROFILE_META.links.linkedin,
    },
    {
      index: '02',
      label: 'GitHub',
      iconName: 'GitHub',
      value: PROFILE_META.links.githubLabel,
      href: PROFILE_META.links.github,
    },
    {
      index: '03',
      label: 'Portfolio',
      iconName: 'Vercel',
      value: PROFILE_META.links.portfolioLabel,
      href: PROFILE_META.links.portfolio,
    },
  ];

  return (
    <section id="connect" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Channels Column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              Let&apos;s Work Together
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s build{' '}
              <span className="font-serif font-semibold italic text-zinc-300">
                something
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400">
              Open to full-time Full Stack (MERN) and UI/UX engineering roles, remote product teams, and select freelance builds.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-px border border-white/[0.1] bg-white/[0.08] sm:grid-cols-2">
              {channels.map((ch) => (
                <a
                  key={ch.index}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 bg-[#08080a] p-5 transition-colors hover:bg-[#0e0e13]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#121218]">
                      <TechIcon name={ch.iconName} className="h-6 w-6" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                        {ch.label}
                      </p>
                      <p className="mt-1 truncate text-sm font-semibold text-white">
                        {ch.value}
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-white" />
                </a>
              ))}

              {/* Email Copy Card with Gmail Vector Icon */}
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex items-center justify-between gap-4 bg-[#08080a] p-5 text-left transition-colors hover:bg-[#0e0e13] cursor-pointer"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#121218]">
                    <TechIcon name="Gmail" className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {copiedEmail ? 'Copied to clipboard' : 'Gmail · click to copy'}
                    </p>
                    <p className="mt-1 truncate text-sm font-semibold text-white">
                      {PROFILE_META.links.email}
                    </p>
                  </div>
                </div>
                {copiedEmail ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-white" />
                )}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500">
              <span>Full-Time Opportunities</span>
              <span aria-hidden="true">·</span>
              <span>Open to Relocation &amp; Remote</span>
              <span aria-hidden="true">·</span>
              <span className="text-zinc-300">Lucknow, IN</span>
            </div>
          </div>

          {/* Right Direct Note Composer */}
          <div className="lg:col-span-5">
            <form
              onSubmit={handleSendNote}
              className="flex h-full flex-col justify-between border border-white/[0.1] bg-[#08080a] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                  <Mail className="h-4 w-4" />
                  <span>Direct Message</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-white">
                  Send a quick brief
                </h3>

                <div className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="sender-name"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Your Name
                    </label>
                    <input
                      id="sender-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Recruiter or Founder name"
                      className="mt-1.5 w-full border border-white/15 bg-[#050506] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message-body"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="message-body"
                      rows={4}
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      placeholder="Share a role, project scope, or collaboration idea..."
                      className="mt-1.5 w-full resize-none border border-white/15 bg-[#050506] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-zinc-500">
                  {composedSuccess ? 'Mail client opened.' : 'Opens your default email client'}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-white px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-black transition-colors hover:bg-zinc-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Send Email
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Quiet Editorial Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500">
            © 2026 Rohit Kashyap. Designed and engineered in Lucknow, IN.
          </p>
          <div className="flex items-center gap-6 text-xs text-zinc-400">
            <a
              href={PROFILE_META.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a
              href={PROFILE_META.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              LinkedIn
            </a>
            <a href="#top" className="hover:text-white">
              Back to top
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
