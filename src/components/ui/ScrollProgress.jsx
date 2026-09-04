import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/* A single copper hairline across the top edge. Driven by a spring rather
   than by scroll-event state writes, so it does not re-render per frame. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 340,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[9997] h-px origin-left bg-copper"
      style={{ scaleX }}
    />
  );
}
