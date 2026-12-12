export const dynamic = 'force-static';
const BASE = 'https://ammar-muslim.github.io/alharbi-law';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
