import { getBlogById, siteConfig } from '@/config';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import BlogPostClient from '@/components/BlogPostClient';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const blog = getBlogById(id);
  
  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    };
  }
  
  return {
    title: `${blog.title} | ${siteConfig.author.name}`,
    description: blog.title,
    openGraph: {
      title: blog.title,
      description: blog.title,
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.title,
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const blog = getBlogById(id);
  
  if (!blog) {
    notFound();
  }
  
  return <BlogPostClient blog={blog} />;
}
