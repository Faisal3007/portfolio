import { motion } from 'framer-motion';
import { Award, Cpu, GraduationCap, Layers, MapPin } from 'lucide-react';
import { personalData } from '../data/personal';
import { SectionHeader } from './SectionHeader';

const pillars = [
  {
    icon: GraduationCap,
    title: 'Diploma to B.E. Progression',
    description:
      'Started with practical Computer Engineering fundamentals in Ratnagiri before advancing into specialized AI & ML engineering in New Panvel.',
  },
  {
    icon: Award,
    title: 'Samsung Innovation Campus',
    description:
      'Expanded hands-on experience in Python workflows, data analysis, and applied machine learning through structured cohort training.',
  },
  {
    icon: Cpu,
    title: 'AI Meets Software Engineering',
    description:
      'Focused on taking models out of notebooks and wrapping them in clean APIs, computer vision pipelines, and responsive web UIs.',
  },
];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title={personalData.about.heading}
          subtitle="A grounded path from computer engineering fundamentals to building AI-powered software."
        />

        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative & Quick Facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="theme-surface min-w-0 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              {personalData.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
              {personalData.about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 p-4"
                >
                  <p className="font-mono-tech text-[11px] font-medium tracking-wider text-[var(--accent)] uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Engineering Pillars */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="theme-surface group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 transition-colors hover:border-[var(--accent)]/50"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="theme-surface flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-r from-[var(--accent-soft)] to-[var(--accent-secondary-soft)] px-5 py-4"
            >
              <div className="flex items-center gap-3">
                <MapPin className="h-4.5 w-4.5 text-[var(--accent)]" />
                <span className="text-sm font-medium text-[var(--text-primary)]">
                  {personalData.location}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <Layers className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                Full-Stack &amp; AI
              </span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
