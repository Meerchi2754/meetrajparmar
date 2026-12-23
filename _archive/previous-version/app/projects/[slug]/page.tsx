import { getProjectBySlug, getAllProjects } from '@/data/projects';
import ProjectDetail from '@/components/projects/ProjectDetail';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

// Generate static paths for all projects at build time
export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Generate dynamic metadata for each project
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found | Meetraj Parmar',
    };
  }

  return {
    title: `${project.title} | Meetraj Parmar`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Meetraj Parmar`,
      description: project.description,
      images: [{ url: project.imageSrc, width: 1200, height: 630 }],
      url: `https://meetrajparmar.in/projects/${project.slug}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: project.title,
      description: project.description,
      images: [project.imageSrc],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
