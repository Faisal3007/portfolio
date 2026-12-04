/**
 * Education & Learning Journey Configuration
 * ---------------------------------------------------------------------------
 * Ordered from most recent to earliest. Add or edit milestones here.
 */

export interface EducationItem {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
  score?: string;
  type: 'degree' | 'program' | 'diploma' | 'school';
  description: string;
  highlights?: string[];
}

export const educationData: EducationItem[] = [
  {
    id: 'be-cse-aiml',
    period: '2024 – 2027',
    degree: 'B.E. in Computer Science Engineering (AI & ML)',
    institution: "Anjuman-I-Islam's Kalsekar Technical Campus (Mumbai University)",
    location: 'New Panvel, Navi Mumbai',
    score: 'CGPI: 8.25',
    type: 'degree',
    description:
      'Pursuing a Bachelor of Engineering specializing in Artificial Intelligence and Machine Learning, applying theoretical foundations to real-world AI agents, computer vision, and full-stack software projects.',
    highlights: [
      'Core focus on Machine Learning, Deep Learning, Data Analysis, and Software Engineering.',
      'Building applied projects bridging Python ML pipelines and web interfaces.',
    ],
  },
  {
    id: 'samsung-innovation-campus',
    period: 'Learning Milestone',
    degree: 'Samsung Innovation Campus',
    institution: 'AI, Machine Learning & Coding Track',
    location: 'India',
    type: 'program',
    description:
      'Completed structured technical training through the Samsung Innovation Campus, strengthening practical skills in Python programming, data workflows, and machine learning problem solving.',
    highlights: [
      'Hands-on exposure to applied AI/ML concepts and structured engineering workflows.',
    ],
  },
  {
    id: 'diploma-computer-eng',
    period: 'Completed May 2024',
    degree: 'Diploma in Computer Engineering',
    institution: 'Government Polytechnic Ratnagiri (MSBTE)',
    location: 'Ratnagiri, Maharashtra',
    score: '83.88%',
    type: 'diploma',
    description:
      'Built strong fundamentals in C, C++, Java, database management, and full-stack web development, including an industry curriculum internship.',
    highlights: [
      'Graduated with distinction (83.88%).',
      'Completed a full-stack web development internship as part of the curriculum.',
    ],
  },
  {
    id: 'ssc',
    period: 'Completed May 2021',
    degree: 'SSC (Secondary School Certificate)',
    institution: 'G.G.P.S. High School (Konkan Board)',
    location: 'Ratnagiri, Maharashtra',
    score: '83.80%',
    type: 'school',
    description:
      'Completed secondary schooling with a strong foundation in mathematics and science.',
  },
];
