import { BlogPost } from '@/types/blog';

export type { BlogPost };

export const blogsConfig: BlogPost[] = [
  {
    id: 'ssh-server-guide',
    title: 'How to SSH Into Your Server (The Right Way) A Beginner-Friendly Guide with Pro Tips',
    readTime: '3 min read',
    externalUrl: 'https://medium.com/@code_kartik/how-to-ssh-into-your-server-the-right-way-a-beginner-friendly-guide-with-pro-tips-cbd0e8855c9a'
  }
];

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogsConfig.find((b) => b.id === id);
};

export const getAllBlogs = (): BlogPost[] => {
  return blogsConfig;
};
