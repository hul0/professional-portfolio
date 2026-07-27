import { blogsConfig, siteConfig } from '@/config';
import BlogsListClient from '@/components/BlogsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Blogs | ${siteConfig.author.name}`,
  description: 'Articles, thoughts, and technical writing.',
};

export default function BlogsPage() {
  return <BlogsListClient blogs={blogsConfig} />;
}