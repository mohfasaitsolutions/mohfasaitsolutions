import Link from 'next/link';
import JsonLd from '@/components/page/JsonLd';
import PageHero from '@/components/page/PageHero';
import { Section } from '@/components/page/parts';
import CTA from '@/components/sections/CTA';
import { POSTS, readingMinutes } from '@/content/posts';
import { abs } from '@/lib/schema';
import { SITE, pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Blog: Software, AI and Choosing Partners',
  description:
    'Plain guides on software cost, AI automation, apps, e-commerce, CRM, ERP, cloud and SEO for businesses in India, Dubai, the UK and the USA.',
  path: '/blog',
});

export default function BlogPage() {
  const [first, ...rest] = POSTS;
  const blog = {
    '@type': 'Blog',
    '@id': `${abs('/blog')}#blog`,
    name: `${SITE.name} guides`,
    url: abs('/blog'),
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: 'en',
    blogPost: POSTS.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: abs(`/blog/${p.slug}`),
      datePublished: p.date,
      dateModified: p.updated || p.date,
    })),
  };
  return (
    <>
      <JsonLd graph={[blog]} />
      <PageHero
        crumbs={[{ name: 'Blog', href: '/blog' }]}
        title="Plain answers to software questions."
        lede="What we tell clients before they spend money, written down."
      />
      <Section className="!pt-0">
        <Link
          href={`/blog/${first.slug}`}
          className="block rounded-panel bg-espresso p-8 text-paper transition-colors duration-500 hover:bg-espresso-2 md:p-14"
        >
          <h2 className="max-w-[20ch] font-display text-[clamp(2rem,4.4vw,4rem)] leading-[1.04] tracking-display">
            {first.title}
          </h2>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-paper/75">{first.description}</p>
          <p className="mt-8 text-sm font-semibold">{readingMinutes(first)} minute read</p>
        </Link>
        <ul className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="flex h-full flex-col rounded-panel bg-canvas-deep p-8 transition-colors duration-500 hover:bg-paper md:p-10"
              >
                <h2 className="font-display text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.12] tracking-display text-ink">
                  {p.title}
                </h2>
                <p className="mb-8 mt-4 text-base leading-relaxed text-ink-muted">{p.description}</p>
                <p className="mt-auto text-sm font-semibold text-ink">{readingMinutes(p)} minute read</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CTA />
    </>
  );
}
