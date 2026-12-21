export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationConfig {
  mainNav: NavItem[];
  backArrowExcludeRoutes: string[];
}

export const navigationConfig: NavigationConfig = {
  mainNav: [
    { label: 'Home', href: '/' },
    { label: 'Journey', href: '/journey' },
    { label: 'Projects', href: '/projects' },
    { label: 'Blogs', href: '/blogs' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'Sponsors', href: '/sponsors' }
  ],
  backArrowExcludeRoutes: ['/journey', '/projects', '/blogs', '/achievements', '/sponsors']
};
