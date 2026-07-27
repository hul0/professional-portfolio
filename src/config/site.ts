export interface SiteConfig {
  name: string;
  author: {
    name: string;
    handle: string;
    email: string;
    bio: string;
    url: string;
  };
  siteUrl: string;
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  githubRepo: string;
  googleVerification: string;
  analytics?: {
    googleAnalyticsId?: string;
    databuddyClientId?: string;
  };
}

export const siteConfig: SiteConfig = {
  name: 'Rupam Ghosh Portfolio',
  author: {
    name: 'Rupam Ghosh',
    handle: 'hul0',
    email: 'hulo@crine.in',
    bio: 'Full-Stack Developer & AI Engineer',
    url: 'https://github.com/hul0',
  },
  siteUrl: 'https://hulo.crine.in',
  title: 'Rupam Ghosh — Portfolio',
  description: 'Full-stack developer, building scalable applications, software systems, and modern digital experiences.',
  keywords: [
    'Rupam Ghosh',
    'hul0',
    'Full-Stack Developer',
    'Software Engineer',
    'Next.js',
    'React',
    'TypeScript',
    'Portfolio'
  ],
  ogImage: '/open-graph.png',
  githubRepo: 'https://github.com/hul0/professional-portfolio',
  googleVerification: 'tMCNs2fgM6voEHBd3JsySffMFSiUCQDEFEF1iYI3-ZQ',
  analytics: {
    googleAnalyticsId: 'G-4B5V7RW0N3',
    databuddyClientId: '2cYj0B5Uv0T4q70DhnoAc'
  }
};
