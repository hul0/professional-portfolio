import { projectsConfig, siteConfig } from '@/config';
import ProjectsListClient from '@/components/ProjectsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.author.name}`,
  description: 'Showcase of my projects, products, and open-source software.',
};

export default function ProjectsPage() {
  return <ProjectsListClient projects={projectsConfig} />;
}
