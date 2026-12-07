export interface ProfileConfig {
  name: string;
  age: string;
  title: string;
  profileImage: string;
  profileImageFallback: string;
  bannerImage: string;
  quote: string;
  bioParagraphs: string[];
}

export const profileConfig: ProfileConfig = {
  name: 'Rupam Ghosh',
  age: '19',
  title: 'Cybersecurity Enthusiast • Full Stack Developer',
  profileImage: '/images/rupamghosh.webp',
  profileImageFallback: '/images/rupamghosh.jpeg',
  bannerImage: '/pixel-mountain-lake.png',
  quote: 'Build what you wish existed.',
  bioParagraphs: [
    'I’m a Computer Science undergraduate student interested in software engineering, cybersecurity, and open-source development.',
    'I enjoy building practical software, exploring new technologies, and learning by working on real-world problems.'
  ]
};
