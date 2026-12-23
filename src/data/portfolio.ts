export type ProjectStatus = 'in-progress' | 'planned' | 'completed';

export interface JourneyItem {
  id: string;
  label: string;
  title: string;
  organization: string;
  description: string;
  type: 'education' | 'certification' | 'project';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  type: string;
  date: string;
  credentialUrl?: string;
}

export interface GoalItem {
  id: string;
  title: string;
  category: string;
}

export interface ContactLinks {
  email: string;
  linkedin: string;
  github: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    initials: string;
    location: string;
    headline: string;
    degree: string;
    institution: string;
    shortBio: string;
    aboutParagraphs: string[];
    /** Place a photo inside /public (e.g. "/photo.jpg"). Leave empty to show initials. */
    photo: string;
    photoAlt: string;
  };
  contact: ContactLinks;
  journey: JourneyItem[];
  /** Leave empty to hide the Skills section until you add confirmed skills. */
  skills: SkillGroup[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  /** Future ambitions kept separate from completed achievements. */
  goals: GoalItem[];
}

/**
 * Single source of truth for your entire portfolio.
 * Edit this file to update text, add your photo, links, skills, projects, or achievements.
 * Any empty link or empty section array is automatically hidden from the page and navbar.
 */
export const portfolio: PortfolioData = {
  profile: {
    name: 'Craig Rutendo Chengeta',
    initials: 'CRC',
    location: 'Harare, Zimbabwe',
    headline: 'Information Security Student',
    degree: 'BTech in Information Security and Assurance',
    institution: 'Harare Institute of Technology',
    shortBio:
      'Studying Information Security and Assurance at the Harare Institute of Technology and building practical web projects for campus life and local tech students.',
    aboutParagraphs: [
      'I am Craig Rutendo Chengeta, based in Harare, Zimbabwe, currently pursuing a BTech in Information Security and Assurance at the Harare Institute of Technology.',
      'Alongside my studies, I work on practical, student-focused software concepts — from a mobile-first food pre-ordering web app for campus to a planned daily job-alert agent for Zimbabwean tech students.',
    ],
    photo: '/craig-portrait.jpg',
    photoAlt: 'Portrait of Craig Rutendo Chengeta smiling in a light blue collared shirt',
  },

  // Fill in any real links you want displayed. Empty strings are omitted automatically.
  // Email left blank until space in "craig chengeta@gmail.com" is confirmed.
  contact: {
    email: '',
    linkedin: 'https://www.linkedin.com/in/craig-chengeta-3003a638b',
    github: 'https://github.com/craigchengeta07',
  },

  journey: [
    {
      id: 'hit-btech',
      label: 'July 2026 – July 2030',
      title: 'BTech in Information Security and Assurance',
      organization: 'Harare Institute of Technology',
      description:
        'Undergraduate studies focused on information security and assurance in Harare, Zimbabwe.',
      type: 'education',
    },
    {
      id: 'campus-ordering',
      label: 'In Progress',
      title: 'Campus Ordering',
      organization: 'Personal Project',
      description:
        'Developing a mobile-first, installable React and Vite web app for HIT students and staff to pre-order food and collect with a QR code and PIN.',
      type: 'project',
    },
    {
      id: 'cisco-intro-cyber',
      label: 'December 2026',
      title: 'Introduction to Cybersecurity',
      organization: 'Cisco Networking Academy',
      description: 'Course completion in foundational cybersecurity concepts.',
      type: 'certification',
    },
    {
      id: 'job-alert-agent',
      label: 'Planned',
      title: 'Daily job-alert agent',
      organization: 'Personal Project',
      description:
        'Planning a morning alert workflow that delivers Zimbabwean job opportunities to tech students.',
      type: 'project',
    },
  ],

  // Example format when you are ready to add confirmed skills:
  // skills: [
  //   { category: 'Web Development', items: ['React', 'Vite'] },
  // ],
  skills: [],

  projects: [
    {
      id: 'campus-ordering',
      title: 'Campus Ordering',
      status: 'in-progress',
      summary:
        'A mobile-first installable web app where HIT students and staff pre-order food and collect it with a QR code and PIN. Front-end only, using mock data.',
      highlights: [
        'Mobile-first experience',
        'Installable web app',
        'QR code and PIN collection flow',
      ],
      tags: ['React', 'Vite', 'Mock Data'],
    },
    {
      id: 'daily-job-alert-agent',
      title: 'Daily job-alert agent',
      status: 'planned',
      summary:
        'A planned agent that sends Zimbabwean job opportunities to tech students each morning.',
      highlights: [
        'Daily morning delivery',
        'Tailored to Zimbabwean opportunities',
        'Designed for tech students',
      ],
      tags: ['Automation', 'Concept'],
    },
  ],

  achievements: [
    {
      id: 'cisco-intro-cybersecurity',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      type: 'Course Completion',
      date: 'December 2026',
    },
  ],

  goals: [
    {
      id: 'goal-pentester',
      title: 'Become a penetration tester',
      category: 'Career Goal',
    },
    {
      id: 'goal-farming',
      title: 'Start farming',
      category: 'Personal Goal',
    },
  ],
};
