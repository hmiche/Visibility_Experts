export const SITE = {
  name: 'WebsiteSEOPro',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  description: 'Expert SEO consulting to help you rank higher and grow faster. Book a 30-minute, 1-hour, or 2-hour video consultation.',
  twitter: '@visibilityexp',
};
export function absoluteUrl(path = '/') { return `${SITE.url}${path.startsWith('/') ? path : '/' + path}`; }
