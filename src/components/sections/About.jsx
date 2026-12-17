'use client';

import { useRef } from 'react';
import { FiTarget, FiZap } from 'react-icons/fi';
import { MaskText, Reveal, Stagger, StaggerItem, RuleDraw, useCycle } from '../motion';

/* ==========================================================================
   ABOUT — split scroll. The thesis stays pinned on the left while the
   evidence scrolls past it on the right, so the claim and the proof are
   never off-screen from each other.
   ========================================================================== */

const INDUSTRIES = [
  'SMEs & Startups',
  'Enterprises',
  'Restaurants & Hospitality',
  'Healthcare & Clinics',
  'NGOs & Non-Profits',
  'Manufacturing & Logistics',
  'Service Businesses',
];

const PRINCIPLES = [
  {
    icon: FiTarget,
    title: 'Business outcomes first',
    desc: 'We eliminate tech jargon and focus on revenue, efficiency and scale.',
  },
  {
    icon: FiZap,
    title: 'Rapid deployment',
    desc: 'Modular architecture engineered to launch faster without sacrificing quality.',
  },
];

export default function About() {
  const listRef = useRef(null);
  const lit = useCycle(listRef, INDUSTRIES.length, 1800);

  return (
    <section
      id="about"
      aria-label="About Mohfasa IT Solutions, software development company in India"
      itemScope
      itemType="https://schema.org/AboutPage"
      className="relative bg-canvas py-chapter-sm md:py-chapter"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <RuleDraw className="mb-10 md:mb-20" />

        <div className="grid grid-cols-1 gap-x-16 gap-y-9 md:gap-y-16 lg:grid-cols-12">
          {/* ---------- Left: the pinned thesis ---------- */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow eyebrow-rule mb-9">About Mohfasa</p>

              <MaskText
                as="h2"
                lines={[
                  <>Your software</>,
                  <>partner across</>,
                  <>
                    <em className="italic text-copper">three markets.</em>
                  </>,
                ]}
                className="font-display text-[clamp(2rem,5vw,4.5rem)] font-normal leading-[1] tracking-display text-ink"
              />

              <Reveal delay={0.15}>
                <p
                  className="measure-body mt-5 text-base md:mt-9 leading-relaxed text-ink-muted md:text-lg"
                  itemProp="description"
                >
                  At Mohfasa IT Solutions we build technology that solves real business
                  challenges. We are a custom software development company in Bhopal, India, delivering
                  AI-powered automation, scalable web and mobile apps, CRM systems, ERP
                  solutions and cloud infrastructure to clients in India, Dubai, the UK and the USA.
                </p>
              </Reveal>

              <Stagger className="mt-7 grid md:mt-12 grid-cols-1 gap-px overflow-hidden rounded-card border border-rule bg-rule sm:grid-cols-2">
                {PRINCIPLES.map(({ icon: Icon, title, desc }) => (
                  <StaggerItem key={title} className="grid grid-cols-[auto_1fr] gap-x-4 bg-paper p-5 md:block md:p-7">
                    <Icon className="row-span-2 h-6 w-6 text-copper" />
                    <h3 className="font-display text-xl md:mt-5 leading-tight text-ink">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted md:mt-2.5 md:text-ink-soft">{desc}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>

          {/* ---------- Right: the evidence, scrolling past ---------- */}
          <div ref={listRef} className="lg:col-span-6 lg:pt-4">
            <p className="mb-4 text-sm font-semibold text-ink md:hidden">Industries we work with</p>
            <ul className="flex flex-wrap gap-2 md:hidden">
              {INDUSTRIES.map((industry, i) => (
                <li
                  key={industry}
                  className={`rounded-chip border px-3 py-2 text-sm transition-colors duration-700 ${
                    i === lit ? 'border-copper text-copper' : 'border-rule-strong text-ink'
                  }`}
                >
                  {industry}
                </li>
              ))}
            </ul>

            <p className="eyebrow mb-8 hidden md:block">Industries we empower</p>

            <Stagger stagger={0.06} className="hidden md:block">
              {INDUSTRIES.map((industry, i) => (
                <StaggerItem key={industry}>
                  <div
                    className={`group flex items-baseline gap-6 border-b py-7 transition-colors duration-700 ease-expo hover:border-copper ${
                      i === lit ? 'border-copper' : 'border-rule'
                    }`}
                  >
                    <span className="w-8 flex-shrink-0 font-mono text-[11px] text-ink-faint transition-colors duration-500 group-hover:text-copper">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`font-display text-[clamp(1.5rem,2.6vw,2.35rem)] leading-tight transition-[color,transform] duration-700 ease-expo group-hover:translate-x-2 ${
                        i === lit ? 'text-copper' : 'text-ink'
                      }`}
                    >
                      {industry}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal delay={0.1}>
              <p className="mt-10 hidden font-mono md:block text-[11px] leading-relaxed text-ink-faint">
                Scalable architecture, engineered for 10x business growth.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
