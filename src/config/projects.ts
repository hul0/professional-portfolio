import { Project } from '@/types/project';

export type { Project };

export const projectsConfig: Project[] = [
  {
    id: 'deployx',
    title: 'DeployX',
    description: 'A Vercel-inspired platform for deploying frontend applications directly from GitHub repositories.',
    longDescription: 'DeployX is a full-stack deployment platform that automates the process of cloning Git repositories, building applications, and serving them through unique deployment URLs. Built with a microservice architecture, DeployX leverages Redis queues, Cloudflare R2 storage, and scalable deployment workers to provide a seamless developer experience similar to Vercel.',
    liveLink: 'https://deployx.bharath.codes',
    githubLink: 'https://github.com/Bharath200415/Deploy_X',
    video: 'deployx',
    image: '/images/deployx2.webp',
    tags: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'Redis',
      'Docker',
      'Cloudflare R2',
      'Microservices'
    ]
  },
  {
    id: 'wingman',
    title: 'Wingman',
    description: 'WhatsApp chat analyzer that turns your exported chats into 12 brutally honest analytics charts with an AI analyst.',
    longDescription: 'Parses WhatsApp .txt exports and generates 12 charts covering response times, activity heatmaps, double-text analysis, emoji usage, conversation gaps, and daily streaks.\n\nGroq-powered AI analyst (Llama 3.3 70B) answers natural language questions about your chat patterns with full context awareness.',
    liveLink: 'https://wingmanassists.vercel.app/',
    githubLink: 'https://github.com/bharath200415/wingman',
    video: 'wingman',
    image: '/images/wingman3.webp',
    tweetUrl: '',
    tags: [
      'React.js',
      'Tailwind CSS',
      'FastAPI',
      'Python',
      'Recharts',
      'Gemini AI',
      'AWS EC2',
      'localStorage'
    ]
  },
  {
    id: 'typescrape',
    title: 'TypeScrape',
    description: "Reverse-engineer any website's design system: fonts, colors, spacing, and shadows in seconds.",
    longDescription: "Scrapes fully JS-rendered pages via Anakin AI's Browser API to extract real design tokens no static parser can find.\n\nExtracts fonts using a three-layer pipeline and feeds extracted tokens into Gemini 1.5 Pro.",
    liveLink: 'https://typescrape.vercel.app',
    githubLink: 'https://github.com/Bharath200415/TypeScrape',
    video: '',
    image: '/images/typescrape.webp',
    tweetUrl: '',
    tags: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Anakin AI',
      'Gemini 1.5 Pro',
      'Playwright',
      'Vercel'
    ]
  },
  {
    id: 'landingpage',
    title: 'Motion Landing Page',
    description: 'Clean yet elegant SaaS Agency landing page with microinteractions powered by motion/react.',
    longDescription: 'Clean yet elegant SaaS Agency landing page with microinteractions powered by motion/react.',
    liveLink: 'https://agenforce-marketing-template.vercel.app/',
    githubLink: 'https://github.com/Bharath200415/AgenForce_LandingPage',
    video: '',
    image: '/images/agenforce.webp',
    tweetUrl: '',
    tags: [
      'React.js',
      'JavaScript',
      'Shadcn UI',
      'Tailwind CSS',
      'LocalStorage'
    ]
  },
  {
    id: 'taskflow-cli',
    title: 'Taskflow CLI',
    description: 'A lightweight terminal-based task manager that can be accessed from any directory.',
    longDescription: 'A globally installable command-line todo application built with Node.js for developers who prefer staying inside the terminal.',
    liveLink: '',
    githubLink: 'https://github.com/bharath200415/Taskflow_CLI',
    video: '',
    image: '/images/todo_cli.webp',
    tweetUrl: '',
    tags: [
      'Node.js',
      'JavaScript',
      'Commander.js',
      'Inquirer.js',
      'Chalk',
      'CLI',
      'NPM'
    ]
  },
  {
    id: 'graminSeva',
    title: 'Gramin Seva',
    description: 'A fullstack comprehensive complaint management system designed for rural India.',
    longDescription: 'Streamlines complaint tracking and workflow for rural communities with Express, MongoDB, and React.',
    liveLink: 'https://graminsevavitb.vercel.app',
    githubLink: 'https://github.com/bharath200415/graminseva',
    video: 'lazycommit-video',
    image: '/graminseva.webp',
    tweetUrl: '',
    tags: [
      'JavaScript',
      'Express',
      'Node.js',
      'MongoDB',
      'React.js',
      'TailwindCSS',
      'JWT'
    ]
  },
  {
    id: 'vaultx',
    title: 'Vault-X',
    description: 'A mini cloud storage app for uploading, managing, and sharing files using AWS services.',
    longDescription: 'A mini cloud storage app for uploading, managing, and sharing files using AWS S3 bucket, all handled seamlessly with just an upload.',
    liveLink: 'https://vaultx.bharath.codes',
    githubLink: 'https://github.com/bharath200415/vaultx',
    video: '',
    image: '/vaultx.webp',
    tweetUrl: '',
    tags: [
      'React.js',
      'Tailwind CSS',
      'AWS S3',
      'JavaScript',
      'Express',
      'Node.js',
      'AWS EC2'
    ]
  },
  {
    id: 'typescout',
    title: 'TypeScout',
    description: 'Download fonts from any website in multiple formats instantly.',
    longDescription: 'Link Preview and font extractor tool that allows you to preview and download font assets.',
    liveLink: 'https://typescout.bharath.codes',
    githubLink: 'https://github.com/bharath200415/typescout',
    video: 'linkpreview',
    image: '/typescout.webp',
    tweetUrl: '',
    tags: [
      'Next.js',
      'Tailwind CSS',
      'TypeScript',
      'shadcn/ui',
      'Web Scraping'
    ]
  },
  {
    id: 'zenNotes',
    title: 'ZenNotes',
    description: "A note taking App that stores everything locally on the browser.",
    longDescription: "A note taking App that stores everything locally on the browser and fetches notes from browser's local data when rendered.",
    liveLink: 'https://zennotes.bharath.codes',
    githubLink: 'https://github.com/bharath200415/zennotes',
    video: '',
    image: '/zennotes.webp',
    tweetUrl: '',
    tags: [
      'React.js',
      'JavaScript',
      'Shadcn UI',
      'Tailwind CSS',
      'LocalStorage'
    ]
  },
  {
    id: 'snapQR',
    title: 'SnapQR',
    description: 'SnapQR is a lightweight Chrome extension that instantly converts any link into a downloadable QR code.',
    longDescription: 'SnapQR is a lightweight Chrome extension that converts links into downloadable QR codes with copy to clipboard option using REST API.',
    liveLink: 'https://github.com/bharath200415/snapqr',
    githubLink: 'https://github.com/bharath200415/snapqr',
    video: '',
    image: '/snapqr.webp',
    tweetUrl: '',
    tags: [
      'HTML',
      'Tailwind CSS',
      'JavaScript',
      'Canvas API',
      'REST API'
    ]
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projectsConfig.find((p) => p.id === id);
};

export const getAllProjects = (): Project[] => {
  return projectsConfig;
};
