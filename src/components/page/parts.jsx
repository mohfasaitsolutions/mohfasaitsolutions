import Link from 'next/link';
import { FiArrowUpRight, FiCheck, FiPlus } from 'react-icons/fi';
import { attribution } from '@/content/work';
import { faqPage } from '@/lib/schema';
import { Reveal } from '../motion';
import JsonLd from './JsonLd';

export const H2 =
  'font-display text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.08] tracking-display text-ink';

export function Section({ children, className = '', tone = 'bg-canvas', ...rest }) {
  return (
    <section className={`relative py-14 md:py-28 ${tone}`} {...rest}>
      <div className={`mx-auto max-w-[88rem] px-6 md:px-12 ${className}`}>{children}</div>
    </section>
  );
}

/* Native <details>, so answers are in the HTML and work without JavaScript. */
export function Faq({ items, title = 'Questions people ask first', tone = 'bg-canvas-deep' }) {
  return (
    <Section tone={tone} className="grid grid-cols-1 gap-x-16 gap-y-7 md:gap-y-10 lg:grid-cols-12">
      <JsonLd graph={[faqPage(items)]} />
      <h2 className={`${H2} lg:col-span-4`}>{title}</h2>
      <div className="space-y-3 lg:col-span-8">
        {items.map(({ q, a }, i) => (
          <details key={q} open={i === 0} className="group rounded-card bg-paper">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-5 py-4 text-base md:py-5 font-semibold text-ink transition-colors hover:text-copper md:px-8 md:text-lg [&::-webkit-details-marker]:hidden">
              {q}
              <FiPlus className="h-5 w-5 flex-shrink-0 text-copper transition-transform duration-400 ease-expo group-open:rotate-45" />
            </summary>
            <p className="measure-body px-5 pb-6 md:pb-7 text-base leading-relaxed text-ink-muted md:px-8">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function CheckList({ items, className = '' }) {
  return (
    <ul className={`space-y-4 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-4 text-base leading-relaxed text-ink md:text-lg">
          <FiCheck className="mt-1.5 h-4 w-4 flex-shrink-0 text-copper" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* Large linked rows. Used for services wherever another page points at them. */
export function ServiceRows({ services }) {
  return (
    <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
      {services.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/services/${s.slug}`}
            className="group flex h-full items-start justify-between gap-6 rounded-card bg-paper p-5 transition-colors duration-500 ease-expo hover:bg-espresso md:p-8"
          >
            <span>
              <span className="block font-display text-xl leading-tight md:text-2xl tracking-display text-ink transition-colors duration-500 group-hover:text-paper">
                {s.name}
              </span>
              <span className="mt-1.5 block text-sm md:mt-2.5 leading-relaxed text-ink-muted transition-colors duration-500 group-hover:text-paper/75">
                {s.lede}
              </span>
            </span>
            <FiArrowUpRight className="h-5 w-5 flex-shrink-0 text-copper transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-copper-lift" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* A client's own words, linking to the case study. */
export function ProofPanel({ work }) {
  return (
    <Reveal>
      <div className="rounded-panel bg-espresso p-6 text-paper md:p-14">
        <p className="max-w-[26ch] font-display text-[clamp(1.6rem,3vw,2.7rem)] leading-[1.15] tracking-display md:max-w-[34ch]">
          &ldquo;{work.lead}&rdquo;
        </p>
        <div className="mt-6 flex flex-wrap items-end md:mt-9 justify-between gap-6">
          <p className="text-sm">
            <span className="block font-semibold">{work.project}</span>
            <span className="mt-1 block text-paper/70">{attribution(work)}</span>
          </p>
          <Link
            href={`/work/${work.slug}`}
            className="border-b border-paper/30 pb-1 text-sm font-semibold transition-colors duration-500 hover:border-copper-lift hover:text-copper-lift"
          >
            Read the case study
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
