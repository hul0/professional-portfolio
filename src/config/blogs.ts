import { BlogPost } from '@/types/blog';

export type { BlogPost };

export const blogsConfig: BlogPost[] = [
  {
    id: 'the-opsec-problem-with-javascript',
    title: 'The OPSEC Problem With JavaScript: Fingerprinting, Exploits & Browser Security',
    readTime: '15 min read',
    date: 'Oct 24, 2024',
    description: 'An in-depth analysis of browser fingerprinting techniques, client-side JavaScript exploit vectors, and operational security strategies to mitigate tracking and security risks.',
    tags: ['JavaScript', 'Cybersecurity', 'OPSEC', 'Browser Security', 'Fingerprinting'],
    coverImage: 'https://media2.dev.to/dynamic/image/width=1000,height=500,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fl1huvdypfexff4pvy8k0.png',
    externalUrl: 'https://dev.to/hul0/the-opsec-problem-with-javascript-fingerprinting-exploits-browser-security-2f6f'
  },
];

export const getBlogById = (id: string): BlogPost | undefined => {
  return blogsConfig.find((b) => b.id === id);
};

export const getAllBlogs = (): BlogPost[] => {
  return blogsConfig;
};
