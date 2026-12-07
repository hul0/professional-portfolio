import { sponsorsConfig, siteConfig } from '@/config';
import SponsorsListClient from '@/components/SponsorsListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sponsors',
  description: 'People and organizations supporting Rupam Ghosh and his open-source security & software work.',
  alternates: {
    canonical: '/sponsors',
  },
  openGraph: {
    title: `Sponsors | ${siteConfig.author.name}`,
    description: 'People and organizations supporting Rupam Ghosh and his open-source security & software work.',
    url: `${siteConfig.siteUrl}/sponsors`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Sponsors | ${siteConfig.author.name}`,
    description: 'People and organizations supporting Rupam Ghosh and his open-source security & software work.',
  },
};

export default function SponsorsPage() {
  return <SponsorsListClient sponsors={sponsorsConfig.sponsors} />;
}
