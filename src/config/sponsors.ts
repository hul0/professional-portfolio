export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  url: string;
  github?: string;
  twitter?: string;
  amountUsd?: number;
}

export interface SponsorConfig {
  sponsorshipUrl: string;
  sponsors: Sponsor[];
}

export const sponsorsConfig: SponsorConfig = {
  sponsorshipUrl: 'https://github.com/sponsors/hul0',
  sponsors: [
    {
      id: 'sponsor-1',
      name: 'Coding Stella',
      logo: '/sponsers/coding-stella.jpg',
      url: 'https://github.com/codingstella',
      github: 'codingstella',
      twitter: 'codingstellaa',
      amountUsd: 10
    },
    {
      id: 'sponsor-2',
      name: 'David Haz',
      logo: '/sponsers/david.png',
      url: 'https://github.com/DavidHDev',
      github: 'DavidHDev',
      twitter: 'davidhdev',
      amountUsd: 5
    },
    {
      id: 'sponsor-3',
      name: 'Suhail Roushan',
      logo: '/sponsers/suhail.png',
      url: 'https://github.com/suhailroushan13',
      github: 'suhailroushan13',
      twitter: '0xsuhailroushan',
      amountUsd: 5
    },
    {
      id: 'sponsor-4',
      name: 'Juan Daniel Martínez',
      logo: '/sponsers/juan.jpg',
      url: 'https://github.com/juandadev',
      github: 'juandadev',
      twitter: 'juandadotdev',
      amountUsd: 2
    }
  ]
};
