import React from 'react';
import { motion } from 'motion/react';
import { profileData } from '../data/portfolioData';
import { Reveal } from './Reveal';

const CORE_LANGUAGES = ['Python', 'Java', 'PHP', 'MySQL'];
const APPLIED_STACK = ['React', 'TypeScript', 'Kotlin', 'Excel'];

export const RecruiterHighlights: React.FC = () => {
  return (
    <section
      id="education"
      className="py-10 md:py-14 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/40 dark:bg-slate-900/25"
      aria-label="Academic Background"
    >
      <Reveal className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Section Header */}
        <div className="space-y-1">
          <div className="text-xs uppercase tracking-widest font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
            Academic
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education
          </h2>
        </div>

        {/* Dedicated Education Card */}
        <motion.div
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl bg-white/85 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 dark:hover:border-emerald-500/40 shadow-sm hover:shadow-lg hover:shadow-emerald-500/10 transition-all"
        >
          {/* Top Emerald Accent Bar */}
          <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />

          <div className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/70 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {profileData.education.degree}
                  </h3>
                  <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {profileData.education.institution}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/90 dark:bg-emerald-900/60 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {profileData.education.graduationDate}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">Cavite, Philippines</span>
              </div>
            </div>

            {/* BSIT Graduation Explanation & Personal Growth */}
            <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-950/50 border border-slate-200/70 dark:border-slate-800/70 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                My BSIT Journey &amp; Growth
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Graduating with a Bachelor of Science in Information Technology from Cavite State University was a journey of both technical discovery and personal growth. Through the programming languages and database skills they taught us—including Python, Java, PHP, and MySQL—I learned how to solve complex problems step by step, while the challenges, late-night debugging, and teamwork along the way taught me patience, discipline, and how to be a better, more dependable person.
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {CORE_LANGUAGES.map((lang) => (
                  <motion.span
                    key={lang}
                    whileHover={{ y: -2, scale: 1.04 }}
                    transition={{ duration: 0.15 }}
                    className="text-[11px] px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60 font-mono font-medium"
                  >
                    {lang}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Capstone &amp; Applied Work:</span> Nutriority Android app and administrative IT practicum at MDRRMO.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {APPLIED_STACK.map((tag) => (
                  <motion.span
                    key={tag}
                    whileHover={{ y: -1.5 }}
                    transition={{ duration: 0.15 }}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
};
