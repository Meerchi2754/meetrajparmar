import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllProjects } from '@/data/projects';
import ProjectCard from '@/components/projects/ProjectCard';

export const metadata: Metadata = {
  title: 'Projects | Meetraj Parmar',
  description: 'Explore my full-stack projects including ZeeCare, Bughive, Urban Rozgar, and Climax. Showcasing modern web development with Next.js, TypeScript, and more.',
  openGraph: {
    title: 'Projects | Meetraj Parmar',
    description: 'Explore my full-stack projects including ZeeCare, Bughive, Urban Rozgar, and Climax.',
    url: 'https://meetrajparmar.in/projects',
    type: 'website',
  },
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div className="min-h-screen pt-20 bg-white dark:bg-slate-900">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:underline mb-6"
          >
            ← Back to Home
          </Link>
          <h1 className="section-title">All Projects</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A collection of my work showcasing full-stack development, API integrations,
            and modern web technologies.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
            Interested in working together?
          </p>
          <Link href="/#contact" className="btn-primary">
            Get In Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
