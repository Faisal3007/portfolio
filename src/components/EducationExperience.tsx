import { motion } from 'framer-motion';
import { Award, BookOpen, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { educationData, type EducationItem } from '../data/education';
import { experienceData } from '../data/experience';
import { SectionHeader } from './SectionHeader';

const eduIcons: Record<EducationItem['type'], typeof GraduationCap> = {
  degree: GraduationCap,
  program: Award,
  diploma: BookOpen,
  school: BookOpen,
};

export function EducationExperience() {
  return (
    <section
      id="education"
      className="theme-surface relative border-y border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title="Education & Experience"
          subtitle="Academic progression from Diploma to B.E. in AI & ML, structured training, and industry internship experience."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education Timeline */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Education &amp; Learning Journey
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Academic milestones &amp; specialized AI training
                </p>
              </div>
            </div>

            <div className="relative space-y-6 pl-7 before:absolute before:top-2 before:bottom-2 before:left-2.5 before:w-px before:bg-gradient-to-b before:from-[var(--accent)] before:via-[var(--border-strong)] before:to-transparent">
              {educationData.map((edu, idx) => {
                const Icon = eduIcons[edu.type];
                return (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="theme-surface relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 shadow-sm transition-colors hover:border-[var(--accent)]/40"
                  >
                    <span className="absolute top-6 -left-[25px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-primary)]">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                        <Icon className="h-3.5 w-3.5" />
                        {edu.period}
                      </span>
                      {edu.score && (
                        <span className="font-mono-tech rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-primary)]">
                          {edu.score}
                        </span>
                      )}
                    </div>

                    <h4 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </h4>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                      {edu.institution}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <MapPin className="h-3 w-3" />
                      {edu.location}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {edu.description}
                    </p>

                    {edu.highlights && edu.highlights.length > 0 && (
                      <ul className="mt-3 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
                        {edu.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs text-[var(--text-muted)]"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Experience Column */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--accent-secondary-soft)] text-[var(--accent-secondary)]">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[var(--text-primary)]">
                  Experience
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Practical industry &amp; internship work
                </p>
              </div>
            </div>

            <div className="space-y-5">
              {experienceData.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="theme-surface rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech rounded-full bg-[var(--accent-secondary-soft)] px-3 py-1 text-xs font-medium text-[var(--accent-secondary)]">
                      {exp.period}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                      {exp.duration}
                    </span>
                  </div>

                  <h4 className="mt-4 text-xl font-bold text-[var(--text-primary)]">
                    {exp.role}
                  </h4>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--accent)]">
                    {exp.company}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
