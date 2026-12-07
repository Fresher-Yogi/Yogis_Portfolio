// src/data/projects.ts

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  role: string;
  summary: string;
  description: string;
  architectureNote: string;
  techStack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  links: {
    live: string;
    github: string;
  };
  media: {
    // Replace with real captured screenshots inside /public/images/projects/
    coverImage: string;
    coverAlt: string;
    aspectRatio: '16/10' | '4/3';
  };
  featured: boolean;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'team-sync',
    index: '01',
    slug: 'team-sync',
    title: 'Team-Sync',
    subtitle: 'Team Management & Workflow Platform',
    category: 'Web Application · SaaS Interface',
    role: 'Frontend Developer',
    summary:
      'A responsive team management platform built to streamline employee directories, team coordination, task tracking, and project workflow statuses.',
    description:
      'Designed and implemented the frontend system architecture for a scalable team collaboration platform. Built around a 4-layered modular structure separating API services, state management, custom hooks, and reusable UI components.',
    architectureNote:
      '4-Layered Modular Architecture · TanStack Query + Redux Toolkit state separation',
    techStack: [
      'React.js',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Redux Toolkit',
      'TanStack Query',
      'Axios',
    ],
    highlights: [
      'Built 50+ reusable React components and custom hooks for clean modularity and maintainability.',
      'Integrated 22+ REST APIs via Axios covering authentication workflows, employee management, and profile image uploads.',
      'Managed server cache and global client state using TanStack Query and Redux Toolkit.',
      'Designed interactive task views featuring real-time status updates, detailed task breakdowns, and analytics.',
    ],
    metrics: [
      { label: 'Reusable Components', value: '50+' },
      { label: 'REST APIs Integrated', value: '22+' },
      { label: 'Architecture', value: '4-Layered' },
    ],
    links: {
      live: 'https://team-sync-website-five.vercel.app/',
      github: 'https://github.com/Fresher-Yogi/Team-Sync_Website',
    },
    media: {
      coverImage: '/images/projects/team-sync-preview.webp', // TODO: Add actual screenshot of Team-Sync
      coverAlt: 'Team-Sync team management dashboard interface built with React.js',
      aspectRatio: '16/10',
    },
    featured: true,
  },
  {
    id: 'small-ecom',
    index: '02',
    slug: 'small-ecommerce',
    title: 'Small E-commerce',
    subtitle: 'Modular Responsive Storefront',
    category: 'E-commerce · UI Architecture',
    role: 'Frontend Developer',
    summary:
      'A responsive e-commerce web application focused on clean component architecture, modular folder separation, and reusable UI patterns.',
    description:
      'Built with React.js using an AI-assisted iterative workflow and structured into clean layers isolating API calls, business logic, custom hooks, and presentation components for easy scaling.',
    architectureNote:
      'Modular Folder Separation · Reusable UI Patterns & Custom Hooks',
    techStack: ['React.js', 'JavaScript (ES6+)', 'CSS / Responsive UI', 'Custom Hooks'],
    highlights: [
      'Structured the codebase into modular folders separating API calls, business logic, custom hooks, and UI components.',
      'Applied reusable component patterns to maintain visual consistency across product and storefront views.',
      'Used AI-assisted development and iterative code refinement to speed up delivery while keeping code readable.',
    ],
    metrics: [
      { label: 'Code Structure', value: 'Modular' },
      { label: 'UI Approach', value: 'Component-First' },
    ],
    links: {
      live: 'https://smallecom.vercel.app/',
      github: 'https://github.com/Fresher-Yogi/smallEcom',
    },
    media: {
      coverImage: '/images/projects/small-ecom-preview.webp', // TODO: Add actual screenshot of Small E-commerce
      coverAlt: 'Small E-commerce responsive storefront built with React.js',
      aspectRatio: '16/10',
    },
    featured: true,
  },
];

