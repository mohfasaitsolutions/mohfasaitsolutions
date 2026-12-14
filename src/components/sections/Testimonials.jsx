import React, { useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiPause, FiPlay } from 'react-icons/fi';
import { MaskText, RuleDraw, EASE_EXPO } from '../motion';

/* `lead` + `body` together are the client's full statement, word for word.
   The split only decides which part is set as display type. */
const TESTIMONIALS = [
  {
    id: 'money-box',
    project: 'Cashback Platform',
    client: 'Money Box',
    location: 'Australia',
    lead: 'Mohfasa transformed the way we deliver value to our customers.',
    body: 'They integrated over 12 affiliate platforms into our cashback ecosystem, bringing multiple services and cashback opportunities together in one seamless platform. Their technical expertise and understanding of our business helped us create a true one-stop destination for cashback users across different industries. Their contribution played an important role in strengthening our platform and positioning Money Box as a leading cashback destination in Australia.',
    tags: [],
  },
  {
    id: 'voice-trading',
    project: 'AI-Powered Voice Trading Agent',
    client: 'Confidential client',
    location: 'Germany',
    lead: 'Mohfasa took on a complex challenge and turned our vision into an AI-powered trading solution.',
    body: 'They developed an intelligent voice agent designed to research cryptocurrency and stock markets, analyze market opportunities, and execute buy and sell decisions based on its research, specifically within the Solana blockchain ecosystem. The system also provided daily profit and loss insights, giving us a clearer picture of trading performance. Their ability to tackle such a technically demanding project and bring it to life exceeded our expectations.',
    tags: ['AI Agents', 'Voice AI', 'Solana Blockchain', 'Automated Trading'],
  },
  {
    id: 'hotel-booking',
    project: 'Pan-India Hotel Booking Platform',
    client: 'Confidential client',
    location: 'India',
    lead: 'Mohfasa helped us turn our vision of an online hotel booking platform into a revenue-generating business.',
    body: "They developed our end-to-end hotel booking website and integrated TBO's hotel API, giving our platform access to a vast inventory of hotels across India. The integration made hotel discovery and booking seamless, delivering an experience comparable to established players in the travel industry. What truly made the difference was their ability to connect complex hotel data and booking systems into one unified platform. The platform went live and started generating revenue for our business.",
    tags: [
      'End-to-end Website Development',
      'TBO API Integration',
      'Hotel Inventory Aggregation',
      'Booking System',
    ],
  },
  {
    id: 'fashion-commerce',
    project: 'Fashion & Clothing E-commerce Platform',
    client: 'Confidential client',
    lead: 'Mohfasa helped us establish a strong online presence by building a complete e-commerce platform tailored to our clothing brand.',
    body: 'From creating an attractive, brand-aligned website to developing a comprehensive admin panel, they made managing our online store incredibly simple. We can effortlessly upload products, update content, manage our website, and keep our online store running smoothly. The platform gave us the digital foundation to reach more customers, attract online traffic, and generate revenue through online sales. Their understanding of both design and functionality made the entire experience seamless.',
    tags: [
      'E-commerce Development',
      'UI/UX Design',
      'Custom Admin Panel',
      'Product & Content Management',
      'Online Sales Enablement',
    ],
  },
];

const attribution = (t) => [t.client, t.location].filter(Boolean).join(', ');

const COUNT = TESTIMONIALS.length;
const SLIDE_MS = 9000;
const mod = (n) => ((n % COUNT) + COUNT) % COUNT;

