import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { MaskText, Reveal, RuleDraw, EASE_EXPO } from '../motion';

const TESTIMONIALS = [
  {
    quote:
      'Mohfasa automated our entire order dispatch pipeline. We cut customer wait times by 70% within the first month. They act like an internal engineering team, not an agency.',
    name: 'Marcus Vance',
    role: 'Chief Operating Officer',
    company: 'Apex Hospitality Group',
    avatar: 'MV',
  },
  {
    quote:
      'The custom EHR database Mohfasa developed for our clinics handled 50,000+ patient records seamlessly, with zero security compliance issues.',
    name: 'Dr. Elena Rostova',
    role: 'Director of Digital Health',
    company: 'Vanguard Medical Systems',
    avatar: 'ER',
  },
  {
    quote:
      'Their AI support agent resolves 85% of our tier-one tickets automatically. We saved over $180,000 in support overhead while delivering instant answers around the clock.',
    name: 'David Sterling',
    role: 'Head of Customer Experience',
    company: 'Luminary SaaS Corp',
    avatar: 'DS',
  },
];

const ROTATE_MS = 7000;

/* ==========================================================================
   TESTIMONIALS — the quote set as a full-width editorial pull quote.

   Auto-rotation pauses on hover and on keyboard focus, and does not start at
   all under reduced motion, so the moving content stays controllable (WCAG
   2.2.2). The previous build rotated unconditionally.
   ========================================================================== */

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const regionRef = useRef(null);

  useEffect(() => {
    if (paused || reduced) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [paused, reduced]);

  const go = (delta) => {
    setDirection(delta);
    setIndex((i) => (i + delta + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[index];

  return (
    <section
      aria-label="Client testimonials and reviews for Mohfasa IT Solutions"
      className="relative bg-canvas py-chapter-sm md:py-chapter"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <RuleDraw className="mb-20" />

        <p className="eyebrow eyebrow-rule mb-9">Client success stories</p>
        <MaskText
          as="h2"
          lines={[
            <>
              Trusted by <em className="italic text-copper">business leaders.</em>
            </>,
          ]}
          className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1] tracking-display text-ink"
        />

        <Reveal delay={0.12}>
          <div
            ref={regionRef}
            className="mt-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div
              aria-live="polite"
              aria-atomic="true"
              className="min-h-[16rem] border-t border-rule pt-12 md:min-h-[18rem]"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={index}
                  itemScope
                  itemType="https://schema.org/Review"
                  initial={{ opacity: 0, y: 26 * direction }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -26 * direction }}
                  transition={{ duration: 0.6, ease: EASE_EXPO }}
                >
                  <blockquote
                    className="font-display text-[clamp(1.5rem,3.1vw,2.75rem)] font-normal leading-[1.22] tracking-display text-ink"
                    itemProp="reviewBody"
                  >
                    {active.quote}
                  </blockquote>

                  <figcaption className="mt-11 flex items-center gap-5">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-control bg-copper font-mono text-sm font-medium text-paper"
                    >
                      {active.avatar}
                    </span>
                    <span itemProp="author" itemScope itemType="https://schema.org/Person">
                      <span className="block text-sm font-semibold text-ink" itemProp="name">
                        {active.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-soft">
                        <span itemProp="jobTitle">{active.role}</span>
                        {', '}
                        <span itemProp="worksFor" className="text-copper">
                          {active.company}
                        </span>
                      </span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="mt-12 flex items-center justify-between border-t border-rule pt-7">
              <div className="flex items-center gap-2.5" role="tablist" aria-label="Select testimonial">
                {TESTIMONIALS.map((t, i) => (
                  <button
                    key={t.name}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial from ${t.name}`}
                    onClick={() => {
                      setDirection(i > index ? 1 : -1);
                      setIndex(i);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-700 ease-expo ${
                      i === index ? 'w-10 bg-copper' : 'w-4 bg-rule-strong hover:bg-ink-faint'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="rounded-full border border-rule p-3.5 text-ink transition-colors duration-500 ease-expo hover:border-copper hover:text-copper"
                >
                  <FiArrowLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="rounded-full border border-rule p-3.5 text-ink transition-colors duration-500 ease-expo hover:border-copper hover:text-copper"
                >
                  <FiArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
