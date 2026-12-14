'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import { MaskText, Reveal, Stagger, StaggerItem, RuleDraw, EASE_EXPO, useIsWide, useReducedMotion } from '../motion';

const STEPS = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Understanding your business goals',
    desc: 'We analyse your operational workflows, identify the pain points that cost you money, and define the exact key performance indicators the build will move.',
  },
  {
    step: '02',
    title: 'Strategise',
    subtitle: 'Planning the right technology solution',
    desc: 'Architecting system specs, tech stack selection, database schemas and UX wireframes designed from the outset to scale.',
  },
  {
    step: '03',
    title: 'Build',
    subtitle: 'Designing and developing your product',
    desc: 'Agile development with bi-weekly sprint demos, clean code practices, security audits and continuous integration throughout.',
  },
  {
    step: '04',
    title: 'Launch',
    subtitle: 'Testing, deployment and optimisation',
    desc: 'Rigorous QA and stress testing, seamless server deployment with zero downtime, and hands-on training for your team.',
  },
  {
    step: '05',
    title: 'Scale',
    subtitle: 'Continuous improvement and support',
    desc: 'Ongoing performance tuning, feature expansion, cloud monitoring and dedicated 24/7 technical support.',
  },
];

/* ==========================================================================
   PROCESS — pinned sequence.

   The section pins and the five stages advance under scroll: the stage
   numeral swaps in behind a clip, the copy crossfades, and a segmented rail
   fills to mark position. This is the one place on the page where the reader
   is deliberately slowed down, because the methodology is the sales argument.

   Narrow viewports and reduced-motion get the full list, all stages visible.
   ========================================================================== */

export default function Process() {
  const reduced = useReducedMotion();
  const isWide = useIsWide();
  const pinned = isWide && !reduced;
  // Keyed for the same reason as Services: the scroll rig must remount.
  return <ProcessSection key={String(pinned)} pinned={pinned} />;
}

function ProcessSection({ pinned }) {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 260, damping: 44, mass: 0.3 });

  useMotionValueEvent(p, 'change', (v) => {
    const idx = Math.min(STEPS.length - 1, Math.max(0, Math.floor(v * STEPS.length)));
    setActive(idx);
  });

  const header = (
    <>
      <p className="eyebrow eyebrow-rule mb-9">Our proven methodology</p>
      <MaskText
        as="h2"
        lines={[
          <>The five-step</>,
          <>
            engineering <em className="italic text-copper">roadmap.</em>
          </>,
        ]}
        className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1] tracking-display text-ink"
      />
    </>
  );

  /* ---------- Fallback: full vertical list ---------- */
  if (!pinned) {
    return (
      <section
        aria-label="Mohfasa IT Solutions engineering process"
        className="relative bg-canvas py-chapter-sm md:py-chapter"
      >
        <div className="mx-auto max-w-[88rem] px-6 md:px-12">
          <RuleDraw className="mb-20" />
          {header}
          <Stagger className="mt-16 border-t border-rule">
            {STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="grid grid-cols-1 gap-4 border-b border-rule py-9 md:grid-cols-12 md:gap-8">
                  <span className="font-mono text-[11px] text-copper md:col-span-1">
                    {item.step}
                  </span>
                  <div className="md:col-span-4">
                    <h3 className="font-display text-3xl leading-tight tracking-display text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                      {item.subtitle}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-ink-muted md:col-span-7">
                    {item.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    );
  }

  /* ---------- Pinned sequence ---------- */
  const current = STEPS[active];

  return (
    <section
      ref={sectionRef}
      aria-label="Mohfasa IT Solutions engineering process"
      className="relative bg-canvas"
      style={{ height: `${STEPS.length * 62 + 70}vh` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[88rem] px-6 md:px-12">
          {header}

          <div className="mt-16 grid grid-cols-12 items-start gap-12">
            {/* Oversized stage numeral, swapped behind a clip */}
            <div className="col-span-3">
              <div className="mask-line">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={current.step}
                    className="block font-display text-[clamp(6rem,13vw,12rem)] font-normal leading-[0.8] tracking-display text-copper"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '-105%' }}
                    transition={{ duration: 0.7, ease: EASE_EXPO }}
                  >
                    {current.step}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Stage copy */}
            <div className="col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.title}
                  initial={{ opacity: 0, y: 22 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.55, ease: EASE_EXPO }}
                >
                  <h3 className="font-display text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.05] tracking-display text-ink">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">
                    {current.subtitle}
                  </p>
                  <p className="measure-body mt-7 text-base leading-relaxed text-ink-muted">
                    {current.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Stage index */}
            <ol className="col-span-4 flex flex-col gap-px overflow-hidden rounded-card border border-rule bg-rule">
              {STEPS.map((item, i) => {
                const isActive = i === active;
                const isDone = i < active;
                return (
                  <li
                    key={item.step}
                    aria-current={isActive ? 'step' : undefined}
                    className={`flex items-center gap-4 px-6 py-4 transition-colors duration-500 ease-expo ${
                      isActive ? 'bg-copper-wash' : 'bg-paper'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 flex-shrink-0 rounded-full transition-colors duration-500 ${
                        isActive || isDone ? 'bg-copper' : 'bg-rule-strong'
                      }`}
                    />
                    <span
                      className={`font-mono text-[11px] transition-colors duration-500 ${
                        isActive ? 'text-copper' : 'text-ink-faint'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`text-sm transition-colors duration-500 ${
                        isActive ? 'font-semibold text-ink' : 'text-ink-soft'
                      }`}
                    >
                      {item.title}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Scrub rail */}
          <div className="mt-14 h-px w-full bg-rule">
            <motion.div className="h-px origin-left bg-copper" style={{ scaleX: p }} />
          </div>
        </div>
      </div>
    </section>
  );
}
