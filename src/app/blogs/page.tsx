import { siteConfig } from '@/config';
import { fetchDevToArticles } from '@/lib/devto';
import BlogsListClient from '@/components/BlogsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blogs',
  description: 'Technical articles, cybersecurity write-ups, CTF notes, and software engineering posts by Rupam Ghosh.',
  alternates: {
    canonical: '/blogs',
  },
  openGraph: {
    title: `Blogs | ${siteConfig.author.name}`,
    description: 'Technical articles, cybersecurity write-ups, CTF notes, and software engineering posts by Rupam Ghosh.',
    url: `${siteConfig.siteUrl}/blogs`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Blogs | ${siteConfig.author.name}`,
    description: 'Technical articles, cybersecurity write-ups, CTF notes, and software engineering posts by Rupam Ghosh.',
  },
};

export default async function BlogsPage() {
  const blogs = await fetchDevToArticles();
  return <BlogsListClient blogs={blogs} />;
}