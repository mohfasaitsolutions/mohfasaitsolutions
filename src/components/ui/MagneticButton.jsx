'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '../motion';

/* ==========================================================================
   MagneticButton — the cursor pulls the button, and the label trails it.

   The previous version wrote cursor position into React state on every
   mousemove, re-rendering the component each frame. This drives two motion
   values through springs instead, so the pull happens off the React render
   path and settles with real physics rather than a CSS duration.

   Disabled under reduced motion and on coarse pointers.
   ========================================================================== */

const VARIANTS = {
  primary:
    'bg-espresso text-paper shadow-lift hover:bg-copper hover:shadow-copper',
  secondary:
    'bg-paper text-ink border border-rule hover:border-copper hover:text-copper shadow-ambient',
  outline:
    'bg-transparent text-ink border border-rule-strong hover:border-copper hover:text-copper',
  inverse:
    'bg-paper text-espresso hover:bg-copper hover:text-paper shadow-lift',
};

export default function MagneticButton({
  children,
  className = '',
  onClick,
  variant = 'primary',
  strength = 0.32,
  ...props
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const labelX = useMotionValue(0);
  const labelY = useMotionValue(0);

  const spring = { stiffness: 260, damping: 22, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const lx = useSpring(labelX, { stiffness: 200, damping: 20, mass: 0.5 });
  const ly = useSpring(labelY, { stiffness: 200, damping: 20, mass: 0.5 });

  const handleMove = (e) => {
    if (reduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const dx = e.clientX - (left + width / 2);
    const dy = e.clientY - (top + height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
    // The label lags behind the shell — a small parallax that sells the pull.
    labelX.set(dx * strength * 0.4);
    labelY.set(dy * strength * 0.4);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
    labelX.set(0);
    labelY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      style={reduced ? undefined : { x: sx, y: sy }}
      whileTap={reduced ? undefined : { scale: 0.96 }}
      className={`relative inline-flex select-none items-center justify-center rounded-control px-7 py-4 text-sm font-semibold transition-colors duration-500 ease-expo ${
        VARIANTS[variant] || VARIANTS.primary
      } ${className}`}
      {...props}
    >
      <motion.span
        className="relative z-10 flex items-center gap-2.5"
        style={reduced ? undefined : { x: lx, y: ly }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}
