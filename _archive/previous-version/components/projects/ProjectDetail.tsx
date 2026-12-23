import Link from 'next/link';
import Image from 'next/image';
import { Project, getNextProject, getPreviousProject } from '@/data/projects';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const nextProject = getNextProject(project.slug);
  const prevProject = getPreviousProject(project.slug);

  return (
    <article className="min-h-screen pt-20 bg-white dark:bg-slate-900">
      <div className="section-container">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:underline mb-8"
        >
          <FaArrowLeft />
          All Projects
        </Link>

        {/* Hero Image */}
        <div className="relative w-full h-64 sm:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl mb-8">
          <Image
            src={project.imageSrc}
            alt={project.imageAlt}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Project Header */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
              {project.title}
            </h1>
            <div className="flex gap-4">
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:opacity-90 transition-opacity"
              >
                <FaGithub className="text-xl" />
                <span className="hidden sm:inline">Code</span>
              </a>
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <FaExternalLinkAlt />
                <span className="hidden sm:inline">Live Demo</span>
              </a>
            </div>
          </div>

          {/* Description */}
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Stack */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-lg font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Problem Statement */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Problem Statement
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.problem}
            </p>
          </div>

          {/* My Role */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              My Role
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {project.role}
            </p>
          </div>

          {/* Key Features */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Key Features
            </h2>
            <ul className="space-y-3">
              {project.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-lg text-gray-600 dark:text-gray-300"
                >
                  <svg
                    className="w-6 h-6 text-purple-600 dark:text-purple-400 flex-shrink-0 mt-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Optional: Long Description */}
          {project.longDescription && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                About The Project
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.longDescription}
              </p>
            </div>
          )}

          {/* Optional: Challenges */}
          {project.challenges && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Challenges & Solutions
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.challenges}
              </p>
            </div>
          )}

          {/* Optional: Outcome */}
          {project.outcome && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Outcome
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                {project.outcome}
              </p>
            </div>
          )}

          {/* Project Navigation */}
          <div className="border-t border-gray-200 dark:border-slate-800 pt-8 mt-12">
            <div className="flex flex-col sm:flex-row justify-between gap-6">
              {prevProject && (
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="flex-1 group p-6 bg-purple-50 dark:bg-slate-800 rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-2 text-purple-600 dark:text-purple-400">
                    <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-medium">Previous Project</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {prevProject.title}
                  </h3>
                </Link>
              )}
              {nextProject && (
                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="flex-1 group p-6 bg-purple-50 dark:bg-slate-800 rounded-xl hover:shadow-lg transition-all duration-300 text-right"
                >
                  <div className="flex items-center justify-end gap-3 mb-2 text-purple-600 dark:text-purple-400">
                    <span className="text-sm font-medium">Next Project</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                    {nextProject.title}
                  </h3>
                </Link>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Like what you see? Let&apos;s work together!
            </p>
            <Link href="/#contact" className="btn-primary">
              Get In Touch
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
