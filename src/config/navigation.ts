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
    { label: 'Projects', href: '/projects' },
    { label: 'Blogs', href: '/blogs' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'Sponsors', href: '/sponsors' }
  ],
  backArrowExcludeRoutes: ['/projects', '/blogs', '/achievements', '/sponsors']
};
