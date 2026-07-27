import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollToTop } from "@/components/ui/ScrollAnimations";
import GradualBlur from "@/components/GradualBlur";
import { GoogleAnalytics } from '@next/third-parties/google';
import { siteConfig, profileConfig } from '@/config';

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
  icons: {
    icon: profileConfig.profileImage,
  },
  openGraph: {
    url: siteConfig.siteUrl,
    siteName: siteConfig.name,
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
  verification: {
    google: siteConfig.googleVerification,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.author.name,
    url: siteConfig.siteUrl,
    sameAs: [
      siteConfig.author.url,
      `https://x.com/${siteConfig.author.handle}`,
    ],
    jobTitle: siteConfig.author.bio,
    email: siteConfig.author.email,
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={profileConfig.profileImage} />
        {siteConfig.googleVerification && (
          <meta name="google-site-verification" content={siteConfig.googleVerification} />
        )}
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
        {siteConfig.analytics?.googleAnalyticsId && (
          <GoogleAnalytics gaId={siteConfig.analytics.googleAnalyticsId} />
        )}
        {siteConfig.analytics?.databuddyClientId && (
          <script
            src="https://cdn.databuddy.cc/databuddy.js"
            data-client-id={siteConfig.analytics.databuddyClientId}
            data-enable-batching="true"
            async
          />
        )}
      </body>
    </html>
  );
}
