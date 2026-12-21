import { POSTS } from '@/content/posts';
import { abs } from '@/lib/schema';
import { SITE } from '@/lib/site';
import { escapeXml } from '@/lib/text';

// Built once at deploy time: the feed only changes when posts.js does.
export const dynamic = 'force-static';

const rfc822 = (date) => new Date(`${date}T00:00:00Z`).toUTCString();

export function GET() {
  const items = POSTS.map(
    (p) => `    <item>
      <title>${escapeXml(p.title)}</title>
      <link>${abs(`/blog/${p.slug}`)}</link>
      <guid isPermaLink="true">${abs(`/blog/${p.slug}`)}</guid>
      <description>${escapeXml(p.description)}</description>
      <pubDate>${rfc822(p.date)}</pubDate>
    </item>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)} guides</title>
    <link>${abs('/blog')}</link>
    <atom:link href="${abs('/feed.xml')}" rel="self" type="application/rss+xml" />
    <description>Plain-language guides on custom software, AI automation, apps, e-commerce, CRM and ERP.</description>
    <language>en</language>
    <lastBuildDate>${rfc822(POSTS[0].updated || POSTS[0].date)}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
