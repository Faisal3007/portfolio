import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Globe, Wrench } from 'lucide-react';
import { skillCategories, type SkillCategory } from '../data/skills';
import { SectionHeader } from './SectionHeader';

const categoryIcons: Record<string, typeof Code2> = {
  programming: Code2,
  'web-development': Globe,
  'ai-ml': BrainCircuit,
  tools: Wrench,
};

const accentStyles: Record<
  SkillCategory['accent'],
  { badge: string; dot: string; iconBg: string }
> = {
  amber: {
    badge: 'group-hover:border-amber-400/50',
    dot: 'bg-amber-400',
    iconBg: 'bg-amber-500/12 text-amber-400 border-amber-400/20',
  },
  sky: {
    badge: 'group-hover:border-sky-400/50',
    dot: 'bg-sky-400',
    iconBg: 'bg-sky-500/12 text-sky-400 border-sky-400/20',
  },
  violet: {
    badge: 'group-hover:border-violet-400/50',
    dot: 'bg-violet-400',
    iconBg: 'bg-violet-500/12 text-violet-400 border-violet-400/20',
  },
  emerald: {
    badge: 'group-hover:border-emerald-400/50',
    dot: 'bg-emerald-400',
    iconBg: 'bg-emerald-500/12 text-emerald-400 border-emerald-400/20',
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="theme-surface relative border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills & Technologies"
          subtitle="Core programming languages, web technologies, AI/ML frameworks, and development tools I work with."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, categoryIdx) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const style = accentStyles[category.accent];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: categoryIdx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="theme-surface group rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] sm:p-7"
              >
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 text-[11px] text-[var(--text-muted)]">
                    {category.items.length}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {category.items.map((skill, skillIdx) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: categoryIdx * 0.05 + skillIdx * 0.03,
                      }}
                      whileHover={{ y: -2 }}
                      className={`theme-surface flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 px-3.5 py-2.5 transition-colors hover:bg-[var(--bg-card-hover)] ${style.badge}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${style.dot}`}
                        />
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                      </div>
                      {skill.tag && (
                        <span className="font-mono-tech truncate text-[10px] text-[var(--text-muted)]">
                          {skill.tag}
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
