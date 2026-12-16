import React from 'react';
import { motion } from 'motion/react';
import { profileData } from '../data/portfolioData';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' as const },
  },
};

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-20 pb-10 sm:pt-24 sm:pb-12 md:pt-28 md:pb-14"
      aria-label="Introduction"
    >
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-8 md:gap-10">

          {/* Mobile View: Circular Avatar on Top */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="md:hidden flex flex-col items-center relative"
          >
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse" aria-hidden="true" />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-emerald-500/50 shadow-lg shadow-emerald-500/15 bg-slate-100 dark:bg-slate-900"
            >
              <img
                src={profileData.avatarImage}
                alt={profileData.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </motion.div>

          {/* Left Column: Clean & Direct Introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1 space-y-4 text-center md:text-left"
          >

            {/* Greeting & Name */}
            <motion.div variants={itemVariants} className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50/90 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800/60 text-[11px] font-mono font-semibold text-emerald-700 dark:text-emerald-300 backdrop-blur-xs mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Open to IT &amp; Software Roles</span>
              </div>

              <div className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Hello, I'm
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Nexon Jr. Sabañao
              </h1>
              <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-300">
                Document Controller · Web &amp; Android Developer
              </p>
            </motion.div>

            {/* Short About Me */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg mx-auto md:mx-0"
            >
              I am a Document Controller at Asia Structural Developer Corporation. I build web and Android apps with React, TypeScript, Kotlin, and Python.
            </motion.p>

            {/* Clean Tag Badges with Visual Icons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-xs"
            >

              {/* Web & React */}
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-slate-900/80 backdrop-blur-xs text-slate-800 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-2xs transition-colors"
              >
                <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
                <span>React &amp; TypeScript</span>
              </motion.div>

              {/* Flutter & Android Mobile */}
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-slate-900/80 backdrop-blur-xs text-slate-800 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-2xs transition-colors"
              >
                <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
                  <path d="M12 18h.01" />
                </svg>
                <span>Flutter &amp; Android</span>
              </motion.div>

              {/* Python */}
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-slate-900/80 backdrop-blur-xs text-slate-800 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-2xs transition-colors"
              >
                <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span>Python</span>
              </motion.div>

              {/* Excel & Data Management */}
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-slate-900/80 backdrop-blur-xs text-slate-800 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-2xs transition-colors"
              >
                <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 3h18v18H3z" />
                  <path d="M3 9h18" />
                  <path d="M3 15h18" />
                  <path d="M9 3v18" />
                  <path d="M15 3v18" />
                </svg>
                <span>Excel &amp; Data</span>
              </motion.div>

              {/* Location */}
              <motion.div
                whileHover={{ y: -2, scale: 1.03 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/85 dark:bg-slate-900/80 backdrop-blur-xs text-slate-800 dark:text-slate-200 font-medium border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 shadow-2xs transition-colors"
              >
                <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Cavite, Philippines</span>
              </motion.div>

            </motion.div>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:text-slate-950 transition-colors shadow-sm shadow-emerald-600/20"
              >
                Contact Me
              </motion.a>

              <motion.a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ x: 2 }}
                className="px-4 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 underline underline-offset-4 transition-colors"
              >
                GitHub Profile
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Desktop View: Clean Photo on the Right with Floating Aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="hidden md:block shrink-0 relative"
          >
            <div
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-emerald-500/25 via-teal-400/15 to-emerald-300/20 blur-2xl opacity-80"
              aria-hidden="true"
            />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.02 }}
              className="relative w-56 lg:w-64 rounded-2xl overflow-hidden border-2 border-emerald-500/30 dark:border-emerald-400/25 shadow-xl shadow-emerald-950/15 bg-slate-100 dark:bg-slate-900"
            >
              <img
                src={profileData.avatarImage}
                alt={profileData.name}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/5] object-cover object-center"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
