export const dynamic = 'force-static';
import { services } from '../lib/services';
import { articles } from '../lib/articles';
import { team } from '../lib/team';

const BASE = 'https://ammar-muslim.github.io/alharbi-law';

export default function sitemap() {
  const paths = [
    '',
    '/services',
    '/cases',
    '/about',
    '/team',
    '/insights',
    '/faq',
    '/contact',
    '/careers',
    '/privacy',
    ...services.map((s) => `/services/${s.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
    ...team.map((t) => `/team/${t.slug}`),
  ];
  return paths.map((p) => ({
    url: `${BASE}${p}/`.replace(/\/\/$/, '/'),
    lastModified: new Date('2026-12-12'),
    changeFrequency: 'monthly',
    priority: p === '' ? 1 : 0.7,
  }));
}
