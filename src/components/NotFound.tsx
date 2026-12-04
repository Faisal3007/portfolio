import { motion } from 'framer-motion';
import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundProps {
  onGoHome: () => void;
}

export function NotFound({ onGoHome }: NotFoundProps) {
  return (
    <main className="bg-grid-pattern flex min-h-screen items-center justify-center px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="theme-surface w-full max-w-md rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-8 text-center shadow-[var(--shadow-card)]"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Compass className="h-7 w-7" />
        </div>
        <p className="font-mono-tech mt-5 text-xs font-semibold tracking-widest text-[var(--accent)] uppercase">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          The page you are looking for does not exist or may have been moved.
        </p>
        <button
          type="button"
          onClick={onGoHome}
          className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-hover)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </button>
      </motion.div>
    </main>
  );
}
