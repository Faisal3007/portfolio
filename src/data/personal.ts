/**
 * Personal & Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Update your personal details, bio, social URLs, contact settings, or resume
 * filename here. No component edits are required for routine updates.
 */

export interface SocialLinkConfig {
  label: string;
  url: string; // Leave empty ("") if not yet published; UI handles it gracefully
  handle?: string;
}

export const personalData = {
  name: 'Faisal Phansopkar',
  firstName: 'Faisal',
  lastName: 'Phansopkar',
  initials: 'FP',
  title: 'AI/ML Engineer & Software Developer',
  tagline: 'Building Intelligent Digital Experiences.',
  heroIntro:
    'Computer Science Engineering (AI & ML) student focused on practical machine learning, generative AI workflows, and clean full-stack software.',
  rotatingInterests: [
    'Artificial Intelligence',
    'Machine Learning',
    'Generative AI',
    'Python Development',
    'Full-Stack Development',
  ],
  location: 'New Panvel / Ratnagiri, Maharashtra',
  availability: 'Open to AI/ML & Software Engineering Internships',
  profileImage: '/assets/photo.png',

  /**
   * Resume Configuration
   * Replace `public/assets/resume.pdf` with your latest CV anytime.
   * Both Hero and Contact download/preview buttons read directly from here.
   */
  resume: {
    path: '/assets/resume.pdf',
    downloadFilename: 'Faisal_Phansopkar_Resume.pdf',
  },

  contact: {
    email: 'phansopkarfaisal@gmail.com',
    phone: '+91 7219119364',
    location: 'New Panvel / Ratnagiri, Maharashtra',
    /**
     * Web3Forms key preserved from your existing portfolio setup.
     * Submissions also support an automatic mailto fallback if offline or unconfigured.
     */
    web3formsEndpoint: 'https://api.web3forms.com/submit',
    web3formsAccessKey: '4b88723f-4a30-4703-93cc-5bd621e61380',
  },

  socials: {
    // Add your GitHub profile URL below when ready (e.g. "https://github.com/your-username")
    github: {
      label: 'GitHub',
      url: '',
      handle: 'Configure in src/data/personal.ts',
    } satisfies SocialLinkConfig,
    linkedin: {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/faisalphansopkar',
      handle: 'in/faisalphansopkar',
    } satisfies SocialLinkConfig,
    email: {
      label: 'Email',
      url: 'mailto:phansopkarfaisal@gmail.com',
      handle: 'phansopkarfaisal@gmail.com',
    } satisfies SocialLinkConfig,
  },

  about: {
    heading: 'Engineering with curiosity, clarity, and practical intent.',
    paragraphs: [
      "My path into software started during my Diploma in Computer Engineering at Government Polytechnic Ratnagiri, where I built a strong foundation in programming fundamentals and shipped my first web applications. That foundation led me to pursue a B.E. in Computer Science Engineering (Artificial Intelligence & Machine Learning) at Anjuman-I-Islam's Kalsekar Technical Campus, New Panvel.",
      'Alongside my degree, my learning journey through the Samsung Innovation Campus deepened how I approach artificial intelligence, machine learning pipelines, and structured problem solving. I enjoy bridging the gap between trained models and usable software—turning algorithms into clean interfaces, APIs, and tools that people can actually interact with.',
      'Whether I am designing an autonomous coding agent workflow, training a classification model, or structuring a responsive full-stack web app, I care about readable code, thoughtful user experience, and steady iteration.',
    ],
    quickFacts: [
      {
        label: 'Degree',
        value: 'B.E. CSE (AI & ML)',
      },
      {
        label: 'College',
        value: "Anjuman-I-Islam's Kalsekar Technical Campus, New Panvel",
      },
      {
        label: 'Background',
        value: 'Diploma in Computer Engineering · Samsung Innovation Campus',
      },
      {
        label: 'Languages',
        value: 'English, Hindi, Marathi, Urdu, Konkani',
      },
    ],
  },
} as const;
