'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { WORK, attribution } from '@/content/work';
import { MaskText, Reveal, RuleDraw, useIsWide, useReducedMotion } from '../motion';

/* --------------------------------------------------------------------------
   StackCard — a spacer sets the scroll budget while the card inside stays
   stuck. As the next card climbs over it, this one recedes: it scales down
   and desaturates toward the canvas, so the stack reads as physical depth
   rather than as cards simply covering each other.
   -------------------------------------------------------------------------- */
function StackCard({ project, index, stacked }) {
  const wrapRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const dim = useTransform(scrollYProgress, [0.35, 1], [0, 0.45]);

  const card = (
    <article className="relative h-full overflow-hidden rounded-panel border border-rule bg-paper shadow-lift">
      <div className="flex h-full flex-col lg:grid lg:grid-cols-12">
        {/* Left: the narrative */}
        <div className="p-6 md:p-12 lg:col-span-7">
          <div className="flex items-center gap-4">
            <span className="hidden h-px w-8 bg-copper md:block" />
            <span className="text-sm font-semibold text-ink-muted">{attribution(project)}</span>
          </div>

          <h3 className="mt-3 font-display text-[clamp(1.65rem,3.4vw,3rem)] md:mt-8 leading-[1.05] tracking-display text-ink">
            {project.project}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-ink-muted md:hidden">{project.summary}</p>

          <dl className="mt-9 hidden space-y-6 border-t border-rule pt-8 md:block">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                Challenge
              </dt>
              <dd className="measure-body mt-2 text-sm leading-relaxed text-ink-muted">
                {project.challenge}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                Solution
              </dt>
              <dd className="measure-body mt-2 text-sm leading-relaxed text-ink-muted">
                {project.built}
              </dd>
            </div>
          </dl>

          <ul className="mt-9 hidden flex-wrap gap-1.5 md:flex">
            {project.tags.map((t) => (
              <li
                key={t}
                className="rounded-chip border border-rule-soft bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-ink-soft"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: the outcome, on the inverse ground */}
        <div className="flex flex-1 flex-col justify-between bg-espresso p-6 text-paper md:p-12 lg:col-span-5">
          <div>
            <p className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45 md:block">
              Outcome
            </p>
            <p className="font-display text-[clamp(1.2rem,1.9vw,1.8rem)] leading-[1.3] md:mt-4 md:leading-[1.25] tracking-display text-paper">
              {project.outcome}
            </p>
          </div>

          <div className="mt-6 md:mt-12">
            <Link
              href={`/work/${project.slug}`}
              className="group inline-flex items-center gap-2.5 border-b border-paper/25 pb-1.5 text-sm font-semibold text-paper transition-colors duration-500 ease-expo hover:border-copper-lift hover:text-copper-lift"
            >
              <span>Read the case study</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );

  if (!stacked) {
    return (
      <Reveal className="md:mb-6" delay={0.04}>
        {card}
      </Reveal>
    );
  }

  return (
    <div ref={wrapRef} className="h-[78vh]">
      <div
        className="sticky"
        style={{ top: `calc(7rem + ${index * 1.1}rem)` }}
      >
        <motion.div style={{ scale, transformOrigin: '50% 0%' }} className="relative">
          {card}
          {/* Recede veil: the covered card sinks toward the canvas colour. */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-panel bg-canvas"
            style={{ opacity: dim }}
          />
        </motion.div>
      </div>
    </div>
  );
}

/* ==========================================================================
   FEATURED WORK — stacking case studies.
   ========================================================================== */

export default function FeaturedWork() {
  const reduced = useReducedMotion();
  const isWide = useIsWide();
  const stacked = isWide && !reduced;

  return (
    <section
      id="portfolio"
      aria-label="Featured case studies by Mohfasa IT Solutions"
      className="relative bg-canvas py-chapter-sm md:py-chapter"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <RuleDraw className="mb-10 md:mb-20" />

        <div className="flex flex-col justify-between gap-4 md:gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow eyebrow-rule mb-9">Featured case studies</p>
            <MaskText
              as="h2"
              lines={[
                <>Work our clients</>,
                <>
                  <em className="italic text-copper">rely on.</em>
                </>,
              ]}
              className="font-display text-[clamp(2rem,5vw,4.5rem)] font-normal leading-[1] tracking-display text-ink"
            />
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-base leading-relaxed text-ink-muted">
              Four projects for clients in Australia, Germany and India, described in their own
              terms.
            </p>
          </Reveal>
        </div>

        <div className="swipe-rail mt-8 md:mt-16">
          {WORK.map((project, i) => (
            <StackCard
              key={`${project.slug}-${stacked}`}
              project={project}
              index={i}
              stacked={stacked}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
