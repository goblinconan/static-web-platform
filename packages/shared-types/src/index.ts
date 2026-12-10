export type ThemeMode = 'light' | 'dark';

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface PageMeta {
  title: string;
  description?: string;
  image?: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  locale?: string;
  theme?: ThemeMode;
  nav?: NavItem[];
}
