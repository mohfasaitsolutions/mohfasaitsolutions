'use client';

import { useEffect, useRef } from 'react';
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { EASE_EXPO, useReducedMotion } from '../motion';
import { MARK, MARK_VIEWBOX } from './mark';

/* ==========================================================================
   BRAND STACK — the Mohfasa mark as a stack of 3D plates.

   Pure inline SVG and CSS 3D: no image request, nothing to wait for. The
   plates lift apart as the page opens, breathe and sway while idle,
   lean towards the pointer, and close back into a single mark as the hero
   scrolls away.
   ========================================================================== */

// Bottom to top.
const PLATES = [
  { fill: '#1B1714', stroke: '#1B1714' },
  { fill: 'rgba(156,74,36,0.16)', stroke: '#9C4A24' },
  { fill: '#FCFAF6', stroke: 'rgba(27,23,20,0.28)' },
  { fill: 'rgba(156,74,36,0.16)', stroke: '#9C4A24' },
  { fill: '#9C4A24', stroke: '#B85E33' },
];

const SPRING = { stiffness: 90, damping: 20, mass: 0.6 };

function Plate({ plate, index, spread }) {
  // Centred on zero so the stack opens around its own middle.
  const z = useTransform(spread, (s) => (index - (PLATES.length - 1) / 2) * s);

  return (
    <motion.svg
      viewBox={MARK_VIEWBOX}
      className="absolute inset-0 h-full w-full overflow-visible"
      style={{ z }}
    >
      <path
        d={MARK}
        fill={plate.fill}
        stroke={plate.stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export default function BrandStack({ className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['center center', 'end start'] });
  const opened = useMotionValue(0);
  useEffect(() => opened.set(1), [opened]);
  const spreadTarget = useTransform(() => 4 + opened.get() * 58 * (1 - scrollYProgress.get()));
  const spreadSpring = useSpring(spreadTarget, SPRING);
  const breath = useMotionValue(1);
  const spreadLive = useTransform(() => spreadSpring.get() * breath.get());
  const spreadStatic = useMotionValue(62);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const lean = useSpring(useTransform(px, [-0.5, 0.5], [-44, -24]), SPRING);
  const sway = useMotionValue(0);
  const rotateZ = useTransform(() => lean.get() + sway.get());
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [62, 48]), SPRING);

  useAnimationFrame((t) => {
    // Progress reaches 1 once the hero has left the screen.
    if (reduced || scrollYProgress.get() >= 1) return;
    breath.set(1 + 0.16 * Math.sin(t / 1300));
    sway.set(9 * Math.sin(t / 2600));
  });

  const onPointerMove = (e) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const box = ref.current.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width - 0.5);
    py.set((e.clientY - box.top) / box.height - 0.5);
  };
  const onPointerLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className={`relative flex items-center justify-center ${className}`}
      style={{ perspective: 1500 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <motion.div
        className="relative aspect-[972/850] w-[78%] max-w-[30rem]"
        style={{ rotateX, rotateZ, transformStyle: 'preserve-3d' }}
      >
        {/* Contact shadow, on the plane below the lowest plate */}
        <div
          className="absolute inset-[8%] rounded-full bg-[radial-gradient(closest-side,rgba(27,23,20,0.30),transparent)]"
          style={{ transform: 'translateZ(-170px)' }}
        />
        {PLATES.map((plate, i) => (
          <Plate key={i} plate={plate} index={i} spread={reduced ? spreadStatic : spreadLive} />
        ))}
      </motion.div>
    </motion.div>
  );
}
