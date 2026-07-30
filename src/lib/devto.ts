import { BlogPost } from '@/types/blog';
import { blogsConfig, siteConfig } from '@/config';

export interface DevToArticle {
  id: number;
  title: string;
  description: string;
  readable_publish_date: string;
  slug: string;
  path: string;
  url: string;
  published_at: string;
  reading_time_minutes: number;
  tag_list: string[] | string;
  tags?: string;
  body_markdown?: string;
  cover_image?: string | null;
  social_image?: string | null;
  user?: {
    name: string;
    username: string;
    profile_image?: string;
  };
}

export function mapDevToArticleToBlogPost(article: DevToArticle): BlogPost {
  const tagsList = Array.isArray(article.tag_list)
    ? article.tag_list
    : typeof article.tags === 'string'
    ? article.tags.split(',').map((t) => t.trim()).filter(Boolean)
    : [];

  let formattedDate = article.readable_publish_date;
  if (article.published_at) {
    try {
      formattedDate = new Date(article.published_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      // keep readable_publish_date
    }
  }

  return {
    id: article.slug || String(article.id),
    title: article.title,
    readTime: `${article.reading_time_minutes || 5} min read`,
    externalUrl: article.url,
    description: article.description,
    content: article.body_markdown || article.description,
    date: formattedDate,
    author: article.user?.name || siteConfig.author.name,
    tags: tagsList,
    coverImage: article.cover_image || article.social_image || undefined,
  };
}

export async function fetchDevToArticles(): Promise<BlogPost[]> {
  const apiKey = process.env.DEV_COMMUNITY_API_KEY;
  const username = siteConfig.author.handle || 'hul0';

  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'User-Agent': 'Professional-Portfolio',
  };

  if (apiKey) {
    headers['api-key'] = apiKey;
  }

  try {
    // If API key is available, use /me/published to get all published articles for the user.
    // Otherwise fallback to public endpoint /articles?username=...
    const endpoint = apiKey
      ? 'https://dev.to/api/articles/me/published'
      : `https://dev.to/api/articles?username=${username}`;

    const res = await fetch(endpoint, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.warn(`Dev.to API fetch failed with status ${res.status}. Using fallback config.`);
      return blogsConfig;
    }

    const data: DevToArticle[] = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      return blogsConfig;
    }

    return data.map(mapDevToArticleToBlogPost);
  } catch (error) {
    console.error('Error fetching articles from Dev.to API:', error);
    return blogsConfig;
  }
}

export async function fetchDevToArticleById(idOrSlug: string): Promise<BlogPost | undefined> {
  const apiKey = process.env.DEV_COMMUNITY_API_KEY;
  const headers: Record<string, string> = {
    'Accept': 'application/json',
    'User-Agent': 'Professional-Portfolio',
  };

  if (apiKey) {
    headers['api-key'] = apiKey;
  }

  try {
    const res = await fetch(`https://dev.to/api/articles/${idOrSlug}`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const data: DevToArticle = await res.json();
      return mapDevToArticleToBlogPost(data);
    }
  } catch (error) {
    console.error(`Error fetching article ${idOrSlug} from Dev.to:`, error);
  }

  // Fallback to static blogs config matching by id or slug
  return blogsConfig.find((b) => b.id === idOrSlug);
}
