# PROJECT.md: Meetraj Parmar Portfolio Website (Next.js)

## 📋 Table of Contents

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Architecture & Structure](#3-architecture--structure)
4. [Page & Route Documentation](#4-page--route-documentation)
5. [Component Documentation](#5-component-documentation)
6. [State Management](#6-state-management)
7. [Routing & Navigation](#7-routing--navigation)
8. [Styling System](#8-styling-system)
9. [Third-Party Integrations](#9-third-party-integrations)
10. [Features & Functionality](#10-features--functionality)
11. [Data Structures & Project Slugs](#11-data-structures--project-slugs)
12. [SEO & Metadata (Next.js Metadata API)](#12-seo--metadata-nextjs-metadata-api)
13. [Accessibility](#13-accessibility)
14. [Performance Optimizations](#14-performance-optimizations)
15. [Development Workflow](#15-development-workflow)
16. [Deployment](#16-deployment)
17. [Content Management](#17-content-management)
18. [Environment Configuration](#18-environment-configuration)
19. [Browser Support](#19-browser-support)
20. [Security Considerations](#20-security-considerations)
21. [Known Issues & Limitations](#21-known-issues--limitations)
22. [Future Enhancements](#22-future-enhancements)
23. [Maintenance Guide](#23-maintenance-guide)
24. [Troubleshooting](#24-troubleshooting)
25. [Migration Notes (React → Next.js)](#25-migration-notes-react--nextjs)

---

## 1. Project Overview

**Project Name:** Meetraj Parmar — Personal Portfolio Website
**Domain:** meetrajparmar.in
**Type:** Multi-page Application (MPA) with Server-Side Rendering & Static Generation
**Purpose:** Professional showcase for recruiters, employers, and clients
**Framework:** Next.js 15 (App Router)
**Build Tool:** Next.js built-in (Turbopack in dev)
**Node.js Requirement:** 18.17.0 or later

### Project Goals

- Present professional brand and technical expertise
- Showcase 4+ production projects with **dedicated, shareable, SEO-indexed slug pages**
- Provide easy contact methods for business opportunities
- Demonstrate full-stack development capabilities
- Maximize SEO via Server-Side Rendering, `generateMetadata`, and structured data
- Support dark/light theme preferences with `next-themes`
- Achieve Lighthouse score of 95+ across all pages

### Why Next.js over React (CRA)?

| Concern | React (CRA) | Next.js 15 |
|---|---|---|
| SEO | Poor — HTML is empty until JS runs | Excellent — HTML fully rendered on server |
| Project pages | Hash navigation, not crawlable | `/projects/[slug]` — unique URL per project |
| Image optimization | Manual | `next/image` with WebP + lazy loading |
| Font loading | Google Fonts via CSS `@import` | `next/font` — zero layout shift |
| Bundle splitting | Manual chunking | Automatic per-route code splitting |
| Metadata | Static `<meta>` in `public/index.html` | Dynamic `generateMetadata` per page |
| Deployment | Separate static host needed | Native Vercel integration, zero config |

---

## 2. Technology Stack

### Core Framework

```json
{
  "next": "^15.0.0",
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

### TypeScript (Recommended)

```json
{
  "typescript": "^5.0.0",
  "@types/node": "^20.0.0",
  "@types/react": "^18.0.0",
  "@types/react-dom": "^18.0.0"
}
```

> **Suggestion:** Migrate to TypeScript as you go. Next.js 15 has first-class TypeScript support — rename `.js` files to `.tsx` and add types incrementally.

### Styling

```json
{
  "tailwindcss": "^3.4.0",
  "postcss": "^8.0.0",
  "autoprefixer": "^10.0.0"
}
```

> **Suggestion:** Replace plain CSS files with **Tailwind CSS**. It pairs excellently with Next.js App Router, produces smaller production CSS bundles, and keeps component styles co-located without extra `.css` files.

### Theme Management

```json
{
  "next-themes": "^0.3.0"
}
```

Replaces the custom `ThemeContext.js` — `next-themes` is built for Next.js, handles SSR flash-of-unstyled-content (FOUC) correctly, and avoids hydration mismatches that the custom context causes in SSR.

### Animation

```json
{
  "vara": "^1.4.1",
  "framer-motion": "^11.0.0"
}
```

**Vara.js** — retained for the Hero handwriting animation (loaded with `dynamic()` import, `ssr: false`).
**Framer Motion** — replaces CSS transitions for scroll-reveal, page transitions, and card hover effects. Works well with App Router via `"use client"` boundaries.

### Icons

```json
{
  "react-icons": "^5.0.0",
  "@fortawesome/react-fontawesome": "^0.2.2",
  "@fortawesome/free-brands-svg-icons": "^6.7.2",
  "@fortawesome/free-solid-svg-icons": "^6.7.2"
}
```

### Email Service

```json
{
  "@emailjs/browser": "^4.4.1"
}
```

Retained — EmailJS is browser-only so wrap the Contact component with `"use client"`.

### Optional: 3D

```json
{
  "@splinetool/react-spline": "^4.0.0"
}
```

Load with `dynamic(() => import('@splinetool/react-spline'), { ssr: false })` to avoid SSR errors.

### Testing

```json
{
  "@testing-library/jest-dom": "^6.0.0",
  "@testing-library/react": "^15.0.0",
  "jest": "^29.0.0",
  "jest-environment-jsdom": "^29.0.0"
}
```

### Build / Dev Tools

- **Turbopack** — ultra-fast dev server (built into Next.js 15)
- **ESLint** — `eslint-config-next` (includes Next.js-specific rules)
- **Prettier** — code formatting

---

## 3. Architecture & Structure

### High-Level System Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    Vercel Edge Network                    │
│           (CDN + Serverless Functions runtime)            │
└──────────────────────────────────────────────────────────┘
                             │
         ┌───────────────────┼────────────────────┐
         ▼                   ▼                    ▼
┌─────────────────┐  ┌──────────────┐  ┌──────────────────┐
│  Static Pages   │  │  RSC Pages   │  │  API Route       │
│  (SSG)          │  │  (SSR/ISR)   │  │  /api/contact    │
│  /              │  │  /projects/  │  │  (optional)      │
│  /projects/     │  │  [slug]      │  └──────────────────┘
└─────────────────┘  └──────────────┘
         │
         ▼
┌──────────────────────────────────────────────────────────┐
│                  Client Hydration Layer                   │
│     "use client" components: Navbar, Contact, Theme      │
└──────────────────────────────────────────────────────────┘
         │
         ▼
┌──────────────┐   ┌─────────────┐   ┌──────────────────┐
│  EmailJS API │   │  Vara.js    │   │  next-themes     │
│ (Contact)    │   │ (Animation) │   │ (localStorage)   │
└──────────────┘   └─────────────┘   └──────────────────┘
```

### Rendering Strategy Per Route

| Route | Strategy | Reason |
|---|---|---|
| `/` | SSG (Static) | No dynamic data; built once at build time |
| `/projects` | SSG | Project list is static; rebuild on update |
| `/projects/[slug]` | SSG + `generateStaticParams` | Unique HTML per project; best for SEO |
| `/contact` (or section) | SSG + Client Form | Page shell static, form is client-only |

### Project File Structure

```
meetrajparmar.in/
│
├── app/                              # Next.js App Router root
│   ├── layout.tsx                    # Root layout (html, body, ThemeProvider)
│   ├── page.tsx                      # Home page (Hero + all sections)
│   ├── globals.css                   # Global styles & CSS variables
│   │
│   ├── projects/
│   │   ├── page.tsx                  # /projects — all projects listing
│   │   └── [slug]/
│   │       ├── page.tsx              # /projects/[slug] — project detail page
│   │       └── not-found.tsx         # 404 for unknown slugs
│   │
│   └── api/
│       └── contact/
│           └── route.ts              # Optional: server-side contact handler
│
├── components/                       # Shared React components
│   ├── layout/
│   │   ├── Navbar.tsx                # Navigation (client component)
│   │   └── Footer.tsx                # Footer
│   │
│   ├── sections/                     # Home page sections
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx              # Project grid/list preview
│   │   ├── Skills.tsx
│   │   ├── About.tsx
│   │   └── Contact.tsx               # Client component (EmailJS form)
│   │
│   ├── projects/
│   │   ├── ProjectCard.tsx           # Card used in /projects listing
│   │   ├── ProjectDetail.tsx         # Full detail layout for [slug] page
│   │   ├── TechTags.tsx
│   │   └── ProjectLinks.tsx
│   │
│   └── ui/
│       ├── ThemeToggle.tsx           # Dark/light mode button
│       ├── VaraText.tsx              # Handwriting animation (client)
│       └── SkillBadge.tsx
│
├── data/
│   └── projects.ts                   # Single source of truth for all project data
│
├── lib/
│   └── utils.ts                      # Shared utility functions
│
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── resume.pdf
│   ├── robots.txt
│   ├── sitemap.xml                   # Auto-generated via next-sitemap
│   ├── manifest.json
│   ├── Project Screenshots/
│   │   ├── zeecare.png
│   │   ├── bughive.png
│   │   ├── urban-rozgar.png
│   │   └── climax.png
│   └── Technology Icons/
│       └── [all tech icons]
│
├── next.config.ts                    # Next.js configuration
├── tailwind.config.ts                # Tailwind configuration
├── tsconfig.json                     # TypeScript configuration
├── postcss.config.js
├── .env.local                        # Local environment variables
├── .env.example                      # Env variable template (commit this)
├── .gitignore
├── package.json
└── PROJECT.md                        # This document
```

---

## 4. Page & Route Documentation

### 4.1 Root Layout (`app/layout.tsx`)

**Purpose:** Wraps every page. Sets `<html>`, `<body>`, global providers, fonts.

```tsx
import { Poppins } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import Navbar from '@/components/layout/Navbar';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-poppins',
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.variable}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**Key Points:**
- `suppressHydrationWarning` on `<html>` — required when using `next-themes` to prevent hydration mismatch warning on the `class` attribute.
- `next/font/google` replaces the CSS `@import` — font files are self-hosted at build time, eliminating the external Google Fonts request and layout shift.

---

### 4.2 Home Page (`app/page.tsx`)

**Purpose:** Landing page with all portfolio sections.

```tsx
import Hero from '@/components/sections/Hero';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import About from '@/components/sections/About';
import Contact from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <section id="home"><Hero /></section>
      <section id="projects"><Projects /></section>
      <section id="skills"><Skills /></section>
      <section id="about"><About /></section>
      <section id="contact"><Contact /></section>
    </>
  );
}
```

**Metadata** (static, defined in layout or page):
```tsx
export const metadata = {
  title: 'Meetraj Parmar | Full Stack Developer',
  description: 'Full Stack Developer & AI Enthusiast from Surat, Gujarat. Building modern web applications with Next.js, TypeScript, and Node.js.',
  openGraph: {
    title: 'Meetraj Parmar | Full Stack Developer',
    description: '...',
    url: 'https://meetrajparmar.in',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};
```

---

### 4.3 Projects Listing Page (`app/projects/page.tsx`)

**Purpose:** Overview grid of all projects. Each card links to `/projects/[slug]`.

```tsx
import { getAllProjects } from '@/data/projects';
import ProjectCard from '@/components/projects/ProjectCard';

export const metadata = {
  title: 'Projects | Meetraj Parmar',
  description: 'Explore my full-stack projects including ZeeCare, Bughive, Urban Rozgar, and Climax.',
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  return (
    <section className="projects-section">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
```

---

### 4.4 Project Detail Page (`app/projects/[slug]/page.tsx`)

**Purpose:** Dedicated page for each project. Statically generated at build time.

```tsx
import { getProjectBySlug, getAllProjects } from '@/data/projects';
import ProjectDetail from '@/components/projects/ProjectDetail';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

// Pre-render all project slugs at build time
export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

// Dynamic SEO metadata per project
export async function generateMetadata(
  { params }: { params: { slug: string } }
): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} | Meetraj Parmar`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.imageSrc, width: 1200, height: 630 }],
      url: `https://meetrajparmar.in/projects/${project.slug}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [project.imageSrc],
    },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
```

**SEO Benefit:** Every project gets its own URL, `<title>`, `<meta description>`, and Open Graph tags. Google indexes `/projects/zeecare`, `/projects/bughive` etc. as separate pages with rich metadata.

---

## 5. Component Documentation

### 5.1 Navbar (`components/layout/Navbar.tsx`)

**Directive:** `"use client"` — uses `useState`, `useTheme`, router events.

**Key Changes from React version:**
- Use `next/link` (`<Link>`) instead of `<a href>` for internal links — enables client-side transitions without full page reload.
- Use `usePathname()` from `next/navigation` to detect active page instead of manual `activeLink` state.
- Active link highlighting now works across page navigations automatically.

```tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'Work', href: '/projects' },       // now a real route
  { label: 'Skills', href: '/#skills' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];
```

---

### 5.2 Hero (`components/sections/Hero.tsx`)

**Directive:** Server Component by default. Only the VaraText sub-component is client-side.

```tsx
// VaraText.tsx — loaded dynamically to avoid SSR errors
'use client';
import dynamic from 'next/dynamic';

const VaraText = dynamic(() => import('./VaraText'), { ssr: false });
```

**Key Change:** `VaraText` is a DOM-manipulation library that doesn't work in Node.js. Wrap it in `dynamic(..., { ssr: false })` to prevent SSR errors.

---

### 5.3 Projects Section (`components/sections/Projects.tsx`)

**Purpose:** On the home page (`/`), shows a preview of all projects with "View Details" links to `/projects/[slug]`.

```tsx
import Link from 'next/link';
import { getAllProjects } from '@/data/projects';

export default function ProjectsSection() {
  const projects = getAllProjects();
  return (
    <div>
      {projects.map((project) => (
        <div key={project.slug}>
          {/* ... project card preview ... */}
          <Link href={`/projects/${project.slug}`}>View Details →</Link>
        </div>
      ))}
    </div>
  );
}
```

---

### 5.4 ProjectDetail (`components/projects/ProjectDetail.tsx`)

**Purpose:** Full-page detail layout rendered on `/projects/[slug]`.

**Props:**
```tsx
interface ProjectDetailProps {
  project: Project; // See data structure in Section 11
}
```

**Layout:**
```
<article>
  ├── Back link: ← All Projects (/projects)
  ├── Hero image (next/image, priority={true})
  ├── Project header: title + live/github links
  ├── Description paragraph
  ├── Problem Statement section
  ├── My Role section
  ├── Key Features list
  ├── Tech Stack (TechTags component)
  └── Navigation: Previous / Next project
</article>
```

**Previous/Next navigation:** On each project detail page, show links to the previous and next project. This improves time-on-site and is good for SEO interlinking.

---

### 5.5 Contact (`components/sections/Contact.tsx`)

**Directive:** `"use client"` — uses `useState`, `useRef`, EmailJS browser API.

No changes to EmailJS logic. Add environment variables for credentials (see Section 18).

---

### 5.6 ThemeToggle (`components/ui/ThemeToggle.tsx`)

**Directive:** `"use client"` — uses `useTheme` from `next-themes`.

```tsx
'use client';
import { useTheme } from 'next-themes';

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
      {resolvedTheme === 'dark' ? <MdLightMode /> : <MdDarkMode />}
    </button>
  );
}
```

---

### 5.7 Image Usage (`next/image`)

Replace all `<img>` tags with `next/image`:

```tsx
import Image from 'next/image';

// In ProjectDetail hero:
<Image
  src={project.imageSrc}
  alt={project.imageAlt}
  width={1200}
  height={630}
  priority         // LCP image — loads eagerly
  className="project-hero-img"
/>

// In ProjectCard (listing page):
<Image
  src={project.imageSrc}
  alt={project.imageAlt}
  width={600}
  height={400}
  // No priority — lazy loaded
/>
```

**Benefits:** Automatic WebP conversion, responsive `srcset`, lazy loading, prevents Cumulative Layout Shift (CLS).

---

## 6. State Management

### 6.1 Theme State — `next-themes`

Replaces custom `ThemeContext.js`.

**Setup in layout.tsx:**
```tsx
import { ThemeProvider } from 'next-themes';

<ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
  {children}
</ThemeProvider>
```

**Consuming in components:**
```tsx
'use client';
import { useTheme } from 'next-themes';

const { resolvedTheme, setTheme } = useTheme();
```

**`attribute="class"`** — applies `.dark` / `.light` class to `<html>`, compatible with Tailwind's dark mode strategy (`darkMode: 'class'`).

### 6.2 Component-Level State

Same patterns as React version, all inside `"use client"` components:

**Navbar:** `useState` for mobile menu open/close.
**Contact:** `useState` for form data, status, submitting flag.

### 6.3 URL as State — Project Slug

The selected project is encoded in the URL (`/projects/zeecare`). No `useState` needed for "which project is active" — Next.js routing handles this. The `params.slug` is read server-side in `generateMetadata` and the page component.

---

## 7. Routing & Navigation

### 7.1 App Router File-Based Routes

```
app/
  page.tsx              →  /
  projects/
    page.tsx            →  /projects
    [slug]/
      page.tsx          →  /projects/zeecare
                            /projects/bughive
                            /projects/urban-rozgar
                            /projects/climax
```

### 7.2 Navigation Links

```tsx
// Internal navigation — use next/link (client-side transition)
import Link from 'next/link';

<Link href="/projects">My Work</Link>
<Link href="/projects/zeecare">ZeeCare</Link>
<Link href="/#skills">Skills</Link>   // Hash still works for same-page sections
```

### 7.3 Programmatic Navigation

```tsx
'use client';
import { useRouter } from 'next/navigation';

const router = useRouter();
router.push('/projects');
router.back();
```

### 7.4 Active Link Detection

```tsx
'use client';
import { usePathname } from 'next/navigation';

const pathname = usePathname();
const isActive = pathname === '/projects';          // exact match
const isActive = pathname.startsWith('/projects');  // prefix match
```

### 7.5 Smooth Scrolling for Hash Links

Hash links (`/#skills`) work the same as before. Add this to `globals.css`:

```css
html {
  scroll-behavior: smooth;
}
```

---

## 8. Styling System

### 8.1 Recommended: Tailwind CSS

```tsx
// Example ProjectCard with Tailwind
<div className="rounded-xl overflow-hidden shadow-lg dark:bg-slate-800 bg-white transition-colors duration-300">
  <Image src={...} alt={...} width={600} height={400} />
  <div className="p-6">
    <h2 className="text-2xl font-bold dark:text-white text-gray-900">{title}</h2>
    <p className="mt-2 text-gray-500 dark:text-gray-400">{description}</p>
  </div>
</div>
```

**Tailwind Dark Mode Config:**
```ts
// tailwind.config.ts
export default {
  darkMode: 'class', // matches next-themes attribute="class"
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['var(--font-poppins)', 'sans-serif'],
      },
      colors: {
        'purple-primary': '#667eea',
        'purple-secondary': '#764ba2',
        'vara-purple': '#6a11cb',
      },
    },
  },
};
```

### 8.2 CSS Variables (Alternative / Complement)

Keep the design token approach from the React version but define variables in `globals.css`:

```css
:root {
  --purple-primary: #667eea;
  --purple-secondary: #764ba2;
  --font-poppins: var(--font-poppins); /* injected by next/font */
}

.dark {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --text-primary: #e2e8f0;
}

.light {
  --bg-primary: #ffffff;
  --bg-secondary: #f8f9fa;
  --text-primary: #333333;
}
```

### 8.3 Responsive Design

Same breakpoints as before. With Tailwind, use responsive prefixes:

```tsx
// Mobile-first in Tailwind
<div className="flex-col md:flex-row">       // stacked → side-by-side
<div className="hidden md:flex">             // hamburger menu logic
<h1 className="text-4xl md:text-5xl lg:text-6xl">
```

---

## 9. Third-Party Integrations

### 9.1 EmailJS

Same implementation. Wrap the Contact component in `"use client"`. Move credentials to `.env.local` (see Section 18).

### 9.2 Vara.js

**Problem in Next.js:** Vara manipulates the DOM directly and imports `window`, which doesn't exist during SSR.

**Solution:**
```tsx
// components/ui/VaraText.tsx
'use client';

import { useEffect, useRef } from 'react';
import Vara from 'vara'; // This is fine inside a client component

export default function VaraText() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const vara = new Vara('#vara-container', '...font-url...', [...config]);
    return () => {
      if (containerRef.current) containerRef.current.innerHTML = '';
    };
  }, []);

  return <div id="vara-container" ref={containerRef} />;
}
```

Then in Hero.tsx (server component), import it dynamically:
```tsx
import dynamic from 'next/dynamic';
const VaraText = dynamic(() => import('@/components/ui/VaraText'), { ssr: false });
```

### 9.3 Spline 3D

Same pattern — load with `dynamic(..., { ssr: false })`.

### 9.4 `next-sitemap` (New — Recommended)

Automatically generates `sitemap.xml` and `robots.txt` for all routes including `/projects/[slug]`.

```bash
npm install next-sitemap
```

```js
// next-sitemap.config.js
module.exports = {
  siteUrl: 'https://meetrajparmar.in',
  generateRobotsTxt: true,
};
```

Add to `package.json`:
```json
"postbuild": "next-sitemap"
```

---

## 10. Features & Functionality

### 10.1 Core Features (All Retained)

All features from the React version are retained:
- Dark/Light theme toggle (via `next-themes`)
- Resume download (3 locations)
- Contact form (EmailJS)
- Smooth section navigation
- Responsive design
- Handwriting animation (Vara.js, client-only)
- Skills display
- Social links

### 10.2 New: Project Slug Pages

**This is the primary new feature introduced by the Next.js migration.**

Each project now has:
- A **unique URL**: `/projects/zeecare`, `/projects/bughive`, etc.
- A **unique `<title>` tag** and `<meta description>` — Google indexes each project independently
- A **unique Open Graph image** — shareable on LinkedIn/Twitter with the right preview
- A **full-detail layout** with more content than the home-page card: richer problem statement, feature deep-dives, screenshots gallery, role description
- A **Previous / Next project navigation** at the bottom

### 10.3 New: `/projects` Listing Page

A dedicated `/projects` route shows all projects in a responsive grid. Useful as a shareable portfolio URL sent to recruiters.

### 10.4 Improved SEO Per Page

| Page | Title | Description | OG Image |
|---|---|---|---|
| `/` | Meetraj Parmar \| Full Stack Developer | Personal tagline | og-home.png |
| `/projects` | Projects \| Meetraj Parmar | Overview of all projects | og-projects.png |
| `/projects/zeecare` | ZeeCare \| Meetraj Parmar | ZeeCare-specific description | zeecare.png |
| `/projects/bughive` | Bughive \| Meetraj Parmar | Bughive-specific description | bughive.png |

---

## 11. Data Structures & Project Slugs

### 11.1 Project Type Definition

```ts
// data/projects.ts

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
```

### 11.2 Projects Data

```ts
// data/projects.ts

export const projectsData: Project[] = [
  {
    slug: 'zeecare',              // → /projects/zeecare
    title: 'ZeeCare',
    description: 'Health appointment booking system with Razorpay payment integration.',
    problem: 'Patients struggled to book appointments with no digital solution...',
    role: 'Full-stack developer. Built booking flow, Razorpay integration, and admin dashboard.',
    features: [
      'Appointment booking with real-time availability',
      'Razorpay payment gateway integration',
      'Admin dashboard for hospital staff',
      'Patient profile and appointment history',
    ],
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Prisma ORM', 'Razorpay'],
    imageSrc: '/Project Screenshots/zeecare.png',
    imageAlt: 'ZeeCare hospital management dashboard screenshot',
    githubLink: 'https://github.com/Meerchi2754/...',
    liveLink: 'https://hospital-management-system-zk.netlify.app/',
    reverse: false,
  },
  {
    slug: 'bughive',              // → /projects/bughive
    title: 'Bughive',
    description: 'Open-source contribution portfolio powered by the GitHub API via Octokit.',
    problem: 'Developers had no single place to showcase their open-source contributions...',
    role: 'Built GitHub OAuth flow, Octokit integration, and contribution visualizations.',
    features: [
      'GitHub OAuth authentication',
      'Contribution graph and stats via Octokit',
      'Filter by repository, language, or date',
      'Public shareable profile URL',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Octokit'],
    imageSrc: '/Project Screenshots/bughive.png',
    imageAlt: 'Bughive open source contribution tracker screenshot',
    githubLink: 'https://github.com/Meerchi2754/...',
    liveLink: 'https://bughive.vercel.app',
    reverse: true,
  },
  {
    slug: 'urban-rozgar',         // → /projects/urban-rozgar
    title: 'Urban Rozgar',
    description: 'Service booking platform with multi-role system and RBAC.',
    problem: 'Local service providers lacked a platform to list and manage bookings...',
    role: 'Designed RBAC system, built REST API with Express, and React frontend.',
    features: [
      'Multi-role: customer, provider, admin',
      'Role-based access control (RBAC)',
      'Real-time booking management',
      'Provider profile and rating system',
    ],
    technologies: ['React', 'Express', 'TypeScript', 'Prisma ORM', 'PostgreSQL'],
    imageSrc: '/Project Screenshots/agrocraft.png',
    imageAlt: 'Urban Rozgar service booking platform screenshot',
    githubLink: 'https://github.com/Meerchi2754/...',
    liveLink: 'https://urbanrozgar.vercel.app',
    reverse: false,
  },
  {
    slug: 'climax',               // → /projects/climax
    title: 'Climax',
    description: 'Responsive clothing e-commerce website built with HTML, CSS, and JavaScript.',
    problem: 'Learning project to master responsive UI design and CSS animations...',
    role: 'Designed and built the entire frontend from scratch.',
    features: [
      'Fully responsive layout',
      'CSS animations and transitions',
      'Product grid and detail views',
      'Cart UI (front-end only)',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    imageSrc: '/Project Screenshots/project1.png',
    imageAlt: 'Climax clothing e-commerce website screenshot',
    githubLink: 'https://github.com/Meerchi2754/Climax',
    liveLink: 'https://meerchi2754.github.io/Climax/',
    reverse: true,
  },
];

// Helper functions used by Next.js pages
export const getAllProjects = (): Project[] => projectsData;

export const getProjectBySlug = (slug: string): Project | undefined =>
  projectsData.find((p) => p.slug === slug);

export const getAdjacentProjects = (slug: string) => {
  const index = projectsData.findIndex((p) => p.slug === slug);
  return {
    prev: index > 0 ? projectsData[index - 1] : null,
    next: index < projectsData.length - 1 ? projectsData[index + 1] : null,
  };
};
```

### 11.3 Slug Guidelines

| Rule | Example |
|---|---|
| Lowercase only | `zeecare` not `ZeeCare` |
| Hyphens for spaces | `urban-rozgar` not `urban_rozgar` |
| No special characters | `my-project` not `my-project!` |
| Keep it short and descriptive | `bughive` not `bughive-open-source-contribution-tracker` |
| Must match `generateStaticParams` output | Changing a slug after deployment = 404 for old URL |

---

## 12. SEO & Metadata (Next.js Metadata API)

### 12.1 Static Metadata (Home Page)

```tsx
// app/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Meetraj Parmar | Full Stack Developer',
    template: '%s | Meetraj Parmar',  // Used by child pages
  },
  description: 'Full Stack Developer & AI Enthusiast from Surat, Gujarat. Building modern web apps with Next.js, TypeScript, Node.js.',
  keywords: ['Full Stack Developer', 'Next.js', 'React', 'TypeScript', 'Surat', 'Gujarat', 'India'],
  authors: [{ name: 'Meetraj Parmar', url: 'https://meetrajparmar.in' }],
  creator: 'Meetraj Parmar',
  metadataBase: new URL('https://meetrajparmar.in'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://meetrajparmar.in',
    title: 'Meetraj Parmar | Full Stack Developer',
    description: '...',
    siteName: 'Meetraj Parmar Portfolio',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Meetraj Parmar Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Meetraj Parmar | Full Stack Developer',
    description: '...',
    creator: '@meetrajparmar',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  verification: {
    google: 'YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE',
  },
};
```

### 12.2 Dynamic Metadata (Project Slug Pages)

```tsx
// app/projects/[slug]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.title,  // Template from root → "ZeeCare | Meetraj Parmar"
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      url: `https://meetrajparmar.in/projects/${project.slug}`,
      images: [{ url: project.imageSrc, width: 1200, height: 630 }],
    },
  };
}
```

### 12.3 JSON-LD Structured Data (Recommended)

Add structured data to the project detail page for richer Google results:

```tsx
// In app/projects/[slug]/page.tsx
export default function ProjectPage({ params }) {
  const project = getProjectBySlug(params.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.description,
    author: {
      '@type': 'Person',
      name: 'Meetraj Parmar',
      url: 'https://meetrajparmar.in',
    },
    url: project.liveLink,
    applicationCategory: 'WebApplication',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetail project={project} />
    </>
  );
}
```

---

## 13. Accessibility

All accessibility practices from the React version are retained and enhanced:

- Semantic HTML5 (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- `aria-label` on icon-only buttons
- `aria-current="page"` on active nav links (use `usePathname`)
- Skip-to-main-content link (add at top of layout)
- `next/image` requires `alt` text — enforced at the type level
- Focus management on mobile menu open/close
- Color contrast ratios meeting WCAG 2.1 AA

---

## 14. Performance Optimizations

### 14.1 What Next.js Gives You Automatically

| Optimization | Mechanism |
|---|---|
| Per-route code splitting | App Router — each page is its own JS chunk |
| Image optimization | `next/image` — WebP, responsive srcset, lazy load |
| Font optimization | `next/font` — self-hosted, zero layout shift |
| Prefetching | `<Link>` prefetches page in viewport automatically |
| Static generation | `generateStaticParams` — HTML built at deploy time |
| Streaming | React Server Components stream HTML progressively |

### 14.2 Additional Optimizations

**Minimize `"use client"` scope:** Only Navbar, Contact form, ThemeToggle, and VaraText need to be client components. Everything else (Hero text, ProjectDetail, Skills, About) can be server components — they ship zero JavaScript to the browser.

**Bundle analysis:**
```bash
npm install @next/bundle-analyzer
ANALYZE=true npm run build
```

**Performance targets:**
- First Contentful Paint: < 1.2s
- Largest Contentful Paint: < 2.0s
- Cumulative Layout Shift: < 0.05 (no layout shift — `next/font` + `next/image`)
- Time to Interactive: < 2.5s
- Lighthouse Score: 95+ on all routes

---

## 15. Development Workflow

### 15.1 Setup

```bash
npx create-next-app@latest meetrajparmar --typescript --tailwind --app --src-dir --import-alias "@/*"
cd meetrajparmar
npm install next-themes vara @emailjs/browser react-icons framer-motion
```

### 15.2 Scripts

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "postbuild": "next-sitemap",
    "type-check": "tsc --noEmit"
  }
}
```

### 15.3 Development Server

```bash
npm run dev
# → http://localhost:3000
# → http://localhost:3000/projects
# → http://localhost:3000/projects/zeecare
```

---

## 16. Deployment

### 16.1 Vercel (Recommended)

Next.js is built by Vercel — zero-config deployment.

```bash
npm install -g vercel
vercel
```

**Or connect GitHub repo to Vercel dashboard** — every `git push` to `main` auto-deploys.

**Environment Variables on Vercel:**
Set in Vercel dashboard → Project → Settings → Environment Variables (same keys as `.env.local`).

### 16.2 Build Command

```
next build
```

Vercel detects Next.js and runs this automatically. No `--openssl-legacy-provider` hack needed (that was a CRA workaround).

### 16.3 Custom Domain

1. Add `meetrajparmar.in` in Vercel dashboard → Domains
2. Update DNS at your registrar: add Vercel's nameservers or CNAME record
3. Vercel auto-provisions SSL certificate

---

## 17. Content Management

### 17.1 Adding a New Project

1. Add a new object to `projectsData` in `data/projects.ts` with a unique `slug`
2. Add a screenshot to `public/Project Screenshots/`
3. Run `npm run build` — `generateStaticParams` picks up the new slug automatically
4. The new `/projects/[slug]` page is generated with full SEO metadata

No code changes needed in any page or component — the data file is the single source of truth.

### 17.2 Updating Existing Project

Edit the relevant object in `data/projects.ts`. Redeploy.

### 17.3 Updating Resume

Replace `public/resume.pdf` with the new file. Keep the filename the same.

---

## 18. Environment Configuration

### `.env.local` (never commit to git)

```env
# EmailJS
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key

# Site URL (used for OG metadata)
NEXT_PUBLIC_SITE_URL=https://meetrajparmar.in

# Google Analytics (optional)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

### `.env.example` (commit this as a template)

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_GA_MEASUREMENT_ID=
```

### Usage in Contact Component

```tsx
emailjs.sendForm(
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
  form.current,
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
);
```

> **Note:** Variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. This is correct for EmailJS public keys. Never expose secret keys this way.

---

## 19. Browser Support

Next.js 15 targets modern browsers by default (ES2017+):

| Browser | Support |
|---|---|
| Chrome 80+ | ✅ Full |
| Firefox 75+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 80+ | ✅ Full |
| IE 11 | ❌ Not supported (dropped by React 18) |
| Mobile Chrome/Safari | ✅ Full |

---

## 20. Security Considerations

All security practices from the React version are retained, plus:

- **EmailJS public key** is in `NEXT_PUBLIC_*` env — safe for browser exposure (it's a public key by design)
- **No secrets in client code** — all sensitive values in server-side env vars or Vercel secrets
- **`rel="noopener noreferrer"`** on all `target="_blank"` links
- **CSP headers** — configure in `next.config.ts`:

```ts
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};
```

---

## 21. Known Issues & Limitations

- **Vara.js SSR:** Must use `dynamic(..., { ssr: false })`. See Section 9.2.
- **EmailJS 200/month free limit:** Same constraint as before.
- **`next-themes` flash:** `suppressHydrationWarning` on `<html>` is required. Without it, React will show a console warning during hydration.
- **Hash links from other pages:** Navigating from `/projects/zeecare` to `/#skills` works, but the page will scroll to top first, then scroll to the section. This is expected behavior.

---

## 22. Future Enhancements

### High Priority
- **Blog section** — `/blog` and `/blog/[slug]` using MDX files. Next.js MDX support is first-class with `@next/mdx`.
- **Project screenshots gallery** — Multiple images per project detail page with a lightbox.
- **Google Analytics 4** — Add `@next/third-parties` package for GA4 integration with no performance penalty.

### Medium Priority
- **Internationalization (i18n)** — Next.js App Router has built-in i18n routing if you want to add a Gujarati/Hindi version.
- **Contact API route** — Move EmailJS to a server-side API route (`app/api/contact/route.ts`) to hide credentials entirely from the browser.
- **Testimonials section** — Add client testimonials with a slider.

### Low Priority
- **Spline 3D integration** — Hero background or interactive element.
- **View Transitions API** — Smooth page transitions between project detail pages.

---

## 23. Maintenance Guide

### Adding a Project

1. Edit `data/projects.ts` — add a new object with a unique `slug`
2. Add screenshot to `public/Project Screenshots/`
3. `git push` → Vercel auto-deploys

### Updating Skills

Edit the skills data in `components/sections/Skills.tsx` or extract to a `data/skills.ts` file.

### Updating Resume

Replace `public/resume.pdf`. Keep filename.

### Dependency Updates

```bash
npx npm-check-updates -u
npm install
npm run build   # verify nothing breaks
```

---

## 24. Troubleshooting

### `window is not defined` (SSR Error)

Cause: A library (Vara, Spline) uses `window` during server-side rendering.

**Fix:**
```tsx
const Component = dynamic(() => import('./Component'), { ssr: false });
```

### Hydration Mismatch Warning

Cause: Server-rendered HTML differs from client-rendered HTML (common with `next-themes`).

**Fix:** Ensure `suppressHydrationWarning` is on `<html>` in `app/layout.tsx`.

### `generateStaticParams` Missing a Slug → 404

Cause: A slug was added to `projectsData` but the build hasn't run yet.

**Fix:** Redeploy (trigger a new Vercel build).

### Font Not Loading / Layout Shift

Cause: Using a CSS `@import` instead of `next/font`.

**Fix:** Replace `@import` in `globals.css` with `next/font/google` in `layout.tsx`.

### Environment Variables Not Picked Up

Cause: `.env.local` not created, or variable not prefixed with `NEXT_PUBLIC_`.

**Fix:** Ensure `.env.local` exists at project root and all client-side vars start with `NEXT_PUBLIC_`. Restart dev server after changes.

### Images Slow / No WebP

Cause: Using `<img>` instead of `next/image`.

**Fix:** Replace all `<img>` tags with `<Image>` from `next/image`.

### Contact Form Sending Fails

Same debugging steps as React version — verify EmailJS credentials, check browser console.

---

## 25. Migration Notes (React → Next.js)

This section documents every change from the original React (CRA) codebase.

| React (CRA) | Next.js Equivalent | Notes |
|---|---|---|
| `src/index.js` | `app/layout.tsx` | Root provider setup moved here |
| `src/App.js` | `app/page.tsx` | Home page component |
| `public/index.html` meta tags | `metadata` export in `page.tsx` | Per-page, dynamic, TypeScript-typed |
| `react-router-dom` | App Router file-based routing | No `<BrowserRouter>` needed |
| `<a href="/...">` | `<Link href="/...">` | Client-side navigation |
| `<a href="#section">` | `<a href="#section">` (unchanged) | Hash links work the same |
| `useNavigate()` | `useRouter()` from `next/navigation` | Different import path |
| `import img from './img.png'` | `<Image src="/img.png" ...>` | Use `public/` folder + `next/image` |
| CSS `@import` Google Font | `next/font/google` | Self-hosted, zero layout shift |
| Custom `ThemeContext.js` | `next-themes` | SSR-safe, no hydration mismatch |
| `localStorage` for theme | Handled by `next-themes` internally | No manual localStorage code needed |
| `react-scripts start` | `next dev --turbopack` | Much faster HMR |
| `react-scripts build` | `next build` | No `--openssl-legacy-provider` needed |
| `window`/DOM libraries | `dynamic(..., { ssr: false })` | All DOM-only code behind this guard |
| All components in `src/Component/` | `components/` folder, typed `.tsx` | Flatter, typed structure |

---

## 26. Project Statistics

### Code Metrics (Estimated)

| Metric | React (CRA) | Next.js |
|---|---|---|
| JavaScript/TSX | ~1,500 lines | ~2,000 lines (TypeScript adds types) |
| CSS | ~800 lines | ~200 lines (Tailwind replaces most) |
| Routes | 1 SPA | 6+ static pages |
| Components | 7 main | 14 (more granular, typed) |
| SEO pages indexed | 1 | 6+ (home + projects + each slug) |
| Lighthouse Performance | ~75-85 | ~95+ (target) |

---

## 27. Conclusion

This Next.js migration transforms the portfolio from a single-page React app into a properly structured multi-page application with:

✅ **Individual project pages** at `/projects/[slug]` — shareable, crawlable, SEO-indexed per project
✅ **Server-side rendering** — Google sees full HTML, not a blank `<div id="root">`
✅ **Dynamic SEO metadata** — Each project page has its own `<title>`, description, and Open Graph image
✅ **`next/image`** — Automatic WebP, lazy loading, zero layout shift
✅ **`next/font`** — Self-hosted Poppins, zero layout shift on fonts
✅ **`next-themes`** — SSR-safe dark/light mode, no hydration mismatch
✅ **Vercel deployment** — Zero config, preview deployments, edge network

### Pre-Launch Checklist

**Critical:**
1. Configure EmailJS credentials in `.env.local`
2. Add `resume.pdf` to `public/`
3. Create `og-image.png` (1200×630px) for home page Open Graph
4. Add per-project OG images (can reuse project screenshots)
5. Set `NEXT_PUBLIC_SITE_URL` to `https://meetrajparmar.in`

**Recommended:**
6. Submit `sitemap.xml` to Google Search Console
7. Set up Google Analytics 4 via `@next/third-parties`
8. Run Lighthouse on all routes
9. Test `/projects/[slug]` for all 4 slugs

---

**Document Version:** 1.0
**Framework:** Next.js 15 (App Router)
**Migrated From:** React 18.3.1 (Create React App)
**Last Updated:** June 4, 2026
**Maintained By:** Meetraj Parmar
**Contact:** meetrajparmar556@gmail.com
**GitHub:** https://github.com/Meerchi2754
**Website:** https://meetrajparmar.in

---

**End of PROJECT.md**
