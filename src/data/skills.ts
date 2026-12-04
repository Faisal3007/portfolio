/**
 * Skills & Technologies Configuration
 * ---------------------------------------------------------------------------
 * Add, remove, or reorganize technologies in any category below.
 * The Skills section automatically renders each category and item.
 */

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'amber' | 'sky' | 'emerald' | 'violet';
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for algorithms, systems, and application logic',
    accent: 'amber',
    items: [
      { name: 'Python', tag: 'Primary AI & Backend' },
      { name: 'C', tag: 'Systems Foundations' },
      { name: 'C++', tag: 'Problem Solving & OOP' },
      { name: 'Java', tag: 'Object-Oriented Design' },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Responsive interfaces and full-stack web applications',
    accent: 'sky',
    items: [
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Responsive Layouts' },
      { name: 'JavaScript', tag: 'Interactive UI' },
      { name: 'React', tag: 'Component Architecture' },
      { name: 'PHP', tag: 'Server-Side Web' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Model training, neural networks, and generative AI workflows',
    accent: 'violet',
    items: [
      { name: 'Machine Learning', tag: 'Classification & Modeling' },
      { name: 'Deep Learning', tag: 'Neural Architectures' },
      { name: 'Generative AI', tag: 'LLM & Agent Workflows' },
      { name: 'Data Analysis', tag: 'EDA & Preprocessing' },
      { name: 'TensorFlow / Keras', tag: 'Model Development' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'APIs, databases, version control, and deployment tooling',
    accent: 'emerald',
    items: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'VS Code', tag: 'Development Environment' },
      { name: 'MySQL', tag: 'Relational Database' },
      { name: 'SQLite', tag: 'Embedded Storage' },
      { name: 'FastAPI', tag: 'Python APIs' },
      { name: 'Docker', tag: 'Containerization' },
    ],
  },
];
