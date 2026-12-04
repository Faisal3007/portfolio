import { useState } from 'react';
import { Github, Linkedin, Mail, Check } from 'lucide-react';
import { personalData } from '../data/personal';

interface SocialLinksProps {
  size?: 'sm' | 'md';
  showLabels?: boolean;
}

export function SocialLinks({ size = 'md', showLabels = false }: SocialLinksProps) {
  const [githubNotice, setGithubNotice] = useState(false);

  const iconClass = size === 'sm' ? 'h-4 w-4' : 'h-4.5 w-4.5';
  const baseBtnClass =
    'theme-surface inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:-translate-y-0.5 transition-transform duration-200';
  const paddingClass = showLabels ? 'px-4 py-2 text-sm font-medium' : 'h-10 w-10 justify-center';

  const handleMissingGithub = () => {
    setGithubNotice(true);
    window.setTimeout(() => setGithubNotice(false), 3000);
  };

  return (
    <div className="relative flex flex-wrap items-center gap-3">
      {personalData.socials.github.url ? (
        <a
          href={personalData.socials.github.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub profile"
          className={`${baseBtnClass} ${paddingClass}`}
        >
          <Github className={iconClass} />
          {showLabels && <span>GitHub</span>}
        </a>
      ) : (
        <button
          type="button"
          onClick={handleMissingGithub}
          aria-label="GitHub profile link configuration notice"
          title="Set your GitHub URL in src/data/personal.ts"
          className={`${baseBtnClass} ${paddingClass} cursor-pointer`}
        >
          {githubNotice ? (
            <Check className={`${iconClass} text-[var(--accent)]`} />
          ) : (
            <Github className={iconClass} />
          )}
          {showLabels && (
            <span>{githubNotice ? 'Set URL in personal.ts' : 'GitHub'}</span>
          )}
        </button>
      )}

      <a
        href={personalData.socials.linkedin.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className={`${baseBtnClass} ${paddingClass}`}
      >
        <Linkedin className={iconClass} />
        {showLabels && <span>LinkedIn</span>}
      </a>

      <a
        href={personalData.socials.email.url}
        aria-label={`Email ${personalData.contact.email}`}
        className={`${baseBtnClass} ${paddingClass}`}
      >
        <Mail className={iconClass} />
        {showLabels && <span>Email</span>}
      </a>

      {!showLabels && githubNotice && (
        <span
          role="status"
          className="font-mono-tech absolute -bottom-8 left-0 whitespace-nowrap rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1 text-xs text-[var(--text-secondary)] shadow-lg"
        >
          Add GitHub URL in src/data/personal.ts
        </span>
      )}
    </div>
  );
}
