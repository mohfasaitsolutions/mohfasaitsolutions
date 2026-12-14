'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import {
  FiCpu,
  FiCode,
  FiShoppingBag,
  FiSmartphone,
  FiCloud,
  FiTrendingUp,
  FiBriefcase,
  FiArrowUpRight,
  FiPlus,
} from 'react-icons/fi';
import Link from 'next/link';
import SpotlightCard from '../ui/SpotlightCard';
import { MaskText, Reveal, RuleDraw, useIsWide, useReducedMotion } from '../motion';
import { useConsultation } from '../layout/Consultation';

const SERVICES = [
  {
    icon: FiBriefcase,
    title: 'Custom Business Software',
    slug: 'custom-software-development',
    desc: 'Tailor-made software built around your exact operational workflows.',
    items: ['ERP Systems', 'CRM Solutions', 'HRMS & Payroll', 'Inventory Management', 'Workflow Automation', 'Custom Business Platforms'],
  },
  {
    icon: FiCpu,
    title: 'AI & Business Automation',
    slug: 'ai-automation',
    desc: 'Artificial intelligence that removes repetitive work and compounds team speed.',
    items: ['Autonomous AI Agents', 'Business Chatbots', 'Process Automation', 'Generative AI Integrations', 'Document Automation', 'Customer Support Automation'],
  },
  {
    icon: FiCode,
    title: 'Web Application Development',
    slug: 'web-development',
    desc: 'High-performance, secure web applications and corporate websites.',
    items: ['Corporate Websites', 'Customer Portals', 'Business Dashboards', 'SaaS Platforms', 'Progressive Web Apps'],
  },
  {
    icon: FiShoppingBag,
    title: 'E-Commerce Solutions',
    slug: 'ecommerce-development',
    desc: 'Scalable digital storefronts engineered for maximum conversion.',
    items: ['Shopify Development', 'Custom E-Commerce Platforms', 'B2B Portals', 'B2C Storefronts', 'Payment Gateway Integration', 'Order Management'],
  },
  {
    icon: FiSmartphone,
    title: 'Mobile Application Development',
    slug: 'mobile-app-development',
    desc: 'Native and cross-platform mobile apps with a seamless user experience.',
    items: ['Android Apps', 'iOS Apps', 'Flutter Apps', 'Cross Platform Solutions', 'Enterprise Mobility'],
  },
  {
    icon: FiCloud,
    title: 'Cloud & DevOps Solutions',
    slug: 'cloud-devops',
    desc: 'Secure, reliable cloud infrastructure and automated deployment pipelines.',
    items: ['AWS Cloud Infrastructure', 'Cloud Migration', 'CI/CD Pipelines', 'Docker & Kubernetes', 'Infrastructure Automation', 'Monitoring & Security'],
  },
  {
    icon: FiTrendingUp,
    title: 'Digital Growth Solutions',
    slug: 'digital-growth',
    desc: 'Data-driven marketing, SEO and lead generation that scales revenue.',
    items: ['Search Engine Optimization', 'Performance Marketing', 'B2B Lead Generation', 'Social Media Management', 'Web Analytics', 'Conversion Rate Optimization'],
  },
];

function ServiceCard({ service, index, widthClass = 'w-[86vw] flex-shrink-0 sm:w-[30rem]' }) {
  const Icon = service.icon;
  return (
    <SpotlightCard
      className={`h-full rounded-card border border-rule bg-paper shadow-ambient hover:border-copper/40 hover:shadow-lift ${widthClass}`}
    >
      <article
        itemScope
        itemType="https://schema.org/Service"
        className="flex h-full flex-col justify-between p-8 md:p-10"
      >
        <div>
          <div className="flex items-start justify-between">
            <span className="font-mono text-[11px] text-ink-faint">
              {String(index + 1).padStart(2, '0')}
            </span>
            <Icon className="h-7 w-7 text-copper" />
          </div>

          <h3
            className="mt-10 font-display text-[1.75rem] leading-[1.1] tracking-display text-ink"
            itemProp="name"
          >
            <Link
              href={`/services/${service.slug}`}
              className="transition-colors duration-500 after:absolute after:inset-0 hover:text-copper"
            >
              {service.title}
            </Link>
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted" itemProp="description">
            {service.desc}
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap gap-1.5 border-t border-rule-soft pt-7">
          {service.items.map((item) => (
            <li
              key={item}
              className="rounded-chip border border-rule-soft bg-canvas px-2.5 py-1.5 font-mono text-[11px] text-ink-soft"
            >
              {item}
            </li>
          ))}
        </ul>
      </article>
    </SpotlightCard>
  );
}

/* Phones: all seven titles fit on one screen, and one opens at a time. Native
   <details>, so it works before (and without) JavaScript. */
