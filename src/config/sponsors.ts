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
  sponsors: []
};
