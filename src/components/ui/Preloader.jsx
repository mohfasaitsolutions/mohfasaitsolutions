import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { EASE_EXPO } from '../motion';

/* ==========================================================================
   PRELOADER — an editorial title card, not a spinner.

   The counter is set in the display serif at full scale, and the curtain
   leaves as a wipe: content fades, then the cream panel lifts off the top
   edge on a long expo curve, handing straight into the hero reveal.
   ========================================================================== */

export default function Preloader({ isLoading }) {
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setProgress(100);
      return;
    }
    const start = performance.now();
    const duration = 1500;
    let frame = requestAnimationFrame(function tick(now) {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [reduced]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex select-none flex-col justify-between bg-canvas p-7 md:p-14"
          initial={false}
          exit={{ y: '-100%' }}
          transition={{ duration: 1.05, ease: EASE_EXPO }}
        >
          <div className="flex items-center justify-between">
            <span className="eyebrow">Mohfasa IT Solutions</span>
            <span className="eyebrow">Build faster</span>
          </div>

          <div className="flex items-end justify-between gap-8">
            <p className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-display text-ink">
              Custom software,
              <br />
              <em className="italic text-copper">built faster.</em>
            </p>

            <span className="font-display text-[clamp(3rem,9vw,8rem)] leading-none tracking-display text-ink tabular-nums">
              {progress}
            </span>
          </div>

          <div>
            <div className="h-px w-full bg-rule">
              <motion.div
                className="h-px origin-left bg-copper"
                style={{ scaleX: progress / 100 }}
              />
            </div>
            <p className="eyebrow mt-4">
              India &nbsp;/&nbsp; Dubai &nbsp;/&nbsp; USA
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
