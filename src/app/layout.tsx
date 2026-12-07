import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollToTop } from "@/components/ui/ScrollAnimations";
import GradualBlur from "@/components/GradualBlur";
import OnekoCat from "@/components/OnekoCat";
import SnowOverlay from "@/components/SnowOverlay";
import { Analytics } from "@vercel/analytics/react";
import { siteConfig, profileConfig, socialLinksConfig } from '@/config';

const hkGrotesk = Hanken_Grotesk({
  weight: ['400'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-hk-grotesk',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  weight: ['400'],
  style: 'normal',
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.author.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
  creator: siteConfig.author.name,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: profileConfig.profileImage, type: 'image/webp' },
      { url: profileConfig.profileImageFallback, type: 'image/jpeg' },
    ],
  },
  openGraph: {
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: 'en_US',
    type: 'website',
    images: [{
      url: siteConfig.ogImage,
      width: 1200,
      height: 662,
      alt: siteConfig.title
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    creator: `@${siteConfig.author.handle}`,
    images: [siteConfig.ogImage],
  },

};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAsLinks = [
    socialLinksConfig.github,
    socialLinksConfig.linkedin,
    socialLinksConfig.tryhackme,
    socialLinksConfig.leetcode,
    socialLinksConfig.devto,
  ].filter((url): url is string => Boolean(url));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteConfig.siteUrl}/#person`,
        name: siteConfig.author.name,
        alternateName: siteConfig.author.handle,
        url: siteConfig.siteUrl,
        image: `${siteConfig.siteUrl}${profileConfig.profileImage}`,
        sameAs: sameAsLinks,
        jobTitle: siteConfig.author.bio,
        description: siteConfig.description,
        email: siteConfig.author.email,
        worksFor: {
          '@type': 'Organization',
          name: 'CRINE',
          url: 'https://www.crine.in/',
        },
        memberOf: [
          {
            '@type': 'Organization',
            name: 'GDGoC Netaji Subhash Engineering College',
          },
          {
            '@type': 'Organization',
            name: 'Cybernix Wing, Phoenix',
          },
        ],
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: 'Netaji Subhash Engineering College',
        },
        knowsAbout: [
          'Cybersecurity',
          'Penetration Testing',
          'Web Application Security',
          'Capture The Flag (CTF)',
          'Network Defense',
          'Full-Stack Development',
          'Next.js',
          'TypeScript',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${siteConfig.siteUrl}/#website`,
        url: siteConfig.siteUrl,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: {
          '@id': `${siteConfig.siteUrl}/#person`,
        },
        inLanguage: 'en-US',
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={profileConfig.profileImage} type="image/webp" />
        <link rel="alternate icon" href={profileConfig.profileImageFallback} type="image/jpeg" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${hkGrotesk.className} ${instrumentSerif.variable}`} suppressHydrationWarning={true}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative z-10">
            {children}
          </div>
          <OnekoCat />
          <SnowOverlay />
          <GradualBlur
            position="bottom"
            height="5rem"
            target="page"
            zIndex={1}
            strength={2}
            divCount={5}
          />
          <ScrollToTop />
        </ThemeProvider>
        <Analytics />

      </body>
    </html>
  );
}
