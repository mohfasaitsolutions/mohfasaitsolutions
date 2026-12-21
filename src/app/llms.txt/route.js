import { LOCATIONS } from '@/content/locations';
import { POSTS } from '@/content/posts';
import { SERVICES } from '@/content/services';
import { WORK } from '@/content/work';
import { abs, organization } from '@/lib/schema';
import { SITE } from '@/lib/site';

/* A plain map of the site for AI assistants (llmstxt.org), built from the
   same content files as the pages, so it never drifts from them. */
export const dynamic = 'force-static';

const line = (title, path, description) => `- [${title}](${abs(path)}): ${description}`;

export function GET() {
  const text = `# ${SITE.name}

> ${organization.description}

Contact: ${SITE.email}, ${SITE.phone} (also WhatsApp). Working hours: Monday to Friday 09:00 to 18:00, Saturday 10:00 to 15:00, India time.

## Services

${SERVICES.map((s) => line(s.name, `/services/${s.slug}`, s.description)).join('\n')}

## Markets we serve

${LOCATIONS.map((l) => line(l.title, `/locations/${l.slug}`, l.description)).join('\n')}

## Case studies

${WORK.map((w) => line(w.title, `/work/${w.slug}`, w.description)).join('\n')}

## Guides

${POSTS.map((p) => line(p.title, `/blog/${p.slug}`, p.description)).join('\n')}

## Company

${line('About', '/about', 'Who we are and how we work.')}
${line('Contact', '/contact', 'Ask for a quote or a free consultation.')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
