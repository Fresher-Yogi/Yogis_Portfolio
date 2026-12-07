1. Reference URLs & Master Prompt Design Analysis
Master Prompt ke sabhi references (Work Sruthi, Locomotive, Bessinski, Kiss Branding, Dribbble shots, Honey) ko ek single coherent identity mein merge karne ke liye yeh 6-point blueprint follow karein:
Adopt Karne Wale Visual Patterns:
Locomotive & Kiss Branding: Asymmetrical editorial grids, oversized section numbering (01, 02, 03), thin hairline dividers (1px solid #292929), aur high-contrast dark surfaces (#0A0A0A to #141414).
Work Sruthi & Honey: Bold display typography paired with clean micro-metadata labels (e.g., ROLE, STACK, LIVE PREVIEW) aur short, personality-rich copy.
Bessinski & Dribbble Dark Concepts: Full-screen minimal overlay navigation menu, clean visual hierarchy, aur subtle image-zoom/displacement hover states.
Adapt Karne Wale Animation Concepts:
GSAP + ScrollTrigger (Primary Engine): Masked line/word typography reveals (overflow: hidden + translateY), clip-path image reveals, subtle vertical parallax on portraits, aur pinned/smooth project transitions.
Lenis Smooth Scroll: Desktop par buttery inertia scroll jo gsap.ticker aur ScrollTrigger.update ke saath synchronized ho (Locomotive Scroll saath mein install nahi karna hai).
Framer Motion (Secondary UI Engine): Sirf React UI states ke liye—full-screen navigation drawer open/close, project detail modal/drawer, aur magnetic button micro-feedback. (GSAP aur Framer Motion kabhi same DOM element ko animate na karein.)
Typography Pairing (Max 2–3 Families):
Display / Headings: Clash Display (local font ya Fontshare) ya Space Grotesk (next/font/google) — bold, geometric, editorial impact ke liye.
Body / UI: Inter ya General Sans — high readability aur clean spacing ke liye.
Technical Labels / Counters: JetBrains Mono (optional, sirf 01 / 02 indices aur tech-stack tags ke liye).
Frontend Developer Portfolio ke Liye Best Layouts:
Hero: Split asymmetrical layout — left mein expressive stacked typography + CTA + live status badge; right mein clipped dark-graded portrait.
Selected Projects: Large editorial cards (2-column asymmetric ya staggered full-width showcase) jisme interactive preview, architectural highlights (50+ reusable components, 22+ REST APIs), aur live/GitHub links clear dikhein.
Skills: Progress bars bilkul nahi — categorized editorial grid/index rows with subtle hover highlights.
Performance & Usability ke Liye Kya Avoid Karein:
Heavy 3D / Vadim-style complex WebGL scenes: Jab tak real project screenshots ko enhance na karein, random 3D objects avoid karein. Clean 2D GSAP choreography mobile par 60fps aur Lighthouse 90+ ensure karegi.
Long Preloaders & Scroll-Jacking: Users aur recruiters ko 2–3 second wait na karwayein; entrance fast (< 0.9s) rakhein aur touch devices par native scroll feel barkarar rakhein.
Glassmorphism / Neon Glows: Pure #0A0A0A editorial surfaces par sharp 1px borders aur controlled contrast zyada expensive lagta hai.
Unified Design System Formula:
Ek single accent color (Electric Lime #CEFF1A) sirf active indicators, primary CTAs, aur focus states ke liye use karein—baaki 95% UI monochrome dark tones (#0A0A0A, #141414, #F5F5F5, #A0A0A0) mein rakhein.
2. Personal Photographs Selection (Hero vs About)
Aapki 6 uploaded photos ko lighting, expression, outfit tones, aur dark-aesthetic compatibility ke hisaab se evaluate kiya gaya hai:
Photo	Visual Breakdown	Best Placement	Art Direction & Styling Notes
Photo 2 (Dark charcoal wool bomber jacket, rocky background, relaxed smile)	Strongest overall match. Dark slate jacket aur desaturated grey-rock background #0A0A0A dark palette ke saath naturally blend hote hain. Smile confident aur approachable hai (recruiter trust ke liye ideal).	HERO SECTION (Primary)	Subtle dark vignette + slight contrast/desaturation grade (filter: contrast(1.06) saturate(0.88)). Asymmetrical rounded-top or soft-clipped editorial container (aspect-ratio: 4/5) mein place karein with bottom gradient fade (linear-gradient(to top, #0A0A0A 0%, transparent 35%)).
Photo 4 (Grey/red/navy puffer jacket, misty green forest, intense/focused look)	High cinematic mood. Serious expression aur foggy forest background bilkul "editorial filmmaker" vibe deta hai, jo Hero ki welcoming smile se strong contrast banata hai.	ABOUT SECTION (Primary)	Left ya right sticky editorial column mein place karein. GSAP clip-path reveal + subtle scroll parallax (yPercent: -8 to 8). Background greens ko thoda cool/muted tone dein taaki red jacket accent subtly pop kare.
Photo 6 (Sitting on boulder, cap + hoodie, forest bokeh)	Full-body storytelling shot. Natural, grounded feel.	Optional Supporting / Approach Section (ya skip karein)	Agar About ke alawa kahin use karna ho toh subtle monochrome (grayscale(100%) contrast(1.1)) treatment ke saath chhote editorial frame mein rakhein.
Photo 3 (Navy shirt + white tie, light grey studio backdrop)	Formal portrait, lekin bright studio grey background dark-agency hero ke saath clash karega.	Resume / Contact Micro-Avatar (Optional)	Sirf ek chhote circular/squircle avatar (48px–64px) ke roop mein Contact ya Header drawer mein use kar sakte hain.
Photos 1 & 5 (Grey/green smiley hoodie)	Smiley graphic aur bright mint sleeve minimal luxury dark aesthetic se thoda casual clash karte hain.	Avoid for Main Sections	Portfolio ko cluttered hone se bachane ke liye inhein exclude rakhna best rahega ("Do not overcrowd with personal images").
3. Exact Design System (Next.js App Router + SCSS Modules)
Neeche diya gaya SCSS architecture aap src/styles/ folder mein rakh sakte hain. Yeh 100% SCSS hai (Zero Tailwind).
src/styles/_tokens.scss
Scss
// ==========================================================================
// DESIGN SYSTEM TOKENS — YOGI BISHT PORTFOLIO
// ==========================================================================

:root {
  // Colors — Dark Editorial Palette
  --color-bg-primary: #0a0a0a;
  --color-bg-secondary: #141414;
  --color-bg-surface: #1a1a1a;
  --color-bg-elevated: #222222;

  --color-text-primary: #f5f5f5;
  --color-text-secondary: #a0a0a0;
  --color-text-muted: #6b6b6b;

  --color-border-subtle: #292929;
  --color-border-strong: #3d3d3d;

  // Single Signature Accent — Electric Lime (Use sparingly: CTAs, active dots, highlights)
  --color-accent: #ceff1a;
  --color-accent-hover: #b8e612;
  --color-accent-ink: #0a0a0a;

  // Typography (Linked via next/font CSS variables in layout.tsx)
  --font-display: var(--font-space-grotesk), sans-serif;
  --font-body: var(--font-inter), sans-serif;
  --font-mono: var(--font-jetbrains-mono), monospace;

  // Fluid Type Scale
  --text-hero: clamp(3rem, 7.5vw, 7.5rem);       // ~48px -> 120px
  --text-h1: clamp(2.5rem, 5.5vw, 5.25rem);      // ~40px -> 84px
  --text-h2: clamp(1.875rem, 3.8vw, 3.5rem);     // ~30px -> 56px
  --text-h3: clamp(1.375rem, 2.2vw, 2rem);       // ~22px -> 32px
  --text-body-lg: clamp(1.0625rem, 1.3vw, 1.25rem);
  --text-body: 1rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;

  // Spacing Scale
  --space-2xs: 0.25rem;  // 4px
  --space-xs: 0.5rem;    // 8px
  --space-sm: 1rem;      // 16px
  --space-md: 1.5rem;    // 24px
  --space-lg: 2.5rem;    // 40px
  --space-xl: 4rem;      // 64px
  --space-2xl: 6.5rem;   // 104px
  --space-section: clamp(5rem, 10vw, 9.5rem);

  // Layout
  --container-max: 1380px;
  --container-gutter: clamp(1.25rem, 4vw, 3.5rem);
  --nav-height: 76px;

  // Radii & Borders
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 20px;
  --radius-pill: 9999px;

  // Motion Easings (Matched with GSAP power3/expo)
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1);

  // Z-Index Layers
  --z-base: 1;
  --z-sticky: 20;
  --z-header: 50;
  --z-drawer: 80;
  --z-cursor: 100;
}
src/styles/_mixins.scss
Scss
// Breakpoints (Mobile-first)
$bp-sm: 640px;
$bp-md: 768px;
$bp-lg: 1024px;
$bp-xl: 1280px;

@mixin respond-above($bp) {
  @media (min-width: $bp) {
    @content;
  }
}

@mixin container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--container-gutter);
}

