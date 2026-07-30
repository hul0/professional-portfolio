import { siteConfig } from '@/config';
import { fetchDevToArticles } from '@/lib/devto';
import BlogsListClient from '@/components/BlogsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Blogs | ${siteConfig.author.name}`,
  description: 'Articles, thoughts, and technical writing.',
};

export default async function BlogsPage() {
  const blogs = await fetchDevToArticles();
  return <BlogsListClient blogs={blogs} />;
}