export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  date: string;
  organization?: string;
  category?: 'hackathon' | 'open-source' | 'academic' | 'competition' | 'other';
  link?: string;
  image?: string;
  tags?: string[];
}

export const achievementsConfig: AchievementItem[] = [
  {
    id: "achievement-1",
    title: "Open Source Milestone & Core Contributions",
    description: "Contributed to major open-source repositories and digital humanities text preservation initiatives.",
    date: "2026",
    organization: "CRINE Technology & Open Source Community",
    category: "open-source",
    link: "https://github.com/hul0",
    tags: ["Open Source", "Digital Humanities", "Go", "Python"]
  },
  {
    id: "achievement-2",
    title: "Hackathon Finalist & Top Builder",
    description: "Developed innovative software solutions under strict hackathon deadlines, focusing on performance, UI/UX, and real-world utility.",
    date: "2025",
    organization: "University Hackathons",
    category: "hackathon",
    tags: ["Hackathon", "Full Stack", "React", "Node.js"]
  }
];

export const getAchievementById = (id: string): AchievementItem | undefined => {
  return achievementsConfig.find(a => a.id === id);
};

export const getAllAchievements = (): AchievementItem[] => {
  return achievementsConfig;
};
