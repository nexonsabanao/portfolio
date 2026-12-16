import React, { useState } from 'react';
import { technicalSkills } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface SkillIcon {
  short: string;
  usage: string;
  icon: React.ReactNode;
}

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  className: 'w-5 h-5',
};

const skillIcons: Record<string, SkillIcon> = {
  'TypeScript & JavaScript': {
    short: 'TS / JS',
    usage: 'I use TypeScript to build this portfolio and other web apps. I write typed components and reuse logic so bugs are easier to find.',
    icon: (
      <svg {...iconProps}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  'React': {
    short: 'React',
    usage: 'I build user interfaces with React components. I use hooks for state and split screens into small reusable parts.',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  'Tailwind CSS': {
    short: 'Tailwind',
    usage: 'I style pages with small utility classes. I use it for responsive layouts, light and dark mode, and a clean look.',
    icon: (
      <svg {...iconProps}>
        <path d="M3 8h11a3 3 0 1 0-3-3" />
        <path d="M3 12h15a3 3 0 1 1-3 3" />
        <path d="M3 16h7" />
      </svg>
    ),
  },
  'Python': {
    short: 'Python',
    usage: 'I write scripts to clean data and automate repeated tasks. I also use Python for backend logic and API calls.',
    icon: (
      <svg {...iconProps}>
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    ),
  },
  'Kotlin': {
    short: 'Kotlin',
    usage: 'I build native Android apps in Kotlin. I use ViewModels and coroutines to keep app data and screens in sync.',
    icon: (
      <svg {...iconProps}>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M11 18h2" />
      </svg>
    ),
  },
  'C++': {
    short: 'C++',
    usage: 'I write Arduino C++ code for microcontrollers. I use it to read sensors and control GSM alerts on the flood warning device.',
    icon: (
      <svg {...iconProps}>
        <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 2 0 0 0 2 2h1" />
        <path d="M16 3h1a2 2 0 0 1 2 2v5a2 2 0 0 0 2 2 2 2 0 0 0-2 2v5a2 2 0 0 1-2 2h-1" />
      </svg>
    ),
  },
  'Flutter & Dart': {
    short: 'Flutter',
    usage: 'I build cross-platform mobile apps with Flutter. I use Dart widgets to make one app for Android and other devices.',
    icon: (
      <svg {...iconProps}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    ),
  },
  'Android Studio & XML': {
    short: 'Android',
    usage: 'I design Android screens with XML layouts in Android Studio. I use it to test the app and build the APK file.',
    icon: (
      <svg {...iconProps}>
        <rect x="4" y="3" width="16" height="18" rx="2" />
        <path d="M4 9h16" />
        <path d="M10 9v12" />
      </svg>
    ),
  },
  'Firebase Firestore & Cloud': {
    short: 'Firebase',
    usage: 'I store app data in Firestore and sync it in real time. I use Firebase Authentication to manage user accounts.',
    icon: (
      <svg {...iconProps}>
        <path d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3 1-5 1-8z" />
      </svg>
    ),
  },
  'ESP32 & Arduino (LilyGO TTGO T-SIM)': {
    short: 'ESP32',
    usage: 'I use the ESP32 and LilyGO board for IoT projects. I wire sensors and send flood alerts over GSM cellular networks.',
    icon: (
      <svg {...iconProps}>
        <rect x="7" y="7" width="10" height="10" rx="1" />
        <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
      </svg>
    ),
  },
  'Microsoft Excel (Data Management)': {
    short: 'Excel',
    usage: 'I use Excel to keep document registers, incident logs, and reports. I use formulas and tables to check records and track updates.',
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="18" height="18" rx="1" />
        <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
      </svg>
    ),
  },
  'Microsoft Word & PowerPoint': {
    short: 'Word',
    usage: 'I use Word to write reports, letters, and transmittals. I use PowerPoint to prepare clear reports for meetings.',
    icon: (
      <svg {...iconProps}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M8 13h8M8 17h8" />
      </svg>
    ),
  },
};

const fallbackIcon: SkillIcon = {
  short: 'Skill',
  usage: 'I use this tool for daily work and projects.',
  icon: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
    </svg>
  ),
};

export const SkillsSection: React.FC = () => {
  const [selectedSkillName, setSelectedSkillName] = useState<string>(technicalSkills[0]?.name ?? '');

  const selectedSkill = technicalSkills.find((skill) => skill.name === selectedSkillName) ?? null;

  return (
    <section
      id="skills"
      className="py-10 md:py-14 border-t border-slate-200/80 dark:border-slate-800/80"
      aria-label="Technical Skills"
    >
      <Reveal className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <div className="text-xs uppercase tracking-widest font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              My Toolkit
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Skills
            </h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Click an icon to see my level and details.
          </p>
        </div>

        {/* Compact Icon Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          {technicalSkills.map((skill) => {
            const meta = skillIcons[skill.name] ?? fallbackIcon;
            const isActive = selectedSkillName === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkillName(skill.name)}
                aria-pressed={isActive}
                title={skill.name}
                className={`flex flex-col items-center justify-center gap-1.5 px-2 py-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/60 text-emerald-700 dark:text-emerald-300 -translate-y-0.5 shadow-xs'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-emerald-500/40 hover:-translate-y-0.5'
                }`}
              >
                {meta.icon}
                <span className="text-xs font-semibold leading-none">{meta.short}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Skill Details */}
        {selectedSkill && (
          <div
            key={selectedSkill.name}
            className="animate-fade-up p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 shadow-xs"
            aria-live="polite"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {selectedSkill.name}
              </h3>
              <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/60 px-3 py-1 rounded-full">
                {selectedSkill.level}
              </span>
            </div>

            {selectedSkill.highlightText && (
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedSkill.highlightText}
              </p>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                How I Use It
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {(skillIcons[selectedSkill.name] ?? fallbackIcon).usage}
              </p>
            </div>

            <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap gap-x-2 gap-y-1 pt-1">
              {selectedSkill.tags.map((tag, i) => (
                <span key={tag}>
                  {i > 0 && <span className="mr-2">·</span>}
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  );
};
