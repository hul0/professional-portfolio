export interface SnowConfig {
  enabled: boolean;
  snowflakeCount: number;
  darkColor: string;
  lightColor: string;
  speed: [number, number];
  wind: [number, number];
  radius: [number, number];
}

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
  snow: SnowConfig;
}

export const siteConfig: SiteConfig = {
  name: 'Rupam Ghosh Portfolio',
  author: {
    name: 'Rupam Ghosh',
    handle: 'hul0',
    email: 'hulo@crine.in',
    bio: 'Cybersecurity Lead at GDGoC NSEC • Penetration Testing, CTF & Full-Stack Security',
    url: 'https://github.com/hul0',
  },
  siteUrl: 'https://www.hulo.codes',
  title: 'Rupam Ghosh (hul0) — Cybersecurity Practitioner & Full-Stack Developer',
  description:
    'Cybersecurity practitioner, GDGoC NSEC Cybersecurity Lead, and Cybernix Wing Co-ordinator specializing in penetration testing, web application security, CTFs, and secure full-stack engineering.',
  keywords: [
    'Rupam Ghosh',
    'hul0',
    'Cybersecurity',
    'Penetration Testing',
    'Application Security',
    'Web Security',
    'CTF',
    'TryHackMe',
    'GDGoC NSEC Cybersecurity Lead',
    'Cybernix Wing Phoenix',
    'CRINE',
    'Full-Stack Developer',
    'Next.js',
    'TypeScript',
    'Portfolio'
  ],
  ogImage: '/open-graph.png',
  githubRepo: 'https://github.com/hul0/professional-portfolio',
  snow: {
    enabled: true,
    snowflakeCount: 50,
    darkColor: 'rgba(255, 255, 255, 0.75)',
    lightColor: 'rgba(148, 163, 184, 0.65)',
    speed: [0.5, 1.5],
    wind: [-0.3, 0.6],
    radius: [0.8, 2.5],
  },
};
