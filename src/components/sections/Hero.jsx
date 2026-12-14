import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import BrandStack from '../ui/BrandStack';
import { MaskText, EASE_EXPO } from '../motion';

/* ==========================================================================
   HERO — one screen: the promise on the left, the mark on the right.
   The visual is drawn in code (see BrandStack), so the hero has no image to
   download.
   ========================================================================== */

const HEADLINE = [
  <>Custom software</>,
  <>
    and AI, <em className="italic text-copper">built faster</em>
  </>,
  <>with Mohfasa.</>,
];

export default function Hero({ onOpenConsultation, ready = true }) {
  const reduced = useReducedMotion();
  const enter = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 18 },
    animate: ready || reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    transition: { duration: 1, delay, ease: EASE_EXPO },
  });

  return (
    <section
      id="home"
      aria-label="Mohfasa IT Solutions, custom software development company"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pb-16 pt-32 lg:pb-12 lg:pt-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[10rem] top-[4%] h-[52rem] w-[52rem] rounded-full bg-[radial-gradient(closest-side,rgba(156,74,36,0.15),transparent)]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[88rem] grid-cols-1 items-center gap-x-8 gap-y-6 px-6 md:px-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <MaskText
            as="h1"
            active={ready}
            lines={HEADLINE}
            delay={0.2}
            stagger={0.1}
            className="font-display text-[clamp(2.5rem,5.9vw,5.6rem)] font-normal leading-[1] tracking-display text-ink"
          />

          <motion.p
            className="mt-8 max-w-[48ch] text-base leading-relaxed text-ink-muted md:text-lg"
            {...enter(0.5)}
          >
            We build AI solutions, web and mobile apps, CRM and ERP systems for businesses in
            India, Dubai and the USA.
          </motion.p>

          <motion.div className="mt-10 flex flex-wrap items-center gap-4" {...enter(0.62)}>
            <button
              onClick={onOpenConsultation}
              className="group inline-flex items-center gap-3 rounded-control bg-espresso px-7 py-4 text-sm font-semibold text-paper shadow-lift transition-all duration-500 ease-expo hover:bg-copper hover:shadow-copper active:translate-y-px"
            >
              <span>Book a free consultation</span>
              <FiArrowRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center rounded-control border border-rule-strong px-7 py-4 text-sm font-semibold text-ink transition-all duration-500 ease-expo hover:border-copper hover:text-copper active:translate-y-px"
            >
              Explore solutions
            </a>
          </motion.div>
        </div>

        <BrandStack ready={ready} className="h-[21rem] sm:h-[28rem] lg:col-span-5 lg:h-[min(38rem,76vh)]" />
      </div>
    </section>
  );
}
