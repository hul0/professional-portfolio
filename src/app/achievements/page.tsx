import { achievementsConfig, siteConfig } from '@/config';
import AchievementsListClient from '@/components/AchievementsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Achievements | ${siteConfig.author.name}`,
  description: 'Honors, hackathons, open-source milestones, and academic achievements.',
};

export default function AchievementsPage() {
  return <AchievementsListClient achievements={achievementsConfig} />;
}
