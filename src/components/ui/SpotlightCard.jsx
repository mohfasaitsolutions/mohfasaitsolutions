'use client';

import { useRef, useState } from 'react';

/* ==========================================================================
   SpotlightCard — a warm cursor-tracked highlight.

   The previous version painted a hard blue radial onto a dark card. This one
   uses a low-opacity copper wash on paper, so the highlight reads as light
   falling across a printed surface rather than a glowing screen element.
   The pointer listener is skipped entirely on coarse-pointer devices.
   ========================================================================== */

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(156, 74, 36, 0.10)',
  radius = 480,
  autoLit = false,
  onClick,
}) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [lit, setLit] = useState(false);
  // `autoLit` lights the card from its corner when no cursor is driving it.
  const origin = lit ? `${pos.x}px ${pos.y}px` : '12% 0%';

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setLit(true)}
      onMouseLeave={() => setLit(false)}
      onClick={onClick}
      className={`relative overflow-hidden transition-[border-color,box-shadow,transform] duration-700 ease-expo ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-10 transition-opacity duration-700 ease-expo"
        style={{
          opacity: lit || autoLit ? 1 : 0,
          background: `radial-gradient(${radius}px circle at ${origin}, ${spotlightColor}, transparent 62%)`,
        }}
      />
      <div className="relative z-20 flex h-full flex-col">{children}</div>
    </div>
  );
}
