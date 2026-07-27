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
    company: "Forge IT Systems",
    position: "Full-Stack Developer Intern",
    duration: "May 2026 – Present",
    description: "Contributing to building scalable web solutions for Forge IT Systems, with a focus on leveraging emerging technologies to enhance performance and functionality.",
    achievements: [
      "Designed and developed responsive, high-performance websites and web applications using Next.js, React, TypeScript, Tailwind CSS, and modern backend technologies.",
      "Managed 20+ end-to-end client projects, including requirement gathering, wireframing, UI/UX design, development, deployment, and ongoing maintenance.",
      "Built scalable solutions featuring authentication, database integration, contact automation, payment workflows, and third-party API integrations.",
      "Created custom brand identities, landing pages, and digital experiences that improved online presence and user engagement for clients.",
      "Implemented SEO best practices, performance optimizations, and accessibility standards to ensure production-ready web experiences."
    ],
    href: "https://www.forgeitsystems.com/",
    logoUrl: "images/forge-it-systems.svg",
  },
  {
    company: "CRINE",
    position: "Co-founder",
    duration: "January 2026 – Present",
    description: "Designed and developed frontend interfaces, optimized onboarding flows while enhancing the overall User-Experience.",
    achievements: [
      "Designed and delivered engaging visual content across digital platforms, including social media creatives and marketing assets.",
      "Built pixel-perfect, responsive user interfaces with a strong focus on usability, accessibility, and cross-device compatibility.",
      "Revamped the user onboarding experience through UX research and iterative design improvements, resulting in a 10% increase in user activation.",
      "Collaborated closely with developers and product teams to translate design concepts into scalable, production-ready applications.",
      "Optimized user journeys and interaction flows to improve long-term retention and overall user satisfaction."
    ],
    href: "https://www.crine.in/",
    logoUrl: "https://www.crine.in/crine-logo.svg",
  }
];
