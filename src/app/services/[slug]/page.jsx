import RichText from '@/components/page/RichText';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/page/PageHero';
import JsonLd from '@/components/page/JsonLd';
import { CheckList, Faq, H2, ProofPanel, Section, ServiceRows } from '@/components/page/parts';
import { Reveal } from '@/components/motion';
import CTA from '@/components/sections/CTA';
import ConsultButton from '@/components/ui/ConsultButton';
import { LOCATIONS } from '@/content/locations';
import { POSTS } from '@/content/posts';
import { SERVICES, getService } from '@/content/services';
import { getWork } from '@/content/work';
import { serviceSchema } from '@/lib/schema';
import { pageMeta } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMeta({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    ogImage: false,
  });
}

export default async function ServicePage({ params }) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  const proof = service.work.map(getWork);
  const reading = POSTS.filter((p) => p.service === service.slug);

  return (
    <>
      <JsonLd
        graph={[serviceSchema({ name: service.name, description: service.description, path })]}
      />
      <PageHero
        crumbs={[
          { name: 'Services', href: '/services' },
          { name: service.name, href: path },
        ]}
        title={service.h1}
        lede={service.lede}
        aside={
          <div className="rounded-panel bg-espresso p-6 text-paper md:p-10">
            <h2 className="text-sm font-semibold text-paper/70">What we build</h2>
            <ul className="mt-5 space-y-3 font-display text-xl leading-snug tracking-display md:text-2xl">
              {service.builds.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        }
      >
        <ConsultButton />
      </PageHero>

      <Section tone="bg-canvas-deep" className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-12">
        <h2 className={`${H2} lg:col-span-5`}>{service.signsTitle}</h2>
        <CheckList items={service.signs} className="lg:col-span-7 lg:pt-2" />
      </Section>

      <Section>
        <h2 className={H2}>What you get</h2>
        <div className="mt-8 grid grid-cols-1 gap-px md:mt-12 overflow-hidden rounded-card border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((d) => (
            <div key={d.title} className="bg-paper p-5 md:p-9">
              <h3 className="font-display text-xl leading-tight tracking-display text-ink md:text-2xl">{d.title}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-ink-muted md:mt-3">{d.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="!pt-0">
        <Reveal className="max-w-[60rem]">
          <h2 className={H2}>{service.approachTitle}</h2>
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink-muted">
            {service.approach.map((p) => (
              <p key={p}>
                <RichText text={p} />
              </p>
            ))}
          </div>
        </Reveal>
        {proof.length > 0 && (
          <div className="mt-10 space-y-4 md:mt-16">
            {proof.map((w) => (
              <ProofPanel key={w.slug} work={w} />
            ))}
          </div>
        )}
      </Section>

      <Faq items={service.faqs} />

      <Section>
        <h2 className={H2}>Often combined with</h2>
        <div className="mt-10">
          <ServiceRows services={[...service.related.map(getService)]} />
        </div>
        <p className="mt-12 max-w-[68ch] text-base leading-relaxed text-ink-muted">
          We offer this service to companies in{' '}
          {LOCATIONS.map((l, i) => (
            <span key={l.slug}>
              {i > 0 && (i === LOCATIONS.length - 1 ? ' and ' : ', ')}
              <Link href={`/locations/${l.slug}`} className="font-semibold text-copper underline underline-offset-4">
                {l.slug === 'usa' ? 'the USA' : l.name}
              </Link>
            </span>
          ))}
          .
          {reading.length > 0 && (
            <>
              {' '}
              Related reading:{' '}
              {reading.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && ', '}
                  <Link href={`/blog/${p.slug}`} className="font-semibold text-copper underline underline-offset-4">
                    {p.title}
                  </Link>
                </span>
              ))}
            </>
          )}
        </p>
      </Section>
      <CTA />
    </>
  );
}
