import React from 'react';
import { motion } from 'motion/react';
import { workExperience } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-10 md:py-14 border-t border-slate-200/80 dark:border-slate-800/80"
      aria-label="Work Experience"
    >
      <Reveal className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Header */}
        <div className="space-y-1">
          <div className="text-xs uppercase tracking-widest font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
            Career
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Experience
          </h2>
        </div>

        {/* Work Experience Items */}
        <div className="space-y-4">
          {workExperience.map((job) => (
            <motion.div
              key={job.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="p-5 rounded-xl bg-white/85 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 space-y-3 shadow-xs hover:shadow-lg hover:shadow-emerald-500/10 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex flex-wrap items-center gap-2">
                    {job.role}
                    {job.current && (
                      <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20">
                        Current
                      </span>
                    )}
                  </h3>
                  <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {job.company}
                  </div>
                </div>

                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {job.startDate} – {job.current ? 'Present' : job.endDate} · {job.location}
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="space-y-2">
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-outside pl-5">
                  {job.responsibilities.map((resp, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tools Used */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-900 dark:text-slate-200">
                  Tools:
                </span>
                {job.toolsUsed.map((tool) => (
                  <span
                    key={tool}
                    className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-xs"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </section>
  );
};
