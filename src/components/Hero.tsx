import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Download, ExternalLink, Sparkles, Terminal } from 'lucide-react';
import { personalData } from '../data/personal';
import { SocialLinks } from './SocialLinks';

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
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero() {
  const [interestIndex, setInterestIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setInterestIndex(
        (prev) => (prev + 1) % personalData.rotatingInterests.length
      );
    }, 2600);
    return () => window.clearInterval(interval);
  }, []);

  const currentInterest = personalData.rotatingInterests[interestIndex];

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      {/* Subtle Ambient Background Effects */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 opacity-35" />
      <motion.div
        aria-hidden="true"
        animate={{
          y: [0, -18, 0],
          opacity: [0.35, 0.5, 0.35],
        }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 -z-10 h-96 w-96 rounded-full bg-[var(--accent)]/15 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          y: [0, 20, 0],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-1/6 bottom-12 -z-10 h-88 w-88 rounded-full bg-[var(--accent-secondary)]/15 blur-[110px]"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="min-w-0 lg:col-span-7"
        >
          {/* Status Badge */}
          <motion.div variants={itemVariants} className="mb-6 inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {personalData.availability}
            </span>
          </motion.div>

          {/* Name & Title */}
          <motion.p
            variants={itemVariants}
            className="font-mono-tech mb-3 text-sm font-medium tracking-wide text-[var(--accent)]"
          >
            {personalData.tagline}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl"
          >
            {personalData.firstName}{' '}
            <span className="bg-gradient-to-r from-[var(--accent)] via-amber-300 to-[var(--accent-secondary)] bg-clip-text text-transparent">
              {personalData.lastName}
            </span>
          </motion.h1>

          <motion.h2
            variants={itemVariants}
            className="mt-3 text-xl font-semibold text-[var(--text-secondary)] sm:text-2xl"
          >
            {personalData.title}
          </motion.h2>

          {/* Animated Focus / Interests Ticker */}
          <motion.div
            variants={itemVariants}
            className="mt-5 flex flex-wrap items-center gap-2.5 text-sm sm:text-base"
          >
            <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
              <Terminal className="h-4 w-4 text-[var(--accent)]" />
              <span>Focused on</span>
            </span>
            <div className="relative inline-flex h-8 min-w-[230px] items-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentInterest}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono-tech text-xs font-medium text-[var(--accent)] sm:text-sm"
                >
                  {currentInterest}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Short Intro */}
          <motion.p
            variants={itemVariants}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {personalData.heroIntro}
          </motion.p>

          {/* Primary Actions */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              onClick={scrollToProjects}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[var(--accent-foreground)] shadow-lg shadow-[var(--accent)]/20 transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>View My Projects</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.a
              href={personalData.resume.path}
              download={personalData.resume.downloadFilename}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="theme-surface inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </motion.a>

            <a
              href={personalData.resume.path}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Preview Resume PDF in new browser tab"
              className="theme-surface inline-flex items-center gap-1.5 rounded-xl px-3.5 py-3.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            >
              <span>Preview CV</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex items-center gap-4"
          >
            <span className="text-xs font-medium tracking-wider text-[var(--text-muted)] uppercase">
              Connect
            </span>
            <span className="h-px w-8 bg-[var(--border-subtle)]" />
            <SocialLinks />
          </motion.div>
        </motion.div>

        {/* Right Portrait Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-md"
        >
          <div className="relative rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-3 shadow-[var(--shadow-card)]">
            {/* Soft radial backdrop behind transparent/light portrait */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-slate-200 via-slate-100 to-amber-50 dark:from-slate-800/80 dark:via-slate-900 dark:to-slate-950">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--accent)]/20 blur-3xl"
              />
              <img
                src={personalData.profileImage}
                alt={`${personalData.name} — ${personalData.title}`}
                width={440}
                height={520}
                className="relative z-10 mx-auto aspect-[4/4.6] w-full object-cover object-top"
              />

              {/* Subtle bottom gradient overlay */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 z-30 flex items-center justify-between rounded-xl border border-white/15 bg-black/55 px-3.5 py-2.5 text-white backdrop-blur-md">
                <div>
                  <p className="text-xs font-semibold tracking-wide">
                    {personalData.name}
                  </p>
                  <p className="font-mono-tech text-[11px] text-slate-300">
                    B.E. CSE (AI &amp; ML)
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-2.5 py-1 text-[11px] font-medium text-amber-300">
                  <Sparkles className="h-3 w-3" />
                  AI / Full-Stack
                </span>
              </div>
            </div>
          </div>

          {/* Floating Subtle Accent Card */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="glass-panel absolute -top-4 -right-2 hidden rounded-2xl border border-[var(--border-strong)] px-3.5 py-2.5 shadow-xl sm:block"
          >
            <p className="font-mono-tech text-[11px] text-[var(--text-muted)]">
              Core Focus
            </p>
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              Python · ML · React
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
