export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;

  children?: NavigationItem[];
}
export const NavigationItems: NavigationItem[] = [
  {
    id: 'greenflux',
    title: 'Green Flux',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      { id: 'home', title: 'Home', type: 'item', url: '/home', icon: 'feather icon-home', classes: 'nav-item' },
      { id: 'report', title: 'My report', type: 'item', url: '/report', icon: 'feather icon-bar-chart-2', classes: 'nav-item' }
    ]
  },
  {
    id: 'account',
    title: 'Account',
    type: 'group',
    icon: 'icon-ui',
    children: [
      { id: 'signin', title: 'Sign in', type: 'item', url: '/auth/signin', icon: 'feather icon-lock', classes: 'nav-item' }
    ]
  }
];
