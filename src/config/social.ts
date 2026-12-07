export interface SocialLinksConfig {
  github?: string;
  twitter?: string;
  linkedin?: string;
  mail?: string;
  resume?: string;
  tryhackme?: string;
  tryhackmeBadgeScriptUrl?: string;
  leetcode?: string;
  devto?: string;
}

export const socialLinksConfig: SocialLinksConfig = {
  github: 'https://github.com/hul0',
  linkedin: 'https://www.linkedin.com/in/hulo/',
  mail: 'mailto:hulo@crine.in',
  tryhackme: 'https://tryhackme.com/p/hulo',
  tryhackmeBadgeScriptUrl:
    'https://tryhackme.com/badge/t/17727c99b5774cab30f377b21aa332b73d820a54527a199231668bdc2bdbab663f0da2632e80745c536711aaa3403e3b?theme=dark',
  leetcode: 'https://leetcode.com/u/hul0',
  devto: 'https://dev.to/hul0',
};
