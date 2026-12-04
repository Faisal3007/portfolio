/**
 * Projects Configuration
 * ---------------------------------------------------------------------------
 * To add a new project, append an object to `projectsData`.
 * Leave `githubUrl` or `liveUrl` undefined until you have a live link.
 */

export type ProjectCategory = 'AI/ML' | 'Web Development' | 'Python' | 'Other';

export type ProjectVisualVariant =
  | 'agent'
  | 'honey'
  | 'qr'
  | 'paws'
  | 'tictactoe'
  | 'default';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  categories: ProjectCategory[];
  visualVariant: ProjectVisualVariant;
  featured?: boolean;
  githubUrl?: string;
  liveUrl?: string;
}

export const projectFilterCategories: Array<'All' | ProjectCategory> = [
  'All',
  'AI/ML',
  'Web Development',
  'Python',
  'Other',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'code-marathon',
    title: 'Code Marathon',
    subtitle: 'An Autonomous AI Coding Agent',
    description:
      'An autonomous AI coding agent designed to plan, write, and iterate on software development tasks with structured agentic execution.',
    highlights: [
      'Explores autonomous task decomposition and iterative code generation workflows.',
      'Built around Python and Generative AI patterns for developer automation.',
    ],
    technologies: ['Python', 'Generative AI', 'Autonomous Agents'],
    categories: ['AI/ML', 'Python'],
    visualVariant: 'agent',
    featured: true,
  },
  {
    id: 'honey-ai',
    title: 'Honey AI',
    subtitle: 'Honey Purity Classification',
    description:
      'A machine learning classification project built to analyze sample attributes and distinguish pure honey from adulterated samples.',
    highlights: [
      'Applies data analysis and supervised classification workflows in Python.',
      'Structured to evaluate sample features and surface clear purity predictions.',
    ],
    technologies: ['Python', 'Machine Learning', 'Data Analysis'],
    categories: ['AI/ML', 'Python'],
    visualVariant: 'honey',
  },
  {
    id: 'medicine-qr',
    title: 'Medicine QR',
    subtitle: 'Fake Medicine Detection',
    description:
      'A verification system that detects counterfeit medicine by scanning QR codes in real time and cross-referencing them against a database of genuine products.',
    highlights: [
      'Implemented real-time QR code detection and decoding using OpenCV.',
      'Built Flask backend logic to validate scanned codes against stored product records.',
      'Designed to deliver clear authenticity verification results to users.',
    ],
    technologies: ['Python', 'OpenCV', 'Flask', 'Database Integration'],
    categories: ['AI/ML', 'Web Development', 'Python'],
    visualVariant: 'qr',
  },
  {
    id: 'paws-and-care',
    title: 'Paws & Care',
    subtitle: 'Pet Care Service Website',
    description:
      'A responsive web application for booking pet care services including grooming, training, and veterinary consultations.',
    highlights: [
      'Built interactive front-end navigation, structured service listings, and a booking/contact form using JavaScript.',
      'Designed a clean, accessible layout with custom CSS animations across desktop and mobile viewports.',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    categories: ['Web Development'],
    visualVariant: 'paws',
  },
  {
    id: 'unbeatable-tic-tac-toe',
    title: 'Unbeatable Tic Tac Toe',
    subtitle: 'Minimax AI Strategy Game',
    description:
      'A GUI-based Tic Tac Toe game powered by the Minimax decision algorithm so the AI evaluates all possible board states and never loses.',
    highlights: [
      'Implemented the Minimax algorithm in Python to compute optimal AI moves.',
      'Built an interactive graphical interface with real-time move feedback using Pygame.',
    ],
    technologies: ['Python', 'Pygame', 'Minimax Algorithm'],
    categories: ['Python', 'Other'],
    visualVariant: 'tictactoe',
  },
];