function ServiceAccordion() {
  return (
    <div className="mt-8 overflow-hidden rounded-card border border-rule bg-paper md:hidden">
      {SERVICES.map(({ icon: Icon, title, slug, desc, items }, i) => (
        <details
          key={slug}
          name="home-services"
          open={i === 0}
          className="group border-b border-rule last:border-b-0"
        >
          <summary className="flex min-h-[3.75rem] cursor-pointer list-none items-center gap-4 px-5 py-3 [&::-webkit-details-marker]:hidden">
            <Icon className="h-5 w-5 flex-shrink-0 text-copper" />
            <h3 className="flex-1 font-display text-lg leading-tight tracking-display text-ink">{title}</h3>
            <FiPlus className="h-5 w-5 flex-shrink-0 text-copper transition-transform duration-400 ease-expo group-open:rotate-45" />
          </summary>
          <div className="px-5 pb-6 pl-14">
            <p className="text-base leading-relaxed text-ink-muted">{desc}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{items.join(', ')}</p>
            <Link
              href={`/services/${slug}`}
              className="mt-4 inline-flex items-center gap-2 py-1.5 text-sm font-semibold text-copper"
            >
              View this service
              <FiArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </details>
      ))}
    </div>
  );
}

/* ==========================================================================
   SERVICES — pinned horizontal rail.

   On wide screens the section is pinned and the card track translates on the
   X axis, so seven services read as one continuous shelf instead of a
   three-column grid with a ragged final row. Section height is derived from
   the measured track width, giving a 1:1 scroll-to-travel mapping.

   Tablets and reduced-motion get a plain vertical grid; phones an accordion.
   ========================================================================== */

export default function Services() {
  const reduced = useReducedMotion();
  const isWide = useIsWide();
  const horizontal = isWide && !reduced;
  // Keyed so the scroll rig remounts, and binds to the right element, when the
  // layout switches from the server-rendered grid to the pinned rail.
  return <ServicesSection key={String(horizontal)} horizontal={horizontal} />;
}

function ServicesSection({ horizontal }) {
  const onOpenConsultation = useConsultation();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!horizontal) {
      setDistance(0);
      return;
    }
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      // Trailing gutter so the last card clears the right edge.
      setDistance(Math.max(0, el.scrollWidth - window.innerWidth + 96));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [horizontal]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 240, damping: 42, mass: 0.3 });
  const x = useTransform(p, [0, 1], [0, -distance]);

  const header = (
    <>
      <p className="eyebrow eyebrow-rule mb-9">Our core capabilities</p>
      <div className="flex flex-col justify-between gap-4 md:gap-8 lg:flex-row lg:items-end">
        <MaskText
          as="h2"
          lines={[
            <>Custom software and AI</>,
            <>
              services for <em className="italic text-copper">modern business.</em>
            </>,
          ]}
          className="font-display text-[clamp(2rem,5vw,4.5rem)] font-normal leading-[1] tracking-display text-ink"
        />
        <Reveal delay={0.12}>
          <p className="max-w-sm text-base leading-relaxed text-ink-muted">
            Full-spectrum engineering and digital growth, tailored to transform how your
            operation actually runs.
          </p>
        </Reveal>
      </div>
    </>
  );

  /* ---------- Fallback: vertical grid ---------- */
  if (!horizontal) {
    return (
      <section
        id="services"
        aria-label="Software development services by Mohfasa IT Solutions"
        className="relative bg-canvas py-chapter-sm md:py-chapter"
      >
        <div className="mx-auto max-w-[88rem] px-6 md:px-12">
          <RuleDraw className="mb-10 md:mb-20" />
          {header}
          <ServiceAccordion />
          <div className="mt-16 hidden gap-6 md:grid md:grid-cols-2">
            {SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={(i % 2) * 0.08} className="h-full">
                <ServiceCard service={service} index={i} widthClass="w-full" />
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <button
              onClick={onOpenConsultation}
              className="group mt-14 hidden md:inline-flex items-center gap-3 rounded-control bg-espresso px-7 py-4 text-sm font-semibold text-paper transition-colors duration-500 ease-expo hover:bg-copper"
            >
              <span>Discuss your requirement</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Reveal>
        </div>
      </section>
    );
  }

  /* ---------- Pinned horizontal rail ---------- */
  return (
    <section
      id="services"
      ref={sectionRef}
      aria-label="Software development services by Mohfasa IT Solutions"
      className="relative bg-canvas"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[88rem] px-6 md:px-12">{header}</div>

        <motion.div
          ref={trackRef}
          className="mt-14 flex gap-6 pl-6 md:pl-12"
          style={{ x }}
        >
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}

          {/* Terminal card: the rail ends on an action, not on empty space. */}
          <div className="flex w-[30rem] flex-shrink-0 flex-col justify-center rounded-card border border-copper/25 bg-copper-wash p-10">
            <p className="font-display text-[2rem] leading-tight tracking-display text-ink">
              Not sure which one you need?
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              Most engagements start as one service and grow into three. Tell us the problem,
              not the solution.
            </p>
            <button
              onClick={onOpenConsultation}
              className="group mt-8 inline-flex w-fit items-center gap-3 rounded-control bg-espresso px-6 py-3.5 text-sm font-semibold text-paper transition-colors duration-500 ease-expo hover:bg-copper"
            >
              <span>Book a free consultation</span>
              <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>

        {/* Rail progress */}
        <div className="mx-auto mt-12 w-full max-w-[88rem] px-6 md:px-12">
          <div className="h-px w-full bg-rule">
            <motion.div
              className="h-px origin-left bg-copper"
              style={{ scaleX: p }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
