import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { PixelExternal } from "@/components/ui/PixelIcons";
import SectionTitle from "@/components/ui/SectionTitle";

type Project = {
  title: string;
  description: string;
  problem?: string;
  role?: string;
  features?: string[];
  technologies: string[];
  imageSrc?: string;
  imageAlt?: string;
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
        className="project-btn"
      >
        <PixelExternal /> Live Demo
      </a>
    )}
    {githubLink && (
      <a
        href={githubLink}
        target="_blank"
        rel="noopener noreferrer"
        className="project-btn outline"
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
  title,
  description,
  problem,
  role,
  features,
  technologies,
  imageSrc,
  imageAlt,
  reverse,
  githubLink,
  liveLink
}: Project) => {
  return (
    <div className={`project-container ${reverse ? 'reverse' : ''}`}>
      <div className={`project-image-wrapper ${reverse ? 'order-2' : ''}`}>
        <div className="browser-frame">
          <div className="browser-bar" aria-hidden="true">
            <span className="browser-dot" />
            <span className="browser-dot" />
            <span className="browser-dot" />
            {liveLink && <span className="browser-url">{hostOf(liveLink)}</span>}
          </div>
          <div className="browser-view">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={imageAlt ?? ""}
                width={1280}
                height={637}
                sizes="(max-width: 968px) 125vw, 700px"
                className="project-image"
              />
            ) : (
              // No screenshot yet: show the project name instead of someone else's image.
              <div className="project-image-placeholder" aria-hidden="true">
                <span>{title.split(":")[0]}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={`project-details ${reverse ? 'order-1' : ''}`}>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>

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

const Projects = () => {
  const projectsData: Project[] = [
    {
      title: "ZeeCare: Health Appointment Booking",
      description: "A real-time appointment booking system with dynamic time slot availability and status management.",
      problem: "Healthcare providers needed an efficient system to manage appointments and payments online",
      role: "Full Stack Developer - Built the complete application from frontend to backend",
      features: [
        "Integrated Razorpay payment gateway with online and cash modes",
        "Order creation and payment verification with webhook handling",
        "Real-time appointment slot management",
        "User authentication and role-based access"
      ],
      technologies: ["Next.js", "TypeScript", "Supabase", "React", "Prisma ORM", "Razorpay"],
      imageSrc: "/projects/zeecare.jpg",
      imageAlt: "ZeeCare appointment booking app screenshot",
      reverse: false,
      githubLink: "https://github.com/Meerchi2754/ZeeCare",
      liveLink: "https://hospital-management-system-zk.netlify.app/"
    },
    {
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
      reverse: true,
      githubLink: "https://github.com/Meerchi2754/Bughive",
      liveLink: "https://bughive.meetrajparmar.in/"
    },
    {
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
      reverse: false,
      githubLink: "https://github.com/Meerchi2754/UrbanRozgar",
      liveLink: "https://urban-rozgaar.meetrajparmar.in/"
    }
  ];

  return (
    <div className="projects-section">
      <SectionTitle index="01" label="Work" lead="My" highlight="Projects" />
      <div className="projects-grid">
        {projectsData.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
          />
        ))}
      </div>
    </div>
  );
};

export default Projects;
