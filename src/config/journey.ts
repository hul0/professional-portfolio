export type JourneyPath = 'cybersecurity' | 'computer-science';

export type JourneyViewMode = 'combined' | JourneyPath;

export type JourneyYear = 2022 | 2023 | 2024 | 2025 | 2026;

export interface JourneyOrigin {
  label: string;
  title: string;
  summary: string;
}

export interface JourneyMilestone {
  id: string;
  year: JourneyYear;
  period: string;
  path: JourneyPath;
  title: string;
  impact: string;
  skills: string[];
  journal: string[];
  href?: string;
  hrefLabel?: string;
}

export interface JourneyConfig {
  metadata: {
    title: string;
    description: string;
  };
  title: string;
  subtitle: string;
  origin: JourneyOrigin;
  milestones: JourneyMilestone[];
}

/**
 * Month-level Dual-Path Journey Configuration (2022-2026).
 * Exact 2026 role months (Jan 2026, May-Sep 2026, Sep 2026, Dec 2026) match
 * experience.ts; estimated 2022-2025 and intermediate 2026 months can be
 * adjusted directly in each `period` field below.
 */
export const journeyConfig: JourneyConfig = {
  metadata: {
    title: 'Journey (2022–2026)',
    description:
      'Month-by-month 2022–2026 progression across Cybersecurity (Top 3% TryHackMe, GDGoC NSEC Lead) and Computer Science.',
  },
  title: 'Journey',
  subtitle: 'Month-by-month from 2022 to 2026 across Cybersecurity (core) and Computer Science.',
  origin: {
    label: 'Origin · Age 10',
    title: 'Where the software curiosity started',
    summary:
      'Playing IGI, Global Operations, MotoGP, and Midnight Club made me want to build games of my own. I was too young for game engines then, but that pull toward how software works stayed with me until 2022.',
  },
  milestones: [
    // 2022
    {
      id: 'cs-2022-02-html-css',
      year: 2022,
      period: 'Feb 2022',
      path: 'computer-science',
      title: 'First Code: HTML & CSS',
      impact: 'Decided to pursue Computer Science and wrote my first web pages via CodeWithHarry.',
      skills: ['HTML', 'CSS'],
      journal: [
        'In early 2022 I made the deliberate call to study Computer Science. Starting with CodeWithHarry, HTML and CSS turned screens from passive consumption into something I could actually construct.',
      ],
    },
    {
      id: 'cs-2022-05-js-python',
      year: 2022,
      period: 'May 2022',
      path: 'computer-science',
      title: 'JavaScript & Python Basics',
      impact: 'Moved from static markup into interactive browser logic and introductory Python scripting.',
      skills: ['JavaScript', 'Python'],
      journal: [
        'Once static pages felt familiar, I learned JavaScript for client-side logic and tried Python basics—getting my first taste of variables, control flow, and scripting.',
      ],
    },
    {
      id: 'sec-2022-08-cyber-linux-shell',
      year: 2022,
      period: 'Aug 2022',
      path: 'cybersecurity',
      title: 'Exploring Cybersecurity, Linux & Shell',
      impact: 'Took first steps into Ethical Hacking concepts, Linux CLI workflows, and shell scripting.',
      skills: ['Ethical Hacking Basics', 'Linux', 'Shell Scripting'],
      journal: [
        'Curiosity about how systems break pulled me toward Cybersecurity and Ethical Hacking. Learning Linux and shell scripting early taught me to operate comfortably inside terminals instead of relying only on GUIs.',
      ],
    },
    {
      id: 'cs-2022-11-ai-workflow',
      year: 2022,
      period: 'Nov 2022',
      path: 'computer-science',
      title: 'AI-Assisted Learning Workflow',
      impact: 'Adopted AI tools to iterate rapidly and grasp new documentation without slow manual friction.',
      skills: ['AI Workflows', 'Rapid Prototyping'],
      journal: [
        'When modern AI assistants arrived in late 2022, they transformed how I studied—helping me debug concepts fast and learn new stacks efficiently without getting stalled reading long docs cover to cover.',
      ],
    },

    // 2023 (Class 11)
    {
      id: 'cs-2023-02-c-lang',
      year: 2023,
      period: 'Feb 2023 · Class 11',
      path: 'computer-science',
      title: 'C Programming Foundations',
      impact: 'Learned procedural programming, pointers, and memory fundamentals in Class 11.',
      skills: ['C', 'Memory & Pointers'],
      journal: [
        'Starting Class 11 with C forced me to think closer to hardware—understanding compilation, memory addresses, and structured logic rather than relying solely on high-level abstractions.',
      ],
    },
    {
      id: 'cs-2023-06-react-mysql',
      year: 2023,
      period: 'Jun 2023 · Class 11',
      path: 'computer-science',
      title: 'React.js & MySQL Web Apps',
      impact: 'Paired component-driven React frontends with relational MySQL databases.',
      skills: ['React.js', 'MySQL', 'SQL'],
      journal: [
        'Mid-2023 was about building real interactive apps—connecting React.js interfaces to structured MySQL schemas and queries.',
      ],
    },
    {
      id: 'cs-2023-10-cloud-deploy',
      year: 2023,
      period: 'Oct 2023 · Class 11',
      path: 'computer-science',
      title: 'Deployment & Cloud Fundamentals',
      impact: 'Started learning how web applications move from localhost onto cloud hosting.',
      skills: ['Cloud Hosting', 'Deployment', 'DNS Basics'],
      journal: [
        'Getting projects online introduced me to servers, environment variables, builds, and cloud hosting concepts that later paid off directly in infrastructure work.',
      ],
    },

    // 2024 (Class 12)
    {
      id: 'cs-2024-02-cpp',
      year: 2024,
      period: 'Feb 2024 · Class 12',
      path: 'computer-science',
      title: 'C++ & Object-Oriented Programming',
      impact: 'Expanded from C into C++ classes, STL containers, and structured problem solving in Class 12.',
      skills: ['C++', 'OOP', 'STL'],
      journal: [
        'In Class 12 I built on my C background with C++, gaining fluency in object-oriented design and standard library data structures.',
      ],
    },
    {
      id: 'cs-2024-07-nextjs',
      year: 2024,
      period: 'Jul 2024 · Class 12',
      path: 'computer-science',
      title: 'Next.js & Full-Stack Web Projects',
      impact: 'Adopted Next.js as my core framework and began building end-to-end web projects.',
      skills: ['Next.js', 'React', 'Full-Stack Web'],
      journal: [
        'Switching from client-only React to Next.js let me unify routing, backend handlers, and frontend UI in one full-stack workflow.',
      ],
    },

    // 2025
    {
      id: 'sec-2025-02-linux-host',
      year: 2025,
      period: 'Feb 2025',
      path: 'cybersecurity',
      title: 'Switched to Linux as Main Host OS',
      impact: 'Replaced my daily OS with Linux and committed to Bash scripting and terminal mastery.',
      skills: ['Linux Host OS', 'Bash', 'System Administration'],
      journal: [
        '2025 marked my serious pivot into Cybersecurity. Installing Linux as my primary host OS made troubleshooting permissions, networking, services, and Bash scripting part of everyday life.',
      ],
    },
    {
      id: 'sec-2025-05-cisco-intro',
      year: 2025,
      period: 'May 2025',
      path: 'cybersecurity',
      title: 'Cisco Introduction to Cybersecurity',
      impact: 'Completed Cisco Network Academy foundational security and network defense certification.',
      skills: ['Cisco NetAcad', 'Network Defense', 'Security Principles'],
      journal: [
        'I invested structured study time into Cisco Network Academy, completing Introduction to Cybersecurity to solidify threat fundamentals, network defense, and data protection principles.',
      ],
      href: 'https://www.credly.com/badges/9375593c-39aa-4cd0-9dcf-99125b7cea32',
      hrefLabel: 'Credly Badge',
    },
    {
      id: 'cs-2025-07-deployment-intern',
      year: 2025,
      period: 'Jul 2025',
      path: 'computer-science',
      title: 'Deployment Engineer Intern & B.Tech CSE',
      impact: 'Managed Vercel, Docker, CI/CD, and DNS in an internship while entering B.Tech CSE (Cyber Security).',
      skills: ['Docker', 'CI/CD', 'Vercel', 'DNS Management'],
      journal: [
        'In my Deployment Engineer internship I worked hands-on with Vercel, Docker containers, automated CI/CD pipelines, and DNS record management.',
        'Around the same time I started my B.Tech in Computer Science and Engineering (Cyber Security) at Netaji Subhas Engineering College.',
      ],
    },
    {
      id: 'sec-2025-10-cisco-eh',
      year: 2025,
      period: 'Oct 2025',
      path: 'cybersecurity',
      title: 'Cisco Ethical Hacker Certification',
      impact: 'Completed Cisco Ethical Hacker training covering recon, web/network pentesting, and reporting.',
      skills: ['Ethical Hacking', 'Vulnerability Assessment', 'Web & Network Pentesting'],
      journal: [
        'Completing the Cisco Ethical Hacker course brought together reconnaissance, vulnerability scanning, web and wireless exploitation concepts, and structured security reporting.',
      ],
      href: 'https://www.credly.com/badges/3fe9f5e2-8f1d-4237-a229-18655b4c3417',
      hrefLabel: 'Credly Badge',
    },
    {
      id: 'sec-2025-11-inspire-hack',
      year: 2025,
      period: 'Nov 2025',
      path: 'cybersecurity',
      title: '1st Place at Inspire Hack 2025 (PANE)',
      impact: 'Built Pictorial Adversarial Noise Encryption to shield images from AI scrapers (1st of 20 teams).',
      skills: ['Privacy Tech', 'Adversarial Noise', 'Next.js', 'Python'],
      journal: [
        'Applied privacy-focused security thinking in a live hackathon—building PANE to protect user images against unauthorized AI scraping and winning 1st place among 20 teams.',
      ],
      href: 'https://panezia.vercel.app',
      hrefLabel: 'PANE',
    },

    // 2026
    {
      id: 'cs-2026-01-studiva-flutter',
      year: 2026,
      period: 'Jan 2026',
      path: 'computer-science',
      title: 'Learned Flutter & Founded Studiva',
      impact: 'Picked up Flutter, co-founded CRINE, and launched Studiva—scaled to 2,500+ users.',
      skills: ['Flutter', 'Next.js', 'PostgreSQL', 'Product Engineering'],
      journal: [
        'January 2026 kicked off with learning Flutter and launching Studiva through CRINE. Shipping a real platform for university students pushed Studiva past 2,500+ registered users.',
      ],
      href: 'https://www.studiva.co.in',
      hrefLabel: 'Studiva',
    },
    {
      id: 'cs-2026-03-dsa-leetcode',
      year: 2026,
      period: 'Mar 2026',
      path: 'computer-science',
      title: 'DSA Practice on LeetCode',
      impact: 'Started focused Data Structures & Algorithms training with 38 LeetCode problems solved so far.',
      skills: ['DSA', 'LeetCode (38 solved)', 'Problem Solving'],
      journal: [
        'Alongside product building, I picked up Data Structures & Algorithms to sharpen algorithmic speed and interview readiness—reaching 38 solved problems on LeetCode so far.',
      ],
      href: 'https://leetcode.com/u/hul0',
      hrefLabel: 'LeetCode',
    },
    {
      id: 'cs-2026-05-forge-it',
      year: 2026,
      period: 'May – Sep 2026',
      path: 'computer-science',
      title: 'Full-Stack Developer Intern · Forge IT Systems',
      impact: 'Shipped features and fixed security vulnerabilities across 3 production apps (Python, PostgreSQL, Next.js).',
      skills: ['Python / FastAPI', 'PostgreSQL', 'Next.js', 'Security Fixes'],
      journal: [
        'From May to September 2026 I interned at Forge IT Systems as a Full-Stack Developer—building across three live web applications with Python, PostgreSQL, and Next.js while resolving production bugs and security vulnerabilities.',
      ],
      href: 'https://www.forgeitsystems.com/',
      hrefLabel: 'Forge IT',
    },
    {
      id: 'sec-2026-07-tryhackme-top3',
      year: 2026,
      period: 'Jul 2026',
      path: 'cybersecurity',
      title: 'TryHackMe Climb to Top 3%',
      impact: 'Turned sporadic lab practice into disciplined TryHackMe mastery, reaching Top 3% globally.',
      skills: ['TryHackMe Top 3%', 'Web Exploitation', 'Privilege Escalation'],
      journal: [
        'My TryHackMe practice started inconsistently, so mid-2026 was about locking in steady hands-on lab hours—working through web pentesting and privilege escalation rooms to reach the Top 3%.',
      ],
      href: 'https://tryhackme.com/p/hulo',
      hrefLabel: 'TryHackMe',
    },
    {
      id: 'cs-2026-09-cybernix-community',
      year: 2026,
      period: 'Sep 2026',
      path: 'computer-science',
      title: 'Cybernix Wing Co-ordinator & Community Events',
      impact: 'Volunteered in college tech communities to organize hackathons, coding contests, and seminars.',
      skills: ['Community Leadership', 'Hackathons', 'Technical Workshops'],
      journal: [
        'Stepped into coordinating the Cybernix wing of Phoenix in September 2026—collaborating with peers to run hackathons, competitive programming contests, seminars, and technical workshops.',
      ],
    },
    {
      id: 'sec-2026-10-ctfs',
      year: 2026,
      period: 'Oct 2026',
      path: 'cybersecurity',
      title: 'Entering Competitive CTFs',
      impact: 'Started actively competing in Capture The Flag events to stress-test recon and exploitation under time pressure.',
      skills: ['CTF', 'Web Security', 'Enumeration', 'Forensics'],
      journal: [
        'Participating in CTFs shifted my security practice from guided rooms to open-ended problem solving against unfamiliar targets and strict timers.',
      ],
    },
    {
      id: 'sec-2026-12-gdgoc-fundamentals',
      year: 2026,
      period: 'Dec 2026 · Present',
      path: 'cybersecurity',
      title: 'GDGoC NSEC Cybersecurity Lead & Core Fundamentals',
      impact: 'Leading Cybersecurity at GDGoC NSEC while doubling down on Networking & Cybersecurity fundamentals.',
      skills: ['GDGoC Cybersecurity Lead', 'Networking Fundamentals', 'Cisco NetAcad', 'TryHackMe Top 3%'],
      journal: [
        'Joining GDGoC NSEC as Cybersecurity Lead in December 2026 tied together community mentorship and technical depth. Right now I am doubling down on Networking and Cybersecurity fundamentals—combining Cisco Network Academy coursework with continuous TryHackMe practice.',
      ],
      href: 'https://tryhackme.com/p/hulo',
      hrefLabel: 'TryHackMe',
    },
  ],
};
