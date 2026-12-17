'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa6';
import MagneticButton from '../ui/MagneticButton';
import { MaskText, Reveal, useReducedMotion } from '../motion';
import { SITE } from '@/lib/site';
import { useConsultation } from '../layout/Consultation';

const ASSURANCES = [
  'Zero-obligation strategy call',
  'NDA protected',
  'Response within 24 hours',
  'India, Dubai, UK & USA',
];

/* ==========================================================================
   CTA — the page inverts. After a full scroll on cream, the closing panel is
   espresso, full-bleed and set at the largest display size on the page, so
   the ask reads as a change of register rather than another card.

   The panel widens slightly as it enters, a scrubbed detail that makes the
   inversion feel like it arrives rather than appears.
   ========================================================================== */

export default function CTA() {
  const onOpenConsultation = useConsultation();
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [64, 22]);

  return (
    <section
      ref={ref}
      aria-label="Contact Mohfasa IT Solutions for a free consultation"
      className="relative overflow-hidden bg-canvas py-chapter-sm md:py-chapter"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <motion.div
          className="relative overflow-hidden bg-espresso px-6 py-12 text-paper md:px-16 md:py-28"
          style={
            reduced
              ? { borderRadius: 22 }
              : { scale, borderRadius: radius, transformOrigin: '50% 50%' }
          }
        >
          {/* Warm atmosphere, matching the hero's language on the inverse ground */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="drift-a absolute -top-40 left-[12%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(184,94,51,0.30),transparent_68%)] blur-3xl" />
            <div className="drift-b absolute -bottom-52 right-[6%] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(184,137,74,0.20),transparent_70%)] blur-3xl" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl">
            <p className="eyebrow mb-9 hidden text-paper/50 md:block">
              <span className="mr-3.5 inline-block h-px w-8 align-middle" style={{ background: '#B85E33' }} />
              Let us build something that lasts
            </p>

            <MaskText
              as="h2"
              lines={[
                <>Ready to build</>,
                <>
                  the <em className="italic" style={{ color: '#D98A5B' }}>future</em> of
                </>,
                <>your business?</>,
              ]}
              className="font-display text-[clamp(2.4rem,6.4vw,5.6rem)] font-normal leading-[0.98] tracking-display text-paper"
            />

            <Reveal delay={0.15}>
              <p className="measure-lede mt-5 text-base md:mt-9 leading-relaxed text-paper/65 md:text-lg">
                Let us talk about how Mohfasa IT Solutions can automate your operations, build
                the AI layer your team is missing, and scale your technology across India,
                Dubai, the UK and the USA.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-12 md:gap-4">
                <MagneticButton variant="inverse" onClick={onOpenConsultation}>
                  <span>Book a free consultation</span>
                  <FiArrowRight className="h-4 w-4" />
                </MagneticButton>

                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-control border border-paper/20 px-7 py-4 text-sm font-semibold text-paper transition-colors duration-500 ease-expo hover:border-paper/50"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <ul className="mt-14 hidden flex-wrap items-center gap-x-9 gap-y-3 border-t border-paper/15 pt-8 font-mono text-[11px] text-paper/45 md:flex">
                {ASSURANCES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
