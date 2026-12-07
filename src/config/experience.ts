export interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  description: string;
  achievements?: string[];
  href?: string;
  logoUrl?: string;
}

export const experienceConfig: ExperienceItem[] = [
  {
    company: "GDGoC Netaji Subhash Engineering College",
    position: "Cybersecurity Lead",
    duration: "December 2026 – Present",
    description:
      "Leading cybersecurity initiatives, hands-on security sessions, and peer learning at Google Developer Groups on Campus (NSEC).",
    logoUrl: "/images/gdg-oc-nsec-logo.jpg",
  },
  {
    company: "Cybernix Wing, Phoenix",
    position: "Wing Co-ordinator",
    duration: "September 2026 – Present",
    description:
      "Co-coordinating the Cybernix wing of Phoenix, collaborating with the team to organize technical events, workshops, and community-driven engineering initiatives.",
    achievements: [
      "Collaborated with the wing team to organize a hackathon, a UI/UX competition, and a competitive programming contest.",
      "Co-organized a blockchain seminar and 3 online technical workshops.",
      "Contributed alongside the team to building Cybernix Nexus, a competitive programming tracker website.",
    ],
    logoUrl: "/images/phoenix-club-logo.jpeg",
  },
  {
    company: "CRINE",
    position: "Co-founder",
    duration: "January 2026 – Present",
    description: "Designed and developed frontend interfaces, optimized onboarding flows while enhancing the overall User-Experience.",
    achievements: [
      "Co-founded CRINE, an education technology startup focused on building digital products that improve learning accessibility and student outcomes.",
      "Built and launched Studiva, an academic platform providing interactive study materials and creator monetization tools.",
      "Acquired 2100+ registered users for Studiva.",
      "Scaled it to 900 monthly active users (MAU) at peak engagement.",
      "Managed and coordinated an 8-member team across engineering, design, content, and operations."
    ],
    href: "https://www.crine.in/",
    logoUrl: "https://www.crine.in/crine-logo.svg",
  },
  {
    company: "Forge IT Systems",
    position: "Full-Stack Developer Intern",
    duration: "May 2026 – September 2026",
    description: "Contributed to building scalable web solutions for Forge IT Systems, with a focus on leveraging emerging technologies to enhance performance and functionality.",
    achievements: [
      "Developed and maintained production web applications using Next.js, Tailwind CSS, FastAPI, and PostgreSQL.",
      "Worked across three web applications, implementing features, modifying pages, and delivering UX improvements.",
      "Identified and resolved critical bugs, security vulnerabilities, and application stability issues.",
      "Maintained and optimized existing codebases through debugging, performance improvements, and ongoing enhancements."
    ],
    href: "https://www.forgeitsystems.com/",
    logoUrl: "images/forge-it-systems.svg",
  },
  {
    company: "Crumbs O' Bliss",
    position: "Freelance Web Developer",
    duration: "January 2026 – April 2026",
    description:
      "Developed a modern, scalable bakery web platform with an emphasis on performance, accessibility, and user experience.",

    achievements: [
      "Built a responsive full-stack bakery website using Next.js, PostgreSQL, and Tailwind CSS.",
      "Integrated multilingual (i18n) support to deliver a localized experience for diverse users.",
      "Collaborated on feature implementation by translating business requirements into performant, user-centric solutions.",
    ],
    href: "https://www.crumbsobliss.com/",
    logoUrl: "https://www.crumbsobliss.com/icon.png",
  }
];
