import { ArrowUp } from 'lucide-react';
import { personalData } from '../data/personal';
import { navItems } from './Navbar';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="theme-surface border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="font-display text-base font-bold text-[var(--text-primary)]">
            {personalData.name}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {personalData.tagline}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-5">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <SocialLinks size="sm" />
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="theme-surface flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-[var(--border-subtle)] px-4 pt-6 text-center text-xs text-[var(--text-muted)] sm:px-6 lg:px-8">
        &copy; {year} {personalData.name}. All rights reserved.
      </div>
    </footer>
  );
}
