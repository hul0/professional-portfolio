export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  date: string;
  organization?: string;
  category?: 'hackathon' | 'open-source' | 'academic' | 'competition' | 'other';
  link?: string;
  logoUrl?: string;
  imageUrl?: string;
  tags?: string[];
}

export const achievementsConfig: AchievementItem[] = [
  {
    id: "inspire-hack-2025",
    title: "Inspire Hack 2025 - Winners",
    description: "Secured 1st place at the Inspire Hack 2025, organized by Phoenix Club. Our project, \"PANE : Pictorial Adversarial Noise Encryption\" stood out among 20 teams for its innovation in adversarial noise encryption to protect images from AI Scrapers .",
    date: "2026",
    organization: "Phoenix",
    category: "competition",
    link: "https://panezia.vercel.app",
    tags: ["Adversarial Noise", "Privacy", "NEXT.js", "Python"],
    logoUrl: "/images/phoenix-club-logo.jpeg",
  },
  {
    id: "hultprize-nsec-2026",
    title: "Most Impactful Idea",
    description: "Secured Most Impactful Idea award at Hultprize on Campus NSEC 2026. Our project, \"PANE\" stood out among 12+ teams for its innovative approach to privacy and protection of images from AI Scrapers.",
    date: "2026",
    organization: "Hultprize on Campus NSEC",
    category: "competition",
    tags: ["Hackathon", "AI", "Startup"],
    logoUrl: "/images/hult-prize-on-campus-nsec-logo.jpg"
  },
  {
    id: "what-the-hack-2026",
    title: "2nd Runner Ups",
    description: "Secured 3rd place (2nd Runner-Up) at WhatTheHack by GDG On Campus NSEC.",
    date: "2026",
    organization: "GDG on Campus NSEC",
    category: "hackathon",
    tags: ["Hackathon", "AI", "Cybersecurity"],
    logoUrl: "/images/gdg-oc-nsec-logo.jpg"
  }
];

export const getAchievementById = (id: string): AchievementItem | undefined => {
  return achievementsConfig.find(a => a.id === id);
};

export const getAllAchievements = (): AchievementItem[] => {
  return achievementsConfig;
};
