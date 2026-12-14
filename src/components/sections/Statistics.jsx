'use client';

import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Counter from '../ui/Counter';
import { Reveal } from '../motion';

const STATS = [
  { target: 100, suffix: '+', label: 'Projects delivered', desc: 'Across 10+ industries worldwide' },
  { target: 98, suffix: '%', label: 'Client satisfaction', desc: 'Based on long-term client retention' },
  { display: '24/7', label: 'Support & monitoring', desc: 'Real-time proactive uptime surveillance' },
  { target: 99.9, suffix: '%', decimals: 1, label: 'Reliable solutions', desc: 'SLA uptime for cloud systems' },
];

/* ==========================================================================
   STATISTICS — the numbers set as editorial display type, on a gapless
   hairline row rather than four floating cards.
   ========================================================================== */

export default function Statistics() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-20% 0px -20% 0px' });

  return (
    <section
      ref={ref}
      aria-label="Mohfasa IT Solutions by the numbers"
      className="relative bg-canvas py-chapter-sm md:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.09} className="bg-paper">
              <div className="p-9 md:p-10">
                <p className="font-display text-[clamp(2.8rem,4.6vw,4rem)] font-normal leading-none tracking-display text-ink">
                  {stat.display ? (
                    <span className="text-copper">{stat.display}</span>
                  ) : (
                    <Counter
                      target={stat.target}
                      suffix={stat.suffix}
                      decimals={stat.decimals || 0}
                      run={inView}
                    />
                  )}
                </p>
                <h3 className="mt-7 text-sm font-semibold text-ink">{stat.label}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{stat.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
