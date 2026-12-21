import { LOCATIONS } from '@/content/locations';
import { POSTS } from '@/content/posts';
import { SERVICES } from '@/content/services';
import { WORK } from '@/content/work';
import { abs } from '@/lib/schema';

// Change this when page content changes in a way readers would notice. Google
// ignores the dates of sites that mark everything as new on every deploy.
const UPDATED = '2026-12-21';

export default function sitemap() {
  const pages = [
    '/',
    '/services',
    ...SERVICES.map((s) => `/services/${s.slug}`),
    '/work',
    ...WORK.map((w) => `/work/${w.slug}`),
    ...LOCATIONS.map((l) => `/locations/${l.slug}`),
    '/about',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms',
  ].map((path) => ({ url: abs(path), lastModified: UPDATED }));

  const posts = POSTS.map((p) => ({
    url: abs(`/blog/${p.slug}`),
    lastModified: p.updated || p.date,
  }));
  return [...pages, ...posts];
}
