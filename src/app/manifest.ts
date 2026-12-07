import type { MetadataRoute } from 'next';
import { siteConfig, profileConfig } from '@/config';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.author.name,
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#0a0a0a',
    theme_color: '#0a0a0a',
    icons: [
      {
        src: profileConfig.profileImage,
        sizes: 'any',
        type: 'image/webp',
      },
      {
        src: profileConfig.profileImageFallback,
        sizes: 'any',
        type: 'image/jpeg',
      },
    ],
  };
}
