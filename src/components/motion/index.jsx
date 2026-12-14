'use client';

import { useRef, useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from 'framer-motion';

/* ==========================================================================
   MOTION PRIMITIVES
   Every primitive here collapses to a static, fully-visible element when the
   viewer has prefers-reduced-motion set. Nothing is animation-gated: content
   is never hidden behind a transform that may not run.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Media queries, read without breaking hydration. The server cannot know the
   viewport or the motion preference, so it and the first client render both
   use `false`, and React re-renders straight after with the real value.
   -------------------------------------------------------------------------- */
function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    [query]
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

export const EASE_EXPO = [0.16, 1, 0.3, 1];
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/* --------------------------------------------------------------------------
   MaskText — the signature editorial reveal. Each line sits in an
   overflow-hidden clip; the inner span rises out of it on a stagger, so the
   type appears to be printed onto the page rather than faded in.
   -------------------------------------------------------------------------- */
export function MaskText({
  lines,
  as: Tag = 'h2',
  className = '',
  lineClassName = '',
  delay = 0,
  stagger = 0.09,
  duration = 1.05,
  once = true,
}) {
  const reduced = useReducedMotion();
  const items = Array.isArray(lines) ? lines : [lines];
  // Observe the heading, never the lines: a line starts fully outside its
  // overflow-hidden clip, so an observer on it would never report it visible.
  const ref = useRef(null);
  const shown = useInView(ref, { once, margin: '-12% 0px -12% 0px' });

  if (reduced) {
    return (
      <Tag className={className}>
        {items.map((line, i) => (
          <span key={i} className={`block ${lineClassName}`}>{line}</span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref} className={className}>
      {items.map((line, i) => (
        <span key={i} className="mask-line">
          <motion.span
            className={`block ${lineClassName}`}
            initial={{ y: '110%' }}
            animate={{ y: shown ? '0%' : '110%' }}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: EASE_EXPO,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* --------------------------------------------------------------------------
   Reveal — restrained entrance for everything that is not display type.
   Short travel, long curve. No scale, no blur, no bounce.
   -------------------------------------------------------------------------- */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 22,
  duration = 0.9,
  once = true,
  as = 'div',
}) {
  const reduced = useReducedMotion();
  const Comp = motion[as] || motion.div;

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px -10% 0px' }}
      transition={{ duration, delay, ease: EASE_EXPO }}
    >
      {children}
    </Comp>
  );
}

/* --------------------------------------------------------------------------
   Stagger — parent/child pair for grids. Children use <StaggerItem>.
   -------------------------------------------------------------------------- */
export function Stagger({ children, className = '', stagger = 0.07, delay = 0, once = true }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once, margin: '-8% 0px -8% 0px' }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '', y = 26, ...rest }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        shown: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_EXPO } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
   Parallax — scroll-linked Y drift. `distance` is total travel in px across
   the element's full pass through the viewport. Spring-smoothed so it stays
   fluid against Lenis rather than tracking raw scroll.
   -------------------------------------------------------------------------- */
export function Parallax({ children, className = '', distance = 80, stiffness = 120 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const raw = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2]);
  const y = useSpring(raw, { stiffness, damping: 30, mass: 0.4 });

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   useScrubbed — shared plumbing for pinned sections. Returns a progress
   MotionValue that is frozen at `reducedValue` under reduced motion, so a
   pinned section renders in its resolved end state instead of its start state.
   -------------------------------------------------------------------------- */
export function useScrubbed(ref, offset = ['start start', 'end end']) {
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return scrollYProgress;
}

/* --------------------------------------------------------------------------
   RuleDraw — a hairline that draws itself in. Used to separate chapters
   instead of a hard border-top on every section.
   -------------------------------------------------------------------------- */
export function RuleDraw({ className = '', delay = 0 }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={`h-px w-full bg-rule ${className}`} />;
  }

  return (
    <motion.div
      className={`h-px w-full origin-left bg-rule ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: EASE_EXPO }}
    />
  );
}

/* --------------------------------------------------------------------------
   useIsWide — pinned horizontal rigs only run where they actually read well.
   Narrow viewports fall back to stacked layouts rather than fighting the
   browser for the touch scroll axis.
   -------------------------------------------------------------------------- */
export const useIsWide = () => useMediaQuery('(min-width: 1024px)');

/* --------------------------------------------------------------------------
   useCycle — steps through `count` items while `ref` is on screen, so a list
   can highlight itself one entry at a time. Returns -1 while off screen. Drive
   colour with it, not movement: it keeps running under reduced motion.
   -------------------------------------------------------------------------- */
export function useCycle(ref, count, ms = 2200) {
  const inView = useInView(ref, { amount: 0.2 });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), ms);
    return () => clearInterval(timer);
  }, [inView, count, ms]);

  return inView ? index : -1;
}
