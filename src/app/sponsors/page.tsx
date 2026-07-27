import { sponsorsConfig, siteConfig } from '@/config';
import SponsorsListClient from '@/components/SponsorsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Sponsors | ${siteConfig.author.name}`,
  description: 'People and organizations who support my open source work.',
};

export default function SponsorsPage() {
  return <SponsorsListClient sponsors={sponsorsConfig.sponsors} />;
}
