import RichText from '@/components/page/RichText';
import { notFound } from 'next/navigation';
import PageHero from '@/components/page/PageHero';
import JsonLd from '@/components/page/JsonLd';
import { Faq, H2, Section, ServiceRows } from '@/components/page/parts';
import CTA from '@/components/sections/CTA';
import Link from 'next/link';
import ConsultButton from '@/components/ui/ConsultButton';
import { LOCATIONS, getLocation } from '@/content/locations';
import { getPost } from '@/content/posts';
import { getService } from '@/content/services';
import { serviceSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => LOCATIONS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const location = getLocation((await params).slug);
  if (!location) return {};
  return pageMeta({
    title: location.title,
    description: location.description,
    path: `/locations/${location.slug}`,
    ogImage: false,
  });
}

export default async function LocationPage({ params }) {
  const location = getLocation((await params).slug);
  if (!location) notFound();
  const path = `/locations/${location.slug}`;

  return (
    <>
      <JsonLd
        graph={[
          serviceSchema({
            name: 'Custom software development',
            description: location.description,
            path,
            areaServed: location.area,
          }),
        ]}
      />
      <PageHero crumbs={[{ name: location.name, href: path }]} title={location.h1} lede={location.lede}>
        <ConsultButton />
      </PageHero>

      <Section tone="bg-espresso" className="!max-w-[88rem]">
        <dl className="grid grid-cols-1 gap-x-12 gap-y-6 text-paper md:gap-y-9 md:grid-cols-3">
          {location.facts.map((f) => (
            <div key={f.term}>
              <dt className="font-display text-2xl leading-tight tracking-display">{f.term}</dt>
              <dd className="mt-1.5 text-base leading-relaxed text-paper/75 md:mt-3">{f.text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <div className="space-y-10 md:space-y-20">
          {location.sections.map((s) => (
            <div key={s.h} className="grid grid-cols-1 gap-x-16 gap-y-3 md:gap-y-5 lg:grid-cols-12">
              <h2 className="font-display text-[clamp(1.8rem,2.8vw,2.6rem)] leading-[1.1] tracking-display text-ink lg:col-span-5">
                {s.h}
              </h2>
              <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-ink-muted lg:col-span-7">
                {s.p.map((p) => (
                  <p key={p}>
                    <RichText text={p} />
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <h2 className={H2}>Where most projects begin</h2>
        <div className="mt-10">
          <ServiceRows services={location.services.map(getService)} />
        </div>
      </Section>

      {location.posts?.length > 0 && (
        <Section tone="bg-canvas-deep">
          <h2 className={H2}>Guides for {location.name} clients</h2>
          <ul className="mt-8 grid grid-cols-1 gap-x-12 gap-y-7 md:grid-cols-3">
            {location.posts.map(getPost).filter(Boolean).map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <span className="font-display text-xl leading-snug tracking-display text-ink underline decoration-rule-strong underline-offset-4 transition-colors group-hover:text-copper">
                    {post.title}
                  </span>
                  <span className="mt-2 block text-base leading-relaxed text-ink-muted">{post.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Faq items={location.faqs} />
      <CTA />
    </>
  );
}
