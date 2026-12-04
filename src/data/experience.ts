/**
 * Experience Configuration
 * ---------------------------------------------------------------------------
 * Add internships, roles, or freelance engagements here.
 */

export interface ExperienceItem {
  id: string;
  period: string;
  duration: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: 'emirates-solution-intern',
    period: 'Jun 2023 – Jul 2023',
    duration: '1.5 Months · Curriculum Internship',
    role: 'Full-Stack Developer Intern',
    company: 'Emirates Solution',
    location: 'Ratnagiri, Maharashtra',
    summary:
      'Worked as a full-stack developer intern during my Diploma curriculum, gaining end-to-end exposure to building, hosting, and maintaining a responsive web application.',
    highlights: [
      'Built front-end and back-end web features using HTML, CSS, JavaScript, and PHP.',
      'Developed a responsive website as the primary project and hosted it live for one month.',
      'Strengthened practical understanding of deployment, debugging, and ongoing site maintenance.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Web Hosting'],
  },
];
