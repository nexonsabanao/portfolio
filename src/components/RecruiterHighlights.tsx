import React from 'react';
import { profileData } from '../data/portfolioData';
import { Reveal } from './Reveal';

export const RecruiterHighlights: React.FC = () => {
  return (
    <section
      id="education"
      className="py-10 md:py-14 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30"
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
        <div className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {profileData.education.degree}
              </h3>
              <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                {profileData.education.institution}
              </div>
            </div>

            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {profileData.education.graduationDate} · Cavite, Philippines
            </div>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
            I learned by doing. Every subject came with a project, so I built websites, Android apps, and an IoT flood alert system while I studied. I also completed on-the-job training at MDRRMO, where I handled records and reports.
          </p>
        </div>
      </Reveal>
    </section>
  );
};
