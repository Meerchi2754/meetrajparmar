import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { PixelExternal } from "@/components/ui/PixelIcons";
import PixelMe from "@/components/ui/PixelMe";
import type { Outfit } from "@/components/ui/PixelBody";
import { SnowCap } from "@/components/ui/PixelSnow";
import SectionTitle from "@/components/ui/SectionTitle";
import { WINTER } from "@/lib/siteConfig";

type Project = {
  id: string; // the card can be linked to as #project-<id>
  title: string;
  description: string;
  problem?: string;
  role?: string;
  features?: string[];
  technologies: string[];
  // Short, checkable facts. Swap in real results (users, bookings) when known.
  facts: { value: string; label: string }[];
  outfit: Outfit;
  imageSrc: string;
  imageAlt: string;
  imageHeight: number; // at 1280px wide
  reverse?: boolean;
  githubLink?: string;
  liveLink?: string;
};

// Separate component for technology tags
const TechTags = ({ technologies }: Pick<Project, "technologies">) => (
  <div className="tech-icons">
    {technologies.map((tech, index) => (
      <span key={index} className="tech-icon">{tech}</span>
    ))}
  </div>
);

// Separate component for project links
const ProjectLinks = ({ liveLink, githubLink }: Pick<Project, "liveLink" | "githubLink">) => (
  <div className="project-links">
    {liveLink && (
      <a
        href={liveLink}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-btn"
      >
        <PixelExternal /> Live Demo
      </a>
    )}
    {githubLink && (
      <a
        href={githubLink}
        target="_blank"
        rel="noopener noreferrer"
        className="pixel-btn secondary"
      >
        <FaGithub /> GitHub
      </a>
    )}
  </div>
);

const hostOf = (url: string) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

// Main ProjectCard component. imageSrc is optional; without it a title card is shown.
const ProjectCard = ({
  id,
  title,
  description,
  problem,
  role,
  features,
  technologies,
  facts,
  outfit,
  imageSrc,
  imageAlt,
  imageHeight,
  reverse,
  githubLink,
  liveLink
}: Project) => {
  return (
    <div id={`project-${id}`} className={`project-container ${reverse ? 'reverse' : ''}`}>
      {WINTER && <SnowCap />}
      <div className={`project-image-wrapper scene-${outfit}`}>
        <PixelMe outfit={outfit} />
        <div className="browser-frame">
          <div className="browser-bar" aria-hidden="true">
            <span className="browser-dot" />
            <span className="browser-dot" />
            <span className="browser-dot" />
            {liveLink && <span className="browser-url">{hostOf(liveLink)}</span>}
          </div>
          <div className="browser-view">
            <Image
              src={imageSrc}
              alt={imageAlt}
              className="project-image"
              width={1280}
              height={imageHeight}
              sizes="(max-width: 968px) 100vw, 560px"
            />
          </div>
        </div>
      </div>
      <div className="project-details">
        <h3>{title}</h3>
        <p className="project-description">{description}</p>

        <dl className="project-facts">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        {problem && (
          <div className="project-problem">
            <strong>Problem:</strong> {problem}
          </div>
        )}

        {role && (
          <div className="project-role">
            <strong>My Role:</strong> {role}
          </div>
        )}

        {features && features.length > 0 && (
          <div className="project-features">
            <strong>Key Features:</strong>
            <ul>
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="tech-section">
          <span className="tech-label">Tech Stack:</span>
          <TechTags technologies={technologies} />
        </div>
        <ProjectLinks liveLink={liveLink} githubLink={githubLink} />
      </div>
    </div>
  );
};

export const projectsData: Project[] = [
  {
    id: "healthqueue",
    title: "HealthQueue: Doctor Appointment Booking",
    description: "An online appointment platform for small clinics, so patients book a set time and skip the waiting room queue.",
    problem: "Small clinics needed a simple way to manage appointments and payments, without patients waiting in a queue",
    role: "Full Stack Developer - Built the booking flow, payments, and the clinic and doctor pages",
    features: [
      "Booking up to two weeks ahead, with only the free time slots on offer",
      "Razorpay payments with verification and webhooks, or cash at the clinic",
      "Separate areas for patients, doctors and clinics",
      "Cancellation up to 2 hours before the visit, with refunds tracked by the clinic"
    ],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma ORM", "Razorpay"],
    outfit: "doctor",
    facts: [
      { value: "3", label: "steps to book a visit" },
      { value: "2", label: "ways to pay: online or cash" },
    ],
    imageSrc: "/projects/healthqueue.jpg",
    imageAlt: "HealthQueue home page with the headline Skip the waiting room queue",
    imageHeight: 667,
    reverse: false,
    githubLink: "https://github.com/Meerchi2754/HealthQueue",
    liveLink: "https://healthqueue.meetrajparmar.in/"
  },
  {
    id: "bughive",
    title: "Bughive: Open Source Contribution Portfolio",
    description: "A platform for developers to showcase their open-source contributions with peer review and impact scoring.",
    problem: "Developers needed a credible way to showcase their open-source contributions to potential employers",
    role: "Full Stack Developer - Designed and implemented the entire contribution tracking system",
    features: [
      "Contribution claim system with PR-linked submissions and proof uploads",
      "GitHub integration via Octokit API for PR metadata (additions, deletions, file changes)",
      "Three-role ecosystem (Contributors, Verifiers, Maintainers/Hiring Managers)",
      "GitHub OAuth and 4-step onboarding flow",
      "Structured impact scoring for credibility assessment"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "GitHub API", "Octokit"],
    outfit: "bugcatcher",
    facts: [
      { value: "3", label: "user roles" },
      { value: "4", label: "steps to get onboarded" },
    ],
    imageSrc: "/projects/bughive.jpg",
    imageAlt: "Bughive home page with a verified pull request and its impact score",
    imageHeight: 800,
    reverse: true,
    githubLink: "https://github.com/Meerchi2754/Bughive",
    liveLink: "https://bughive.meetrajparmar.in/"
  },
  {
    id: "urban-rozgar",
    title: "Urban Rozgar: Service Booking Platform",
    description: "A comprehensive service booking platform with multi-role system and commission-based revenue model.",
    problem: "Service providers and consumers needed a unified platform to connect and transact efficiently",
    role: "Full Stack Developer - Built the multi-role system, payment integration, and admin dashboard",
    features: [
      "Multi-role system (Consumer, Provider, Sub-admin, Admin) with RBAC",
      "Commission-based revenue model with Bronze-to-Diamond provider tiers",
      "Loyalty rewards system with points earning/redemption",
      "Razorpay integration with loyalty discount support",
      "Admin dashboard with analytics and dispute resolution",
      "Real-time notifications and provider withdrawal handling"
    ],
    technologies: ["React", "Express", "TypeScript", "Supabase", "Prisma ORM", "Razorpay"],
    outfit: "builder",
    facts: [
      { value: "4", label: "user roles with their own access" },
      { value: "Bronze to Diamond", label: "provider tiers" },
    ],
    imageSrc: "/projects/urban-rozgar-home.jpg",
    imageAlt: "Urban Rozgar home page for booking professional services",
    imageHeight: 690,
    reverse: false,
    githubLink: "https://github.com/Meerchi2754/Urban-Rozgar",
    liveLink: "https://urban-rozgaar.meetrajparmar.in/"
  }
];

const Projects = () => {
  return (
    <div className="projects-section">
      <SectionTitle index="01" label="Work" lead="My" highlight="Projects" />
      <div className="projects-grid">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.id}
            {...project}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
