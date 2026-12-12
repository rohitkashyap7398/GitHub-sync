import React from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="border-b border-white/[0.09] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            Experience & Education
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Where I&apos;ve{' '}
            <span className="font-serif font-semibold italic text-zinc-300">
              worked
            </span>
          </h2>
        </div>

        {/* Work History separated by crisp hairline dividers */}
        <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
          {EXPERIENCES.map((exp) => (
            <article key={exp.company} className="py-8">
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white">
                    {exp.company}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-zinc-300">
                    {exp.role}
                  </p>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs text-zinc-400 tabular-nums">
                  <span className="text-white">{exp.period}</span>
                  <span aria-hidden="true" className="text-zinc-700">
                    ·
                  </span>
                  <span>{exp.location}</span>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                {exp.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* 2-Column Education & Certifications Ledger */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-center gap-2.5 border-b border-white/[0.09] pb-3">
              <GraduationCap className="h-4 w-4 text-zinc-300" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-300">
                Education
              </h3>
            </div>
            <div className="space-y-5">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{edu.degree}</p>
                    <p className="mt-0.5 text-xs text-zinc-400">{edu.institution}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                    {edu.year}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-6 flex items-center gap-2.5 border-b border-white/[0.09] pb-3">
              <Award className="h-4 w-4 text-zinc-300" />
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-300">
                Certifications
              </h3>
            </div>
            <div className="space-y-5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <p className="text-sm font-semibold text-white">{cert.title}</p>
                  <span className="font-mono text-xs text-zinc-400 shrink-0">
                    {cert.issuer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
