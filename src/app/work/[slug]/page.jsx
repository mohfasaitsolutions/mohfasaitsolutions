import { notFound } from 'next/navigation';
import PageHero from '@/components/page/PageHero';
import { H2, Section, ServiceRows } from '@/components/page/parts';
import CTA from '@/components/sections/CTA';
import { getService } from '@/content/services';
import { WORK, attribution, getWork } from '@/content/work';
import { pageMeta } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => WORK.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const work = getWork((await params).slug);
  if (!work) return {};
  return pageMeta({ title: work.title, description: work.description, path: `/work/${work.slug}`, ogImage: false });
}

export default async function CaseStudyPage({ params }) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  return (
    <>
      <PageHero
        crumbs={[
          { name: 'Work', href: '/work' },
          { name: work.project, href: `/work/${work.slug}` },
        ]}
        title={work.h1}
        lede={work.summary}
      />

      <Section className="!pt-0 grid grid-cols-1 gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          {[
            ['The challenge', work.challenge],
            ['What we built', work.built],
            ['The outcome', work.outcome],
          ].map(([title, text]) => (
            <div key={title}>
              <h2 className="font-display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-tight tracking-display text-ink">
                {title}
              </h2>
              <p className="mt-4 max-w-[62ch] text-lg leading-relaxed text-ink-muted">{text}</p>
            </div>
          ))}
        </div>
        <dl className="space-y-7 self-start rounded-card bg-canvas-deep p-8 lg:col-span-4">
          <div>
            <dt className="text-sm font-semibold text-ink-muted">Client</dt>
            <dd className="mt-1 text-lg text-ink">{attribution(work)}</dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-ink-muted">Project</dt>
            <dd className="mt-1 text-lg text-ink">{work.project}</dd>
          </div>
          {work.tags.length > 0 && (
            <div>
              <dt className="text-sm font-semibold text-ink-muted">Key contributions</dt>
              <dd className="mt-3 flex flex-wrap gap-1.5">
                {work.tags.map((t) => (
                  <span key={t} className="rounded-chip bg-paper px-2.5 py-1.5 text-sm text-ink">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
          )}
        </dl>
      </Section>

      <Section className="!pt-0">
        <figure className="rounded-panel bg-espresso p-8 text-paper md:p-14">
          <blockquote>
            <p className="max-w-[34ch] font-display text-[clamp(1.6rem,3vw,2.7rem)] leading-[1.15] tracking-display">
              &ldquo;{work.lead}
            </p>
            <p className="mt-7 max-w-[70ch] text-base leading-relaxed text-paper/75 md:text-lg md:leading-relaxed">
              {work.body}&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-8 text-sm font-semibold">{attribution(work)}</figcaption>
        </figure>
      </Section>

      <Section tone="bg-canvas-deep">
        <h2 className={H2}>Services behind this project</h2>
        <div className="mt-10">
          <ServiceRows services={work.services.map(getService)} />
        </div>
      </Section>
      <CTA />
    </>
  );
}
