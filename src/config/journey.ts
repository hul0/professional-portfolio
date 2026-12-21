export type JourneyPath = 'cybersecurity' | 'computer-science';

export type JourneyViewMode = 'combined' | JourneyPath;

export type JourneyYear = 2022 | 2023 | 2024 | 2025 | 2026;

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
  milestones: JourneyMilestone[];
}

/**
 * Dual-path 2022-2026 Journey Configuration.
 * Replace the dummy journal arrays and milestone details below with your own
 * 2022-2026 journal entries for Cybersecurity and Computer Science.
 */
export const journeyConfig: JourneyConfig = {
  metadata: {
    title: 'Journey (2022–2026)',
    description:
      'Dual-path 2022–2026 progression across Cybersecurity (core focus) and Computer Science.',
  },
  title: 'Journey',
  subtitle: '2022–2026 across Cybersecurity (core) and Computer Science.',
  milestones: [
    // 2022
    {
      id: 'cs-2022',
      year: 2022,
      period: 'Early 2022',
      path: 'computer-science',
      title: 'Linux Daily Driving & Core Systems',
      impact: 'Moved to Linux daily workflows and wrote 50+ Python & C utilities.',
      skills: ['Linux', 'Bash', 'Python', 'C'],
      journal: [
        'In 2022 I stopped treating computers as black boxes. Moving onto Linux forced me to understand permissions, systemd services, process trees, and shell automation firsthand.',
        'Writing small C and Python programs alongside terminal tooling built the systems mental model I later relied on for debugging and security research.',
      ],
    },
    {
      id: 'sec-2022',
      year: 2022,
      period: 'Late 2022',
      path: 'cybersecurity',
      title: 'Packet Inspection & Network Recon',
      impact: 'Analyzed TCP/IP, DNS, and HTTP traffic in Wireshark and Nmap labs.',
      skills: ['Wireshark', 'Nmap', 'TCP/IP', 'DNS'],
      journal: [
        'My cybersecurity journey started by inspecting what actually crosses the wire during a login request. Watching plaintext headers, ARP, and TLS handshakes in Wireshark made network surfaces concrete.',
        'From there I mapped basic reconnaissance workflows in isolated VM labs to see how port scans and misconfigurations expose services.',
      ],
    },

    // 2023
    {
      id: 'sec-2023',
      year: 2023,
      period: '2023',
      path: 'cybersecurity',
      title: 'TryHackMe Labs & Web Enumeration',
      impact: 'Cleared 30+ hands-on security rooms focused on recon, SQLi, and XSS.',
      skills: ['TryHackMe', 'Burp Suite', 'Gobuster', 'SQLi / XSS'],
      journal: [
        'Early CTF dead ends taught me that methodical enumeration solves 80% of the challenge. Instead of guessing exploits, I built structured notes for every open port, header, and hidden parameter.',
      ],
      href: 'https://tryhackme.com/p/hulo',
      hrefLabel: 'TryHackMe',
    },
    {
      id: 'cs-2023',
      year: 2023,
      period: 'Mid 2023',
      path: 'computer-science',
      title: 'Full-Stack Web & Relational Data',
      impact: 'Built 4 database-backed TypeScript apps with session auth and REST APIs.',
      skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
      journal: [
        'To audit web apps effectively, I needed to build them from scratch. Implementing auth flows, SQL schemas, and API endpoints gave me sharp intuition for where access-control bugs appear.',
      ],
    },

    // 2024
    {
      id: 'sec-2024',
      year: 2024,
      period: '2024',
      path: 'cybersecurity',
      title: 'OWASP Top 10 & Linux PrivEsc',
      impact: 'Practiced chained web-to-shell attack paths: IDOR, SSRF, and SUID escalation.',
      skills: ['OWASP Top 10', 'IDOR / SSRF', 'Linux PrivEsc', 'Burp Intruder'],
      journal: [
        '2024 was the jump from isolated drills to chaining findings—linking minor info leaks and predictable object IDs to full system escalation via SUID, cron, and capability misconfigurations.',
      ],
    },
    {
      id: 'cs-2024',
      year: 2024,
      period: 'Late 2024',
      path: 'computer-science',
      title: 'Next.js Architecture & Algorithms',
      impact: 'Adopted App Router server/client boundaries, FastAPI, and DSA practice.',
      skills: ['Next.js', 'FastAPI', 'Algorithms', 'Tailwind CSS'],
      journal: [
        'Leveled up code quality with strict TypeScript, server-side authorization discipline, and consistent algorithmic problem solving on LeetCode.',
      ],
    },

    // 2025
    {
      id: 'sec-2025',
      year: 2025,
      period: '2025',
      path: 'cybersecurity',
      title: 'Cisco Ethical Hacker & PANE Privacy Win',
      impact: 'Earned Cisco Ethical Hacker badge & won 1st place with adversarial image encryption.',
      skills: ['Ethical Hacking', 'Network Pentesting', 'Adversarial Noise', 'Reporting'],
      journal: [
        'Completing Cisco Ethical Hacker formalized my pentest reporting and wireless/network methodology. Later that year, our team built PANE to shield images from AI scrapers, winning Inspire Hack 2025.',
      ],
      href: 'https://www.credly.com/badges/3fe9f5e2-8f1d-4237-a229-18655b4c3417',
      hrefLabel: 'Credential',
    },
    {
      id: 'cs-2025',
      year: 2025,
      period: 'Mid 2025',
      path: 'computer-science',
      title: 'B.Tech CSE (Cyber Security) at NSEC',
      impact: 'Started B.Tech CSE specializing in Cyber Security (7.98 CGPA).',
      skills: ['Operating Systems', 'Computer Networks', 'Data Structures'],
      journal: [
        'Formal CS coursework in operating systems, networks, and discrete structures reinforced the practical engineering and security intuition built since 2022.',
      ],
    },

    // 2026
    {
      id: 'sec-2026',
      year: 2026,
      period: 'May – Dec 2026',
      path: 'cybersecurity',
      title: 'Production Security & GDGoC Lead',
      impact: 'Hardened 3 prod apps at Forge IT Systems; leading GDGoC Cybersecurity & Cybernix.',
      skills: ['AppSec Audits', 'Vulnerability Fixes', 'CTF Workshops', 'Leadership'],
      journal: [
        'At Forge IT Systems I resolved live security vulnerabilities across three production Next.js and FastAPI applications. By late 2026, stepping into Cybersecurity Lead at GDGoC NSEC and Wing Co-ordinator at Cybernix let me mentor peers through real security labs.',
      ],
    },
    {
      id: 'cs-2026',
      year: 2026,
      period: 'Jan – Present 2026',
      path: 'computer-science',
      title: 'Co-Founding CRINE & Scaling Studiva',
      impact: 'Scaled Studiva to 2,100+ users (900 peak MAU) leading an 8-person team.',
      skills: ['Product Engineering', 'Next.js', 'PostgreSQL', 'Team Lead'],
      journal: [
        'Co-founding CRINE and shipping Studiva meant owning full-stack reliability, onboarding UX, and coordinating an 8-member team across engineering, design, and operations.',
      ],
      href: 'https://www.crine.in/',
      hrefLabel: 'CRINE',
    },
  ],
};
