import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiShield, FiCpu, FiTrendingUp } from 'react-icons/fi';
import { MaskText, EASE_EXPO } from '../motion';

/* ==========================================================================
   HERO — pinned cinematic opener.

   The section is 260vh tall and its inner shell is sticky, so scrolling
   scrubs one continuous shot instead of cutting between two static screens:
     0.00 - 0.35  headline holds, then lifts and dissolves
     0.04 - 0.62  the product frame rises from below the fold, its perspective
                  flattening from 18deg to 0 as it settles
     0.62 - 1.00  settled hold, frame easing very slightly forward

   Under prefers-reduced-motion the pinned rig is bypassed entirely and the
   section renders as a normal stacked hero at natural height.
   ========================================================================== */

const TRUST = [
  { icon: FiShield, label: 'Enterprise Security' },
  { icon: FiCpu, label: 'Autonomous AI Agents' },
  { icon: FiTrendingUp, label: 'Scalable Infrastructure' },
];

const LEDE =
  'A custom software development company serving India, Dubai and the USA. We build AI solutions, web and mobile apps, CRM and ERP systems, engineered to scale with your business.';

export default function Hero({ onOpenConsultation, ready = true }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const p = useSpring(scrollYProgress, { stiffness: 220, damping: 40, mass: 0.3 });

  // Headline: holds, then lifts out of the shot.
  const headY = useTransform(p, [0, 0.42], ['0vh', '-16vh']);
  const headOpacity = useTransform(p, [0, 0.3], [1, 0]);

  // Product frame: rises, flattens, settles.
  const frameY = useTransform(p, [0.04, 0.62], ['58vh', '2vh']);
  const frameScale = useTransform(p, [0.04, 0.62, 1], [0.86, 1, 1.03]);
  const frameRotate = useTransform(p, [0.04, 0.62], [18, 0]);

  // Atmosphere drifts slower than the frame: depth without the parallax cliche.
  const washY = useTransform(p, [0, 1], ['0vh', '-12vh']);

  const headline = [
    <>Custom software</>,
    <>
      and AI, <em className="italic text-copper">built faster</em>
    </>,
    <>with Mohfasa.</>,
  ];

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Mohfasa IT Solutions, custom software development company"
      className={reduced ? 'relative' : 'relative h-[260vh]'}
    >
      <div
        className={`${
          reduced ? 'relative pt-40 pb-24' : 'sticky top-0 h-screen overflow-hidden'
        } flex flex-col justify-center`}
        style={reduced ? undefined : { perspective: 1400 }}
      >
        {/* ---------------- Atmosphere: warm washes. No grid, no blue. ---------------- */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={reduced ? undefined : { y: washY }}
        >
          <div className="drift-a absolute -top-[22rem] left-[8%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(156,74,36,0.13),transparent_68%)] blur-3xl" />
          <div className="drift-b absolute -top-[14rem] right-[4%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(85,101,79,0.12),transparent_68%)] blur-3xl" />
          <div className="drift-a absolute -bottom-[18rem] left-1/3 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(184,137,74,0.10),transparent_70%)] blur-3xl" />
        </motion.div>

        {/* ---------------- Headline block ---------------- */}
        <motion.div
          className="relative z-20 mx-auto w-full max-w-[88rem] px-6 md:px-12"
          style={reduced ? undefined : { y: headY, opacity: headOpacity }}
        >
          <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
            {/* Left: display type on a wide measure, so nothing wraps to six lines */}
            <div className="lg:col-span-8">
              <motion.p
                className="eyebrow eyebrow-rule mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: ready ? 1 : 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE_EXPO }}
              >
                India &nbsp;/&nbsp; Dubai &nbsp;/&nbsp; USA
              </motion.p>

              <MaskText
                as="h1"
                active={ready}
                lines={headline}
                delay={0.2}
                stagger={0.1}
                className="font-display text-[clamp(2.9rem,7.2vw,6.4rem)] font-normal leading-[0.95] tracking-display text-ink"
              />

              <motion.p
                className="measure-lede mt-9 text-base leading-relaxed text-ink-muted md:text-lg"
                initial={{ opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 1, delay: 0.55, ease: EASE_EXPO }}
              >
                {LEDE}
              </motion.p>

              <motion.div
                className="mt-11 flex flex-wrap items-center gap-4"
                initial={{ opacity: 0, y: 18 }}
                animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                transition={{ duration: 1, delay: 0.68, ease: EASE_EXPO }}
              >
                <button
                  onClick={onOpenConsultation}
                  className="group inline-flex items-center gap-3 rounded-control bg-espresso px-7 py-4 text-sm font-semibold text-paper shadow-lift transition-all duration-500 ease-expo hover:bg-copper hover:shadow-copper"
                >
                  <span>Book a free consultation</span>
                  <FiArrowRight className="h-4 w-4 transition-transform duration-500 ease-expo group-hover:translate-x-1" />
                </button>

                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-control border border-rule-strong px-7 py-4 text-sm font-semibold text-ink transition-all duration-500 ease-expo hover:border-copper hover:text-copper"
                >
                  Explore solutions
                </a>
              </motion.div>
            </div>

            {/* Right: editorial meta rail, replacing the old floating emoji badges */}
            <motion.aside
              className="lg:col-span-4 lg:justify-self-end"
              initial={{ opacity: 0, y: 18 }}
              animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 1, delay: 0.8, ease: EASE_EXPO }}
            >
              <ul className="flex flex-col gap-px overflow-hidden rounded-card border border-rule bg-rule">
                {TRUST.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3.5 bg-paper/80 px-5 py-4 backdrop-blur-sm"
                  >
                    <Icon className="h-[18px] w-[18px] flex-shrink-0 text-copper" />
                    <span className="text-sm font-medium text-ink">{label}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-mono text-[11px] leading-relaxed text-ink-soft">
                100+ projects delivered
                <br />
                99.9% SLA uptime
              </p>
            </motion.aside>
          </div>
        </motion.div>

        {/* ---------------- Product frame: the scrubbed subject ---------------- */}
        <motion.div
          className={
            reduced
              ? 'relative z-10 mx-auto mt-20 w-full max-w-6xl px-6 md:px-12'
              : 'absolute inset-x-0 bottom-0 z-10 mx-auto w-full max-w-6xl px-6 md:px-12'
          }
          style={
            reduced
              ? undefined
              : {
                  y: frameY,
                  scale: frameScale,
                  rotateX: frameRotate,
                  transformOrigin: '50% 100%',
                }
          }
        >
          <div className="relative overflow-hidden rounded-panel border border-espresso/25 bg-espresso shadow-deep">
            {/* Window chrome */}
            <div className="flex items-center justify-between gap-3 border-b border-paper/10 bg-espresso-2 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-paper/20" />
                </div>
                <span className="mx-1 hidden h-4 w-px bg-paper/20 sm:block" />
                <span className="flex items-center gap-2 font-mono text-[11px] text-paper/60">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                  mohfasa-os / live
                </span>
              </div>
              <span className="hidden truncate rounded-chip bg-paper/[0.06] px-3 py-1.5 font-mono text-[11px] text-paper/50 sm:block">
                app.mohfasa.com/dashboard
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0A09] sm:aspect-[16/9]">
              <img
                src="/hero_dashboard.png"
                alt="Mohfasa enterprise operations dashboard showing live workflow, inventory and AI automation metrics"
                className="h-full w-full object-cover object-top"
                width="1920"
                height="1080"
              />
            </div>
          </div>
        </motion.div>

        {/* ---------------- Scroll cue ---------------- */}
        {!reduced && (
          <motion.div
            aria-hidden="true"
            className="absolute bottom-7 left-1/2 z-30 -translate-x-1/2"
            style={{ opacity: headOpacity }}
          >
            <span className="eyebrow text-[10px]">Scroll</span>
          </motion.div>
        )}
      </div>
    </section>
  );
}
