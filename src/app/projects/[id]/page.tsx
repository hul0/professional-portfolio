import { getProjectById, getAllProjects, siteConfig } from '@/config';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ProjectDetailClient from '@/components/ProjectDetailClient';

type Props = {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }
  
  const ogImages = project.image ? [{ url: project.image, alt: project.title }] : undefined;

  return {
    title: project.title,
    description: project.description,
    keywords: project.tags,
    alternates: {
      canonical: `/projects/${id}`,
    },
    openGraph: {
      title: `${project.title} | ${siteConfig.author.name}`,
      description: project.description,
      url: `${siteConfig.siteUrl}/projects/${id}`,
      type: 'website',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} | ${siteConfig.author.name}`,
      description: project.description,
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = getProjectById(id);
  const allProjects = getAllProjects();
  
  if (!project) {
    notFound();
  }

  const projectUrl = `${siteConfig.siteUrl}/projects/${id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: project.title,
        description: project.longDescription || project.description,
        url: project.liveLink || projectUrl,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        keywords: project.tags.join(', '),
        image: project.image ? `${siteConfig.siteUrl}${project.image}` : undefined,
        codeRepository: project.githubLink,
        author: {
          '@id': `${siteConfig.siteUrl}/#person`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteConfig.siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${siteConfig.siteUrl}/projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailClient project={project} allProjects={allProjects} />
    </>
  );
}
