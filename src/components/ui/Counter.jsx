'use client';

import { useState, useEffect } from 'react';
import { useReducedMotion } from '../motion';


/* --------------------------------------------------------------------------
   Counter — counts on an expo-out curve rather than linearly, so the number
   arrives the way the rest of the page moves. The server renders the final
   figure, so search engines never read a zero. Under reduced motion it simply
   renders its final value.
   -------------------------------------------------------------------------- */
export default function Counter({ target, suffix = '', decimals = 0, run }) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    if (!run) {
      setValue(0);
      return;
    }

    let frame = 0;
    let start = null;
    const duration = 1800;
    const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const tick = (now) => {
      if (start === null) start = now;
      const t = Math.min((now - start) / duration, 1);
      setValue(easeOutExpo(t) * target);
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, reduced, target]);

  return (
    <>
      {value.toFixed(decimals)}
      <span className="text-copper">{suffix}</span>
    </>
  );
}
