'use client';

import { useRef } from 'react';
import { FiTrendingUp, FiMaximize2, FiCpu, FiHeadphones, FiEye, FiCheckSquare } from 'react-icons/fi';
import SpotlightCard from '../ui/SpotlightCard';
import { MaskText, Reveal, Stagger, StaggerItem, RuleDraw, useCycle } from '../motion';

/* ==========================================================================
   WHY MOHFASA — gapless asymmetric bento.

   No photography. Every pillar here is an abstraction (there is no honest
   photograph of "transparent process"), so imagery could only ever be
   decoration — and decoration is exactly what undermines a page selling
   engineering craft. Weight comes from composition instead: 7/5, 5/7, 6/6
   spans on a single hairline, one inverted cell as the focal anchor, and a
   warm cursor-tracked wash that gives the grid life on hover.
   ========================================================================== */

const PILLARS = [
  {
    icon: FiTrendingUp,
    title: 'Business-first approach',
    desc: 'We prioritise bottom-line ROI, revenue growth and operational efficiency over technical fluff.',
    tag: 'ROI-led scoping',
    span: 'lg:col-span-7',
  },
  {
    icon: FiMaximize2,
    title: 'Scalable architecture',
    desc: 'Engineered with modular, micro-service architectures to absorb 100x traffic spikes without a rewrite.',
    tag: 'Micro-service architecture',
    span: 'lg:col-span-5',
  },
  {
    icon: FiCpu,
    title: 'AI-driven innovation',
    desc: 'Custom AI agents that automate manual administrative work and clear workflow bottlenecks.',
    tag: 'Purpose-built agents',
    span: 'lg:col-span-5',
    invert: true,
  },
  {
    icon: FiHeadphones,
    title: 'Reliable support',
    desc: 'Round-the-clock system monitoring, proactive security patching and dedicated senior developer assistance.',
    tag: '24/7 monitoring',
    span: 'lg:col-span-7',
  },
  {
    icon: FiEye,
    title: 'Transparent process',
    desc: 'Full visibility through regular milestone demos, clear documentation and predictable timelines.',
    tag: 'Bi-weekly demos',
    span: 'lg:col-span-6',
  },
  {
    icon: FiCheckSquare,
    title: 'Long-term partnership',
    desc: 'We do not just ship code. We stay on as your strategic technology team as the business expands.',
    tag: 'Retained engineering',
    span: 'lg:col-span-6',
  },
];

export default function WhyChooseUs() {
  const gridRef = useRef(null);
  const lit = useCycle(gridRef, PILLARS.length, 2400);

  return (
    <section
      id="solutions"
      aria-label="Why choose Mohfasa IT Solutions"
      className="relative bg-canvas py-chapter-sm md:py-chapter"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <RuleDraw className="mb-20" />

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow eyebrow-rule mb-9">Why Mohfasa</p>
            <MaskText
              as="h2"
              lines={[
                <>Built for high-growth,</>,
                <>
                  <em className="italic text-copper">forward-thinking</em> teams.
                </>,
              ]}
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1] tracking-display text-ink"
            />
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted md:text-base">
              We bridge the gap between complex software engineering and tangible business
              outcomes.
            </p>
          </Reveal>
        </div>

        {/* Gapless bento: one hairline between cells, no gutters. */}
        <div ref={gridRef}>
        <Stagger
          className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-rule bg-rule lg:grid-cols-12"
          stagger={0.08}
        >
          {PILLARS.map(({ icon: Icon, title, desc, tag, span, invert }, i) => (
            <StaggerItem key={title} className={`${span} h-full`}>
              <SpotlightCard
                autoLit={i === lit}
                className={`h-full ${invert ? 'bg-espresso' : 'bg-paper'}`}
                spotlightColor={
                  invert ? 'rgba(184, 94, 51, 0.38)' : 'rgba(156, 74, 36, 0.17)'
                }
              >
                <div className="flex h-full flex-col p-9 md:p-11">
                  <Icon
                    className={`h-8 w-8 ${invert ? 'text-copper-lift' : 'text-copper'}`}
                  />

                  <h3
                    className={`mt-9 font-display text-[clamp(1.5rem,2.1vw,1.9rem)] leading-[1.1] tracking-display ${
                      invert ? 'text-paper' : 'text-ink'
                    }`}
                  >
                    {title}
                  </h3>

                  <p
                    className={`measure-body mt-4 text-sm leading-relaxed ${
                      invert ? 'text-paper/65' : 'text-ink-muted'
                    }`}
                  >
                    {desc}
                  </p>

                  <p
                    className={`mt-auto pt-10 font-mono text-[11px] uppercase tracking-[0.14em] ${
                      invert ? 'text-paper/45' : 'text-ink-faint'
                    }`}
                  >
                    {tag}
                  </p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
        </div>
      </div>
    </section>
  );
}
