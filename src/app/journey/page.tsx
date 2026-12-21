import type { Metadata } from 'next';
import { journeyConfig, siteConfig } from '@/config';
import JourneyClient from '@/components/journey/JourneyClient';

export const metadata: Metadata = {
  title: journeyConfig.metadata.title,
  description: journeyConfig.metadata.description,
  alternates: {
    canonical: '/journey',
  },
  openGraph: {
    title: `${journeyConfig.metadata.title} | ${siteConfig.author.name}`,
    description: journeyConfig.metadata.description,
    url: `${siteConfig.siteUrl}/journey`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${journeyConfig.metadata.title} | ${siteConfig.author.name}`,
    description: journeyConfig.metadata.description,
  },
};

export default function JourneyPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: siteConfig.siteUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Journey',
        item: `${siteConfig.siteUrl}/journey`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <JourneyClient config={journeyConfig} />
    </>
  );
}
