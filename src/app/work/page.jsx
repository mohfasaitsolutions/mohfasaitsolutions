import Link from 'next/link';
import PageHero from '@/components/page/PageHero';
import { Section } from '@/components/page/parts';
import CTA from '@/components/sections/CTA';
import { WORK, attribution } from '@/content/work';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Our Work and Case Studies',
  description:
    'Case studies from Mohfasa: a cashback platform in Australia, an AI voice trading agent in Germany, a hotel booking site in India and a fashion store.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Work', href: '/work' }]}
        title="Projects our clients are happy to talk about."
        lede="Some clients have asked us to keep their names private. The projects and the words are theirs."
      />
      <Section className="!pt-0">
        <ul className="space-y-4">
          {WORK.map((w, i) => (
            <li key={w.slug}>
              <Link
                href={`/work/${w.slug}`}
                className={`group grid grid-cols-1 gap-x-12 gap-y-6 rounded-panel p-8 transition-colors duration-500 ease-expo md:p-12 lg:grid-cols-12 ${
                  i % 2 ? 'bg-canvas-deep hover:bg-paper' : 'bg-espresso text-paper hover:bg-espresso-2'
                }`}
              >
                <h2 className="font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.06] tracking-display lg:col-span-7">
                  {w.project}
                </h2>
                <div className="lg:col-span-5">
                  <p className={`text-sm font-semibold ${i % 2 ? 'text-ink-muted' : 'text-paper/70'}`}>
                    {attribution(w)}
                  </p>
                  <p className="mt-3 text-lg leading-relaxed">{w.summary}</p>
                  <span className="mt-6 inline-block border-b border-current pb-1 text-sm font-semibold">
                    Read the case study
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <CTA />
    </>
  );
}
