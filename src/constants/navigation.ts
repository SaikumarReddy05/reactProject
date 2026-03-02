/**
 * Navigation menu items configuration
 */

export interface MenuItem {
  label: string;
  href: string;
  description?: string;
}

export interface MenuSection {
  title: string;
  items: MenuItem[];
}

export const MENU_ITEMS: MenuSection[] = [
  {
    title: 'Products',
    items: [
      {
        label: 'Platform',
        href: '#platform',
        description: 'Enterprise-grade solutions',
      },
      {
        label: 'Analytics',
        href: '#analytics',
        description: 'Real-time insights',
      },
      {
        label: 'Integration',
        href: '#integration',
        description: 'Seamless connectivity',
      },
    ],
  },
  {
    title: 'Resources',
    items: [
      {
        label: 'Documentation',
        href: '#docs',
        description: 'Developer guides',
      },
      {
        label: 'API Reference',
        href: '#api',
        description: 'Complete API docs',
      },
      {
        label: 'Tutorials',
        href: '#tutorials',
        description: 'Step-by-step guides',
      },
    ],
  },
];

export const SIMPLE_MENU_ITEMS: MenuItem[] = [
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'Blog', href: '#blog' },
];
