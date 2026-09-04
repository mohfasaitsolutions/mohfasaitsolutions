import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiServer, FiActivity, FiGlobe, FiDatabase } from 'react-icons/fi';
import { MaskText, Reveal, RuleDraw, useIsWide } from '../motion';

const PROJECTS = [
  {
    title: 'Restaurant Management Platform',
    category: 'Hospitality Tech',
    problem: 'High order latency during peak hours was causing inventory mismatches.',
    solution: 'Real-time kitchen display system, online ordering portal and automated inventory sync.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'TailwindCSS'],
    result: '70% faster kitchen dispatch, +35% online sales',
    icon: FiActivity,
    stat: '120k+ orders processed',
  },
  {
    title: 'Healthcare Management System',
    category: 'Medical Tech',
    problem: 'Fragmented patient records and inefficient appointment scheduling.',
    solution: 'HIPAA-compliant EHR database, patient portal, SMS reminders and telehealth video.',
    tech: ['Next.js', 'NestJS', 'Docker', 'AWS'],
    result: '95% no-show reduction, zero security breaches',
    icon: FiServer,
    stat: '50k+ active patients',
  },
  {
    title: 'Enterprise Business ERP',
    category: 'Manufacturing & Retail',
    problem: 'Unsynchronised multi-warehouse inventory was delaying orders.',
    solution: 'Unified ERP dashboard managing procurement, logistics, billing and workforce schedules.',
    tech: ['TypeScript', 'FastAPI', 'Redis', 'TailwindCSS'],
    result: '$450k annual cost savings, 99.9% inventory accuracy',
    icon: FiDatabase,
    stat: '8 warehouses connected',
  },
  {
    title: 'NGO Donor & Operations CRM',
    category: 'Non-Profit Platform',
    problem: 'Manual donation tracking with no automated campaign reporting.',
    solution: 'Automated recurring donor billing, impact report generator and volunteer management.',
    tech: ['React', 'Laravel', 'PostgreSQL', 'Stripe API'],
    result: '3x increase in recurring giving, tax reporting fully automated',
    icon: FiGlobe,
    stat: '$2.5M+ raised',
  },
  {
    title: 'High-Conversion Corporate Website',
    category: 'Enterprise Web',
    problem: 'A slow legacy site with poor mobile conversion and weak organic rankings.',
    solution: 'Headless CMS build with sub-second page loads, SEO rebuild and interactive product demos.',
    tech: ['Vite', 'TailwindCSS', 'OpenAI'],
    result: '98/100 Lighthouse performance, 4x inbound leads',
    icon: FiGlobe,
    stat: 'Sub-300ms first paint',
  },
  {
    title: 'AI Customer Support Agent',
    category: 'AI & Automation',
    problem: 'An overwhelmed support team with an 18-hour average response time.',
    solution: 'Fine-tuned RAG agent that instantly answers 85% of tier-one support tickets.',
    tech: ['Python', 'FastAPI', 'Claude API', 'OpenAI'],
    result: 'Sub-5-second resolution, 85% ticket automation',
    icon: FiActivity,
    stat: '24/7, zero human overhead',
  },
];

/* --------------------------------------------------------------------------
   StackCard — a spacer sets the scroll budget while the card inside stays
   stuck. As the next card climbs over it, this one recedes: it scales down
   and desaturates toward the canvas, so the stack reads as physical depth
   rather than as cards simply covering each other.
   -------------------------------------------------------------------------- */
function StackCard({ project, index, total, stacked, onOpenConsultation }) {
  const wrapRef = useRef(null);
  const Icon = project.icon;

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start start', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const dim = useTransform(scrollYProgress, [0.35, 1], [0, 0.45]);

  const card = (
    <article className="relative overflow-hidden rounded-panel border border-rule bg-paper shadow-lift">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: the narrative */}
        <div className="p-9 md:p-12 lg:col-span-7">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-ink-faint">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="h-px w-8 bg-copper" />
            <span className="eyebrow">{project.category}</span>
          </div>

          <h3 className="mt-8 font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05] tracking-display text-ink">
            {project.title}
          </h3>

          <dl className="mt-9 space-y-6 border-t border-rule pt-8">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                Challenge
              </dt>
              <dd className="measure-body mt-2 text-sm leading-relaxed text-ink-muted">
                {project.problem}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                Solution
              </dt>
              <dd className="measure-body mt-2 text-sm leading-relaxed text-ink-muted">
                {project.solution}
              </dd>
            </div>
          </dl>

          <ul className="mt-9 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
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
        <div className="flex flex-col justify-between bg-espresso p-9 text-paper md:p-12 lg:col-span-5">
          <div>
            <Icon className="h-7 w-7 text-paper/45" />
            <p className="mt-9 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45">
              Outcome
            </p>
            <p className="mt-4 font-display text-[clamp(1.5rem,2.3vw,2.1rem)] leading-[1.15] tracking-display text-paper">
              {project.result}
            </p>
          </div>

          <div className="mt-12">
            <p className="font-mono text-[11px] text-paper/45">{project.stat}</p>
            <button
              onClick={onOpenConsultation}
              className="group mt-6 inline-flex items-center gap-2.5 border-b border-paper/25 pb-1.5 text-sm font-semibold text-paper transition-colors duration-500 ease-expo hover:border-copper hover:text-copper"
            >
              <span>Request a similar build</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );

  if (!stacked) {
    return (
      <Reveal className="mb-6" delay={0.04}>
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

export default function FeaturedWork({ onOpenConsultation }) {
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
        <RuleDraw className="mb-20" />

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow eyebrow-rule mb-9">Featured case studies</p>
            <MaskText
              as="h2"
              lines={[
                <>Proven solutions,</>,
                <>
                  <em className="italic text-copper">real</em> measured impact.
                </>,
              ]}
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1] tracking-display text-ink"
            />
          </div>
          <Reveal delay={0.12}>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted md:text-base">
              How custom engineering changed operational efficiency across six very different
              industries.
            </p>
          </Reveal>
        </div>

        <div className={stacked ? 'mt-16' : 'mt-16'}>
          {PROJECTS.map((project, i) => (
            <StackCard
              key={project.title}
              project={project}
              index={i}
              total={PROJECTS.length}
              stacked={stacked}
              onOpenConsultation={onOpenConsultation}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