/* ==========================================================================
   TESTIMONIALS — a self-running slider.

   `page` only ever counts up or down; the card shown is page modulo the list.
   Cards are keyed by page, so the loop always travels one way and never
   rewinds. Two cards either side stay mounted, the outer pair invisible,
   which is where cards enter and leave.

   It holds while the reader hovers the cards, tabs into it, or presses pause,
   and while it is off screen. Under reduced motion it still runs, as a
   crossfade with no travel.
   ========================================================================== */

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reduced = useReducedMotion();
  const regionRef = useRef(null);
  const inView = useInView(regionRef, { amount: 0.35 });
  const progress = useMotionValue(0);

  const active = mod(page);
  const running = inView && !paused && !hovered && !focused;

  const go = (next) => {
    progress.set(0);
    setPage(next);
  };

  useAnimationFrame((_t, delta) => {
    if (!running) return;
    // Clamp delta so returning from a background tab does not skip a slide.
    const next = progress.get() + Math.min(delta, 64) / SLIDE_MS;
    if (next >= 1) go(page + 1);
    else progress.set(next);
  });

  const onPanEnd = (_e, info) => {
    if (Math.abs(info.offset.x) < 60 || Math.abs(info.offset.x) < Math.abs(info.offset.y)) return;
    go(page + (info.offset.x < 0 ? 1 : -1));
  };

  const control =
    'rounded-full border border-rule-strong p-3.5 text-ink transition-colors duration-500 ease-expo hover:border-copper hover:text-copper active:translate-y-px';

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials for Mohfasa IT Solutions"
      className="relative overflow-hidden bg-canvas py-chapter-sm md:py-chapter"
    >
      <div className="mx-auto max-w-[88rem] px-6 md:px-12">
        <RuleDraw className="mb-20" />
        <MaskText
          as="h2"
          lines={[
            <>
              What our clients <em className="italic text-copper">say about us.</em>
            </>,
          ]}
          className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-normal leading-[1.12] tracking-display text-ink"
        />
      </div>

      <div
        ref={regionRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        className="mt-14"
        // Keyboard focus only: a mouse click on a control must not stall the loop.
        onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
      >
        <motion.div
          className="mx-auto grid w-[86vw] touch-pan-y md:w-[min(60rem,76vw)]"
          aria-live={running ? 'off' : 'polite'}
          onPanEnd={onPanEnd}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          {[-2, -1, 0, 1, 2].map((offset) => {
            const t = TESTIMONIALS[mod(page + offset)];
            const current = offset === 0;
            const peek = Math.abs(offset) === 1;
            return (
              <motion.figure
                key={page + offset}
                role="group"
                aria-roledescription="slide"
                aria-label={`${mod(page + offset) + 1} of ${COUNT}`}
                aria-hidden={!current}
                onClick={peek ? () => go(page + offset) : undefined}
                initial={false}
                animate={
                  reduced
                    ? { opacity: current ? 1 : 0 }
                    : {
                        x: `${offset * 98}%`,
                        scale: current ? 1 : 0.9,
                        opacity: current ? 1 : peek ? 0.55 : 0,
                      }
                }
                transition={{ duration: reduced ? 0.8 : 1.1, ease: EASE_EXPO }}
                className={`col-start-1 row-start-1 flex select-none flex-col justify-between rounded-panel p-7 transition-colors duration-700 ease-expo md:p-12 ${
                  current ? 'z-10 bg-espresso text-paper' : 'bg-canvas-deep text-ink'
                } ${peek && !reduced ? 'cursor-pointer' : ''} ${
                  !current && (reduced || !peek) ? 'pointer-events-none' : ''
                }`}
              >
                <blockquote>
                  <p className="font-display text-[clamp(1.5rem,2.7vw,2.35rem)] font-normal leading-[1.18] tracking-display">
                    &ldquo;{t.lead}
                  </p>
                  <p
                    className={`mt-5 text-sm leading-relaxed md:text-base md:leading-relaxed ${
                      current ? 'text-paper/75' : 'text-ink-muted'
                    }`}
                  >
                    {t.body}&rdquo;
                  </p>
                </blockquote>

                <figcaption className="mt-7">
                  <span className="block text-base font-semibold">{t.project}</span>
                  <span
                    className={`mt-1 block text-sm ${current ? 'text-paper/70' : 'text-ink-muted'}`}
                  >
                    {attribution(t)}
                  </span>
                  {t.tags.length > 0 && (
                    <ul className="mt-5 hidden flex-wrap gap-1.5 md:flex">
                      {t.tags.map((tag) => (
                        <li
                          key={tag}
                          className={`rounded-chip border px-2.5 py-1.5 font-mono text-[11px] ${
                            current ? 'border-paper/20 text-paper/75' : 'border-rule text-ink-muted'
                          }`}
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </figcaption>
              </motion.figure>
            );
          })}
        </motion.div>

        <div className="mx-auto mt-9 flex w-[86vw] items-center justify-between gap-6 md:w-[min(60rem,76vw)]">
          <div className="flex items-center">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show testimonial: ${t.project}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => go(page + i - active)}
                className="group py-4 pr-2"
              >
                <span
                  className={`block h-1 overflow-hidden rounded-full bg-rule-strong transition-[width] duration-700 ease-expo ${
                    i === active ? 'w-14 md:w-20' : 'w-5 group-hover:bg-ink-faint md:w-8'
                  }`}
                >
                  {i === active && (
                    <motion.span
                      className="block h-full origin-left bg-copper"
                      style={{ scaleX: reduced ? 1 : progress }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? 'Play testimonials' : 'Pause testimonials'}
              className={control}
            >
              {paused ? <FiPlay className="h-4 w-4" /> : <FiPause className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => go(page - 1)}
              aria-label="Previous testimonial"
              className={control}
            >
              <FiArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(page + 1)}
              aria-label="Next testimonial"
              className={control}
            >
              <FiArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
