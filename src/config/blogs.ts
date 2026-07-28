import { BlogPost } from '@/types/blog';

export type { BlogPost };

export const blogsConfig: BlogPost[] = [
  {
    id: 'the-opsec-problem-with-javascript',
    title: 'The OPSEC Problem With JavaScript: Fingerprinting, Exploits & Browser Security',
    readTime: '15 min read',
    externalUrl: 'https://dev.to/hul0/the-opsec-problem-with-javascript-fingerprinting-exploits-browser-security-2f6f'
  }
];

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogsConfig.find((b) => b.id === id);
};

export const getAllBlogs = (): BlogPost[] => {
  return blogsConfig;
};
