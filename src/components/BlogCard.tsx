import { FC, useState } from 'react';
import Image from 'next/image';
import { BlogPost } from '@/types/blog';

interface BlogCardProps {
  blog: BlogPost;
}

export const BlogCard: FC<BlogCardProps> = ({ blog }) => {
  const targetUrl = blog.externalUrl || `/blogs/${blog.id}`;
  const isExternal = Boolean(blog.externalUrl);
  const [imageError, setImageError] = useState(false);

  return (
    <a 
      href={targetUrl} 
      target={isExternal ? "_blank" : undefined} 
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="block w-full touch-manipulation active:opacity-75"
      style={{ 
        WebkitTapHighlightColor: 'transparent',
        WebkitTouchCallout: 'none',
        WebkitUserSelect: 'none',
        userSelect: 'none'
      }}
    >
      <article className="group/item cursor-pointer touch-manipulation py-5 sm:py-6 border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200 hover:bg-neutral-500/[0.03] dark:hover:bg-neutral-400/[0.03] px-2 sm:px-3 rounded-lg -mx-2 sm:-mx-3">
        <div className="flex flex-col-reverse sm:flex-row gap-4 sm:gap-6 sm:items-start justify-between">
          {/* Main Info */}
          <div className="flex-1 flex flex-col gap-2 min-w-0">
            {/* Metadata Header: Date & Read Time */}
            <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-2">
                {blog.date && (
                  <>
                    <span>{blog.date}</span>
                    <span className="opacity-40">•</span>
                  </>
                )}
                <span className="uppercase tracking-wide text-[11px]">{blog.readTime}</span>
              </div>
              {isExternal && (
                <span className="inline-flex items-center gap-1 text-[11px] opacity-70 group-hover/item:opacity-100 transition-opacity">
                  External
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </span>
              )}
            </div>

            {/* Title */}
            <h2 className="text-base sm:text-lg font-medium text-neutral-900 group-hover/item:text-black dark:text-neutral-100 dark:group-hover/item:text-white transition-colors duration-200 leading-snug">
              {blog.title}
            </h2>

            {/* Description Preview */}
            {blog.description && (
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
                {blog.description}
              </p>
            )}

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-1">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-[11px] rounded bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 border border-neutral-200/60 dark:border-neutral-700/50"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Next.js Optimized Lazy-loaded Cover Image */}
          {blog.coverImage && !imageError && (
            <div className="relative w-full sm:w-44 aspect-video shrink-0 rounded-lg overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 group-hover/item:border-neutral-300 dark:group-hover/item:border-neutral-700 transition-colors">
              <Image
                src={blog.coverImage}
                alt={blog.title}
                fill
                sizes="(max-width: 640px) 100vw, 176px"
                className="object-cover transition-transform duration-300 group-hover/item:scale-105"
                loading="lazy"
                onError={() => setImageError(true)}
              />
            </div>
          )}
        </div>
      </article>
    </a>
  );
};

