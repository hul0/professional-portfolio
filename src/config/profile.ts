export interface ProfileConfig {
  name: string;
  age: string;
  title: string;
  profileImage: string;
  bannerImage: string;
  quote: string;
  bioParagraphs: string[];
}

export const profileConfig: ProfileConfig = {
  name: 'Rupam Ghosh',
  age: '21',
  title: 'fullstack developer • AI engineer',
  profileImage: '/pfp.jpg',
  bannerImage: '/pixel-mountain-lake.png',
  quote: 'Build what you wish existed.',
  bioParagraphs: [
    'I build from zero. Whether it\'s frontend, backend, full-stack applications, or AI-powered experiences, I work across the entire development lifecycle. From UI/UX to deployment to user feedback, I care less about technology debates and more about delivering results that people love using.'
  ]
};
