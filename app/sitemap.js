import { business, legalLinks } from '../lib/content';

export default function sitemap() {
  return ['/', '/about', '/contact', '/pricing', ...legalLinks.map(([, path]) => path)].map(path => ({ url: `${business.website}${path}` }));
}
