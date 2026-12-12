// Shared site data and link helpers, used by the home and 404 pages.

export const contactLinks: [label: string, href: string][] = [
  ['email', 'mailto:kieran.calavan@gmail.com'],
  ['github', 'https://github.com/kieran-calavan/'],
  ['linkedin', 'https://linkedin.com/in/kieran-calavan/'],
];

// Only off-site web links open a new tab (↗). Same-site and mailto links stay in place (→).
export const isExternal = (href: string) => href.startsWith('http');

export const linkAttrs = (href: string) =>
  isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export const arrow = (href: string) => (isExternal(href) ? '↗' : '→');
