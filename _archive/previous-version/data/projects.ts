// data/projects.ts - Single source of truth for all project data

export interface Project {
  slug: string;           // URL identifier — MUST be URL-safe (lowercase, hyphens)
  title: string;
  description: string;    // Short summary (used in cards and meta description)
  problem: string;        // Problem statement (shown on detail page)
  role: string;           // Your specific contributions
  features: string[];     // Key features list
  technologies: string[]; // Tech stack tags
  imageSrc: string;       // Path relative to /public
  imageAlt: string;
  githubLink: string;
  liveLink: string;
  reverse?: boolean;      // Layout direction on home section (optional)
  // Optional extended fields for detail page
  longDescription?: string;
  screenshots?: string[];
  challenges?: string;
  outcome?: string;
}

export const projectsData: Project[] = [
  {
    slug: 'zeecare',
    title: 'ZeeCare',
    description: 'Health appointment booking system with Razorpay payment integration.',
    problem: 'Patients struggled to book appointments with no digital solution, leading to long wait times and inefficient hospital management.',
    role: 'Full-stack developer. Built booking flow, Razorpay integration, and admin dashboard.',
    features: [
      'Appointment booking with real-time availability',
      'Razorpay payment gateway integration',
      'Admin dashboard for hospital staff',
      'Patient profile and appointment history',
      'SMS and email notifications',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Prisma ORM', 'Razorpay'],
    imageSrc: '/Project Screenshots/zeecare.png',
    imageAlt: 'ZeeCare hospital management dashboard screenshot',
    githubLink: 'https://github.com/Meerchi2754/hospital-management',
    liveLink: 'https://hospital-management-system-zk.netlify.app/',
    reverse: false,
  },
  {
    slug: 'bughive',
    title: 'Bughive',
    description: 'Open-source contribution portfolio powered by the GitHub API via Octokit.',
    problem: 'Developers had no single place to showcase their open-source contributions across multiple repositories in an organized manner.',
    role: 'Built GitHub OAuth flow, Octokit integration, and contribution visualizations.',
    features: [
      'GitHub OAuth authentication',
      'Contribution graph and stats via Octokit',
      'Filter by repository, language, or date',
      'Public shareable profile URL',
      'Interactive contribution timeline',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Octokit'],
    imageSrc: '/Project Screenshots/bughive.png',
    imageAlt: 'Bughive open source contribution tracker screenshot',
    githubLink: 'https://github.com/Meerchi2754/bughive',
    liveLink: 'https://bughive.vercel.app',
    reverse: true,
  },
  {
    slug: 'urban-rozgar',
    title: 'Urban Rozgar',
    description: 'Service booking platform with multi-role system and RBAC.',
    problem: 'Local service providers lacked a platform to list and manage bookings, making it difficult for customers to find reliable services.',
    role: 'Designed RBAC system, built REST API with Express, and React frontend.',
    features: [
      'Multi-role: customer, provider, admin',
      'Role-based access control (RBAC)',
      'Real-time booking management',
      'Provider profile and rating system',
      'Payment integration',
    ],
    technologies: ['React', 'Express', 'TypeScript', 'Prisma ORM', 'PostgreSQL'],
    imageSrc: '/Project Screenshots/agrocraft.png',
    imageAlt: 'Urban Rozgar service booking platform screenshot',
    githubLink: 'https://github.com/Meerchi2754/urban-rozgar',
    liveLink: 'https://urbanrozgar.vercel.app',
    reverse: false,
  },
  {
    slug: 'climax',
    title: 'Climax',
    description: 'Responsive clothing e-commerce website built with HTML, CSS, and JavaScript.',
    problem: 'Learning project to master responsive UI design, CSS animations, and frontend development fundamentals.',
    role: 'Designed and built the entire frontend from scratch.',
    features: [
      'Fully responsive layout',
      'CSS animations and transitions',
      'Product grid and detail views',
      'Cart UI (front-end only)',
      'Mobile-first design approach',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    imageSrc: '/Project Screenshots/project1.png',
    imageAlt: 'Climax clothing e-commerce website screenshot',
    githubLink: 'https://github.com/Meerchi2754/Climax',
    liveLink: 'https://meerchi2754.github.io/Climax/',
    reverse: true,
  },
];

// Helper functions
export function getAllProjects(): Project[] {
  return projectsData;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}

export function getProjectIndex(slug: string): number {
  return projectsData.findIndex((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project | null {
  const currentIndex = getProjectIndex(currentSlug);
  if (currentIndex === -1) return null;
  const nextIndex = (currentIndex + 1) % projectsData.length;
  return projectsData[nextIndex];
}

export function getPreviousProject(currentSlug: string): Project | null {
  const currentIndex = getProjectIndex(currentSlug);
  if (currentIndex === -1) return null;
  const prevIndex = currentIndex === 0 ? projectsData.length - 1 : currentIndex - 1;
  return projectsData[prevIndex];
}