// ==========================================================================
// PERSONAL & PROFILE DATA (Verified from Resume)
// ==========================================================================

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export const PROFILE_DATA = {
  brandName: 'Yogi Bisht',
  fullName: 'Yogesh Singh Bisht',
  title: 'Frontend Developer',
  availability: {
    isAvailable: true,
    label: 'Open to Frontend / React.js Internships',
  },
  location: 'Nainital, Uttarakhand, India',
  email: 'yogeshbishtuk04@gmail.com',
  phone: '+91 9410132098',
  resumePath: '/resume/Yogesh-Singh-Bisht-Resume.pdf', // TODO: Place PDF in public/resume/
  socials: {
    github: 'https://github.com/Fresher-Yogi',
    linkedin: 'https://www.linkedin.com/in/yogesh-singh-bisht-793585345',
  },
  hero: {
    headline: 'Building responsive digital experiences with clean code & motion.',
    subheadline:
      'Frontend Developer specializing in React.js, Learning TypeScript, and modular UI architecture—focused on fast, interactive, user-centered web applications.',
    image: '/images/yogi-hero.webp', // Photo 2 
    imageAlt: 'Portrait of Yogi Bisht, Frontend Developer from Nainital',
  },
  about: {
    heading: 'Crafting interfaces where architecture meets visual detail.',
    paragraphs: [
      "I'm Yogi Bisht, a Frontend Developer completed a Diploma in Information Technology at Government Polytechnic Nainital. I focus on building responsive, maintainable web applications with React.js, JavaScript (ES6+), REST APIs, Redux Toolkit, Tailwindcss, CSS/SCSS and modern Tailwind css.",
      'Through projects like Team-Sync, I have practiced structuring real-world frontends—integrating 20+ REST APIs, managing server and client state with TanStack Query and Redux Toolkit, and designing 50+ reusable components inside a 4-layered modular architecture.',
      'I enjoy translating thoughtful design systems into smooth, accessible interactions and contributing to fast-paced product teams.',
    ],
    image: '/images/yogi-about.webp', // Photo 1 (Puffer jacket)
    imageAlt: 'Yogi Bisht outdoors in Nainital',
  },
  skills: [
    {
      category: 'Languages & Core Web',
      items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frontend & Styling',
      items: ['React.js', 'JSX & React Hooks', 'SCSS / Sass', 'Tailwind CSS', 'Responsive Web Design'],
    },
    {
      category: 'State & Data Layer',
      items: ['Redux Toolkit', 'TanStack Query (React Query)', 'Axios', 'REST APIs', 'JSON'],
    },
    {
      category: 'Routing, Forms & Architecture',
      items: [
        'React Router',
        'React Hook Form',
        'Form Validation',
        '4-Layered Modular Architecture',
        'Custom Hooks & CRUD',
      ],
    },
    {
      category: 'Tools & Workflow',
      items: ['Git', 'GitHub', 'VS Code','AI-Assisted Workflows'],
    },
  ] as SkillGroup[],
  education: [
    {
      degree: 'Diploma in Information Technology',
      institution: 'Government Polytechnic Nainital',
      location: 'Nainital',
      period: '08/2023 – 06/2026',
      score: 'CGPA: 8',
    },
    {
      degree: '12th (Intermediate)',
      institution: 'Government Inter College Mangoli',
      location: 'Nainital',
      period: '04/2022 – 05/2023',
      score: '80.4%',
    },
  ] as EducationItem[],
};

// ==========================================================================
// DEVELOPMENT APPROACH (Verified workflow — no invented claims)
// ==========================================================================

export interface ApproachPrinciple {
  index: string;
  title: string;
  description: string;
  proof: string;
}

export const APPROACH_PRINCIPLES: ApproachPrinciple[] = [
  {
    index: '01',
    title: 'Component-First UI',
    description:
      'Every screen is composed from reusable primitives and custom hooks, so layouts stay visually consistent and new features build on existing pieces instead of one-off markup.',
    proof: 'Team-Sync · 50+ reusable components',
  },
  {
    index: '02',
    title: '4-Layered Architecture',
    description:
      'API services, state management, custom hooks, and presentation stay in separate layers, keeping business logic out of components and making the codebase easier to extend.',
    proof: 'Team-Sync · layered frontend structure',
  },
  {
    index: '03',
    title: 'State & API Discipline',
    description:
      'Server cache lives in TanStack Query, global client state in Redux Toolkit, and REST calls in Axios—so data ownership is explicit and predictable across 22+ endpoints.',
    proof: 'Team-Sync · 22+ REST APIs',
  },
  {
    index: '04',
    title: 'Responsive Performance & Motion',
    description:
      'Mobile-first SCSS with fluid type and CSS custom properties, backed by GSAP and Lenis motion that stays 60fps-friendly and respects reduced-motion preferences.',
    proof: 'Small E-commerce · responsive storefront',
  },
  {
    index: '05',
    title: 'AI-Assisted Iterative Workflow',
    description:
      'Using AI assistance to accelerate delivery, then refining and reviewing the output iteratively for readable, production-ready code.',
    proof: 'Small E-commerce · iterative refinement',
  },
];
