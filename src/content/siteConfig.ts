export interface NavLinkItem {
  to: string;
  label: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/faq-reviews', label: 'FAQ & Reviews' },
  { to: '/contact', label: 'Contact' },
];

export const SITE_CONFIG = {
  brandName: 'RockyByte',
  email: 'ajokexpart0@gmail.com',
  discordHandle: 'rockybyte.',
  discordUrl: (import.meta.env.VITE_DISCORD_INVITE_URL || '').trim(),
  xUrl: (import.meta.env.VITE_X_URL || '').trim(),
  facebookUrl: (import.meta.env.VITE_FACEBOOK_URL || '').trim(),
};
