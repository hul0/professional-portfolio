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
  
  const description = blog.description || blog.title;
  const ogImages = blog.coverImage ? [{ url: blog.coverImage, alt: blog.title }] : undefined;

  return {
    title: blog.title,
    description,
    keywords: blog.tags,
    alternates: {
      canonical: `/blogs/${id}`,
    },
    openGraph: {
      title: `${blog.title} | ${siteConfig.author.name}`,
      description,
      url: `${siteConfig.siteUrl}/blogs/${id}`,
      type: 'article',
      publishedTime: blog.date,
      authors: [blog.author || siteConfig.author.name],
      tags: blog.tags,
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${blog.title} | ${siteConfig.author.name}`,
      description,
      images: blog.coverImage ? [blog.coverImage] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { id } = await params;
  const blog = await fetchDevToArticleById(id);
  
  if (!blog) {
    notFound();
  }

  const blogUrl = `${siteConfig.siteUrl}/blogs/${id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: blog.title,
        description: blog.description || blog.title,
        url: blogUrl,
        datePublished: blog.date,
        image: blog.coverImage,
        keywords: blog.tags?.join(', '),
        author: {
          '@id': `${siteConfig.siteUrl}/#person`,
        },
        publisher: {
          '@id': `${siteConfig.siteUrl}/#person`,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': blogUrl,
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
            name: 'Blogs',
            item: `${siteConfig.siteUrl}/blogs`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: blog.title,
            item: blogUrl,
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
      <BlogPostClient blog={blog} />
    </>
  );
}
