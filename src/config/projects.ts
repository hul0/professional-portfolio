import { Project } from '@/types/project';

export type { Project };

export const projectsConfig: Project[] = [
  {
    id: 'studiva',
    title: 'Studiva',
    description:
      'A student-focused learning platform built to make academic resources, practice materials, and study tools easier to access.',
    longDescription:
      'Studiva is an educational platform built with a focus on university students and practical academic needs. It brings together study notes, previous-year questions, mock tests, flashcards, solved questions, study communities, productivity tools, and an AI-powered study assistant. The project has been developed as a real-world product, involving application development, backend systems, content management, analytics, and continuous product iteration.',
    liveLink: 'https://www.studiva.co.in',
    image: '/projects/studiva.webp',
    tags: [
      'Flutter',
      'Android',
      'Go',
      'Next.js',
      'PostgreSQL',
      'Cloudflare',
      'AI',
      'Firebase'
    ]
  },
  {
    id: 'sanskrit-abhidhana',
    title: 'Sanskrit Abhidhana',
    description:
      'High-throughput, low-memory REST API and web lexicon for Sanskrit-to-English translations.',
    longDescription:
      'Sanskrit Abhidhana is a high-throughput, low-memory Python REST API system and interactive single-page web lexicon for Sanskrit-to-English dictionary translations based on the Monier-Williams dictionary (286,525 entries).\nEngineered for extreme performance, it provides sub-millisecond headword lookups, multi-script Indic transliteration, English full-text search (FTS5), and automated dictionary abbreviation expansion while consuming under 60 MB RAM RSS.',
    githubLink: 'https://github.com/hul0/sanskrit-abhidhana',
    image: '/projects/sanskrit-abhidhana.svg',
    tags: [
      'Sanskrit',
      'Python',
      'Go',
      'Lexicography',
      'NLP',
      'Data Processing',
      'Open Source'
    ]
  },
  // {
  //   id: 'all-religious-texts',
  //   title: 'All Religious Texts',
  //   description:
  //     'An open-source project for preserving, structuring, and making religious texts available as reusable digital data.',
  //   longDescription:
  //     'All Religious Texts is an open-source initiative focused on collecting, preserving, and organizing religious and historical texts into structured, machine-readable formats. The project explores standards such as TEI and develops consistent schemas for representing texts, metadata, editions, translations, and related information. The goal is to make valuable textual resources easier to preserve, search, study, process, and build upon.',
  //   githubLink: 'https://github.com/crine-in/all-religious-texts',
  //   image: '/images/all-religious-texts.webp',
  //   tags: [
  //     'Open Source',
  //     'Digital Humanities',
  //     'TEI',
  //     'XML',
  //     'JSON',
  //     'Text Processing',
  //     'Data Preservation'
  //   ]
  // },
  {
    id: 'vyakhya',
    title: 'Vyakhya',
    description:
      'A lightweight dictionary API for serving structured English lexical data through a simple developer-friendly interface.',
    longDescription:
      'Vyakhya is a dictionary API built around openly available lexical data. It processes and indexes a large English lexical dataset into a format suitable for fast programmatic lookup. The project explores efficient data structures, indexing, caching, memory management, and backend performance while keeping the service simple to integrate into other applications.',
    githubLink: 'https://github.com/crine-in/vyakhya',
    tags: [
      'Go',
      'REST API',
      'SQLite',
      'Caching',
      'Data Indexing',
      'Open Data'
    ],
    liveLink: "https://vyakhya.crine.in",
    image: "https://github.com/crine-in/vyakhya/raw/main/vyakhya.svg"
  },
  // {
  //   id: 'shuddhi',
  //   title: 'Shuddhi',
  //   description:
  //     'A local text moderation library designed for efficient toxicity and abusive-content detection.',
  //   longDescription:
  //     'Shuddhi is an experimental text moderation engine focused on running machine-learning-based content classification locally with limited system resources. It uses a quantized transformer model and an optimized Rust inference layer to detect multiple categories of potentially harmful text. The project explores model training, threshold optimization, ONNX inference, quantization, and resource-efficient deployment.',
  //   githubLink: 'https://github.com/hul0/shuddhi',
  //   tags: [
  //     'Rust',
  //     'ONNX',
  //     'BERT',
  //     'Machine Learning',
  //     'NLP',
  //     'Model Quantization',
  //     'Content Moderation'
  //   ]
  // }
];

export const getProjectById = (id: string): Project | undefined => {
  return projectsConfig.find((p) => p.id === id);
};

export const getAllProjects = (): Project[] => {
  return projectsConfig;
};
