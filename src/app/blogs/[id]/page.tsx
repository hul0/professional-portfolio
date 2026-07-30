import { siteConfig } from '@/config';
import { fetchDevToArticleById } from '@/lib/devto';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import BlogPostClient from '@/components/BlogPostClient';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const blog = await fetchDevToArticleById(id);
  
  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    };
  }
  
  return {
    title: `${blog.title} | ${siteConfig.author.name}`,
    description: blog.description || blog.title,
    openGraph: {
      title: blog.title,
      description: blog.description || blog.title,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.description || blog.title,
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const blog = await fetchDevToArticleById(id);
  
  if (!blog) {
    notFound();
  }
  
  return <BlogPostClient blog={blog} />;
}
