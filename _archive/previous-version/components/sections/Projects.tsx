import Link from 'next/link';
import Image from 'next/image';
import { getAllProjects } from '@/data/projects';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function ProjectsSection() {
  const projects = getAllProjects();

  return (
    <section id="projects" className="section-container bg-white dark:bg-slate-900">
      <h2 className="section-title">Featured Projects</h2>
      <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
        Here are some of my recent projects showcasing my skills in full-stack development, 
        API integration, and modern web technologies.
      </p>

      <div className="space-y-16 sm:space-y-20">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className={`flex flex-col ${
              project.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
            } gap-8 lg:gap-12 items-center`}
          >
            {/* Project Image */}
            <div className="w-full lg:w-1/2">
              <Link href={`/projects/${project.slug}`} className="block group">
                <div className="relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 group-hover:shadow-2xl">
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-purple-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </div>
              </Link>
            </div>

            {/* Project Info */}
            <div className="w-full lg:w-1/2 space-y-4">
              <div className="flex items-center gap-2 text-sm text-purple-600 dark:text-purple-400 font-semibold">
                <span>PROJECT {index + 1}</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-sm font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="btn-primary"
                >
                  View Details →
                </Link>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300"
                >
                  <FaGithub className="text-xl" />
                  <span>Code</span>
                </a>
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300"
                >
                  <FaExternalLinkAlt className="text-lg" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        <Link href="/projects" className="btn-secondary">
          View All Projects
        </Link>
      </div>
    </section>
  );
}
