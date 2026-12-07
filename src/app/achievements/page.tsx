import { achievementsConfig, siteConfig } from '@/config';
import AchievementsListClient from '@/components/AchievementsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Achievements',
  description: 'Hackathon wins, cybersecurity milestones, leadership roles, and academic honors of Rupam Ghosh.',
  alternates: {
    canonical: '/achievements',
  },
  openGraph: {
    title: `Achievements | ${siteConfig.author.name}`,
    description: 'Hackathon wins, cybersecurity milestones, leadership roles, and academic honors of Rupam Ghosh.',
    url: `${siteConfig.siteUrl}/achievements`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Achievements | ${siteConfig.author.name}`,
    description: 'Hackathon wins, cybersecurity milestones, leadership roles, and academic honors of Rupam Ghosh.',
  },
};

export default function AchievementsPage() {
  return <AchievementsListClient achievements={achievementsConfig} />;
}
