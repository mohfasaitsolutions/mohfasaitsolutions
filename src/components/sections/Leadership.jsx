'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Counter from '../ui/Counter';
import { MaskText, Reveal } from '../motion';

/* ==========================================================================
   LEADERSHIP — the 22+ years claim, with the numeral as the visual.
   ========================================================================== */

export default function Leadership() {
  const numeral = useRef(null);
  const inView = useInView(numeral, { once: true, amount: 0.4 });

  return (
    <section
      id="leadership"
      aria-label="Mohfasa leadership experience"
      className="relative bg-canvas-deep py-chapter-sm md:py-36"
    >
      <div className="mx-auto grid max-w-[88rem] grid-cols-1 items-center gap-x-16 gap-y-7 px-6 md:gap-y-10 md:px-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p
            ref={numeral}
            aria-hidden="true"
            className="font-display text-[clamp(6rem,21vw,20rem)] font-normal leading-[0.8] tracking-display text-ink tabular-nums"
          >
            <Counter target={22} suffix="+" run={inView} />
          </p>
        </Reveal>

        <div className="lg:col-span-7">
          <MaskText
            as="h2"
            lines={[
              <>
                <span className="sr-only">22+ </span>Years of cumulative
              </>,
              <>leadership experience</>,
            ]}
            className="font-display text-[clamp(2.1rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-display text-ink"
          />

          <Reveal delay={0.12}>
            <p className="mt-4 text-lg font-semibold text-copper md:mt-6 md:text-xl">
              Experience Across Technology. Expertise Across Business.
            </p>
            <div className="measure-body mt-4 space-y-3 text-base md:mt-6 md:space-y-5 leading-relaxed text-ink-muted md:text-lg md:leading-relaxed">
              <p>
                Our leadership brings together over 22 years of cumulative professional experience
                across technology, project and product management, business development, operations,
                DevOps, and digital transformation.
              </p>
              <p>
                From turning business ideas into scalable products to managing complex technology
                operations, our collective expertise enables us to approach every challenge with a
                broader business perspective.
              </p>
              <p className="font-semibold text-ink">
                We don&rsquo;t just understand technology. We understand what it takes to build,
                operate, and grow a business.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
