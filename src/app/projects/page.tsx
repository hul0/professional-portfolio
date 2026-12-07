import { projectsConfig, siteConfig } from '@/config';
import ProjectsListClient from '@/components/ProjectsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Cybersecurity tools, penetration testing utilities, and full-stack software projects by Rupam Ghosh.',
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: `Projects | ${siteConfig.author.name}`,
    description: 'Cybersecurity tools, penetration testing utilities, and full-stack software projects by Rupam Ghosh.',
    url: `${siteConfig.siteUrl}/projects`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Projects | ${siteConfig.author.name}`,
    description: 'Cybersecurity tools, penetration testing utilities, and full-stack software projects by Rupam Ghosh.',
  },
};

export default function ProjectsPage() {
  return <ProjectsListClient projects={projectsConfig} />;
}