@mixin section-padding {
  padding-block: var(--space-section);
}

@mixin hairline-top {
  border-top: 1px solid var(--color-border-subtle);
}

@mixin focus-ring {
  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 4px;
  }
}

@mixin reduced-motion {
  @media (prefers-reduced-motion: reduce) {
    @content;
  }
}
src/app/layout.tsx Font Setup (Next.js Font Optimization)
Tsx
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';

export const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});
4. Clean TypeScript Data File (src/data/projects.ts)
Is file mein sirf verified facts aapke resume se liye gaye hain (koi fake stats ya invented client work nahi). Missing project screenshots ke liye clearly marked local asset paths diye hain taaki aap actual screenshots /public/images/projects/ mein rakh sakein.
Ts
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
      'Frontend Developer specializing in React.js, TypeScript, and modular UI architecture—focused on fast, interactive, user-centered web applications.',
    image: '/images/yogi-hero.webp', // Photo 2 (Dark bomber jacket against rock cliff)
    imageAlt: 'Portrait of Yogi Bisht, Frontend Developer from Nainital',
  },
  about: {
    heading: 'Crafting interfaces where architecture meets visual detail.',
    paragraphs: [
      "I'm Yogesh (Yogi) Bisht, a Frontend Developer pursuing a Diploma in Information Technology at Government Polytechnic Nainital. I focus on building responsive, maintainable web applications with React.js, JavaScript (ES6+), TypeScript, and modern CSS/SCSS.",
      'Through projects like Team-Sync, I have practiced structuring real-world frontends—integrating 20+ REST APIs, managing server and client state with TanStack Query and Redux Toolkit, and designing 50+ reusable components inside a 4-layered modular architecture.',
      'I enjoy translating thoughtful design systems into smooth, accessible interactions and contributing to fast-paced product teams.',
    ],
    image: '/images/yogi-about.webp', // Photo 4 (Puffer jacket, misty pines editorial portrait)
    imageAlt: 'Yogi Bisht outdoors in Nainital',
  },
  skills: [
    {
      category: 'Languages & Core Web',
      items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      category: 'Frontend & Styling',
      items: ['React.js', 'Next.js', 'JSX & React Hooks', 'SCSS / Sass', 'Tailwind CSS', 'Responsive Web Design'],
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
      items: ['Git', 'GitHub', 'VS Code', 'GSAP & Lenis', 'AI-Assisted Workflows'],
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