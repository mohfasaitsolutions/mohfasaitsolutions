import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/page/PageHero';
import JsonLd from '@/components/page/JsonLd';
import { Faq, H2, Section, ServiceRows } from '@/components/page/parts';
import CTA from '@/components/sections/CTA';
import RichText from '@/components/page/RichText';
import { POSTS, getPost, readingMinutes, relatedPosts } from '@/content/posts';
import { getLocation } from '@/content/locations';
import { getService } from '@/content/services';
import { articleSchema } from '@/lib/schema';
import { SITE, pageMeta } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMeta({
    title: post.seoTitle || post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: 'article',
    ogImage: false,
    publishedTime: post.date,
    modifiedTime: post.updated || post.date,
  });
}

const formatDate = (date) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

const anchor = (heading) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export default async function PostPage({ params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const location = post.location ? getLocation(post.location) : null;
  const others = relatedPosts(post);

  return (
    <>
      <JsonLd graph={[articleSchema(post)]} />
      <article>
        <PageHero
          crumbs={[
            { name: 'Blog', href: '/blog' },
            { name: post.title, href: `/blog/${post.slug}` },
          ]}
          title={post.title}
          lede={post.intro}
        >
          <p className="text-sm text-ink-muted">
            By {SITE.name}, <time dateTime={post.date}>{formatDate(post.date)}</time>.{' '}
            {post.updated && post.updated !== post.date && (
              <>
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>.{' '}
              </>
            )}
            {readingMinutes(post)} minute read.
          </p>
        </PageHero>

        <Section className="!pt-0 grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
          <nav aria-label="In this article" className="self-start lg:sticky lg:top-28 lg:col-span-4">
            <h2 className="text-sm font-semibold text-ink">In this article</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-snug text-ink-muted">
              {post.sections.map((s) => (
                <li key={s.h}>
                  <a href={`#${anchor(s.h)}`} className="transition-colors hover:text-copper">
                    {s.h}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-12 lg:col-span-8">
            {post.sections.map((s) => (
              <section key={s.h} id={anchor(s.h)} className="scroll-mt-28">
                <h2 className="font-display text-[clamp(1.6rem,2.5vw,2.2rem)] leading-[1.15] tracking-display text-ink">
                  {s.h}
                </h2>
                <div className="mt-4 max-w-[65ch] space-y-4 text-lg leading-relaxed text-ink-muted">
                  {s.p?.map((p) => (
                    <p key={p}>
                      <RichText text={p} />
                    </p>
                  ))}
                  {s.list && (
                    <ul className="list-disc space-y-2.5 pl-5 marker:text-copper">
                      {s.list.map((item) => (
                        <li key={item}>
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </Section>
      </article>

      {post.faqs?.length > 0 && <Faq items={post.faqs} title="Common questions" tone="bg-canvas" />}

      <Section tone="bg-canvas-deep" className="grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className={H2}>More guides</h2>
          <ul className="mt-7 space-y-4 text-lg leading-snug">
            {others.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} className="text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-copper">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="[&_ul]:!grid-cols-1 lg:col-span-7">
          <h2 className={H2}>How we can help</h2>
          <div className="mt-7">
            <ServiceRows services={[getService(post.service)]} />
          </div>
          {location && (
            <p className="mt-7 text-lg">
              <Link
                href={`/locations/${location.slug}`}
                className="text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-copper"
              >
                How we work with clients in {location.name}
              </Link>
            </p>
          )}
        </div>
      </Section>
      <CTA />
    </>
  );
}
