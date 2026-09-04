import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiNestjs, SiLaravel, SiPython, SiFastapi,
  SiDocker, SiPostgresql, SiMongodb, SiRedis, SiTypescript, SiTailwindcss,
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { FiCpu, FiTerminal } from 'react-icons/fi';

const STACK = [
  { name: 'React', icon: SiReact },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'NestJS', icon: SiNestjs },
  { name: 'Laravel', icon: SiLaravel },
  { name: 'Python', icon: SiPython },
  { name: 'FastAPI', icon: SiFastapi },
  { name: 'AWS Cloud', icon: FaAws },
  { name: 'Docker', icon: SiDocker },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Redis', icon: SiRedis },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'TailwindCSS', icon: SiTailwindcss },
  { name: 'OpenAI API', icon: FiCpu },
  { name: 'Claude API', icon: FiTerminal },
];

// Kept local rather than imported, so the row cannot break if the animation
// library reshuffles its utility exports.
const wrap = (min, max, v) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/* --------------------------------------------------------------------------
   VelocityRow — the row drifts on its own, but scroll velocity modulates both
   its speed and its direction: scroll down and it accelerates, scroll back up
   and it reverses. The page and the marquee are driven by the same gesture.
   -------------------------------------------------------------------------- */
function VelocityRow({ items, baseVelocity = 2.2, className = '' }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smooth = useSpring(scrollVelocity, { damping: 50, stiffness: 380 });
  const velocityFactor = useTransform(smooth, [0, 1200], [0, 4], { clamp: false });
  const direction = useRef(1);

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_t, delta) => {
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = -1;
    else if (factor > 0) direction.current = 1;
    moveBy += direction.current * moveBy * Math.abs(factor);
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className={`edge-fade overflow-hidden ${className}`}>
      <motion.div className="flex w-max gap-3 whitespace-nowrap" style={{ x }}>
        {[...items, ...items, ...items, ...items].map((item, i) => {
          const Icon = item.icon;
          return (
            <span
              key={`${item.name}-${i}`}
              className="inline-flex items-center gap-3 rounded-full border border-rule bg-paper px-6 py-3 text-sm font-medium text-ink shadow-ambient"
            >
              <Icon className="h-[18px] w-[18px] text-copper" />
              {item.name}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ==========================================================================
   TECH MARQUEE — connective tissue between chapters, deliberately shorter
   than the sections around it.
   ========================================================================== */

export default function TechMarquee() {
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Enterprise technology stack and infrastructure"
      className="relative select-none overflow-hidden border-y border-rule bg-canvas-deep py-20"
    >
      <p className="eyebrow mb-10 text-center">Enterprise-grade stack & infrastructure</p>

      {reduced ? (
        <ul className="mx-auto flex max-w-[88rem] flex-wrap justify-center gap-3 px-6 md:px-12">
          {STACK.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.name}
                className="inline-flex items-center gap-3 rounded-full border border-rule bg-paper px-6 py-3 text-sm font-medium text-ink"
              >
                <Icon className="h-[18px] w-[18px] text-copper" />
                {item.name}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="flex flex-col gap-3">
          <VelocityRow items={STACK} baseVelocity={2.2} />
          <VelocityRow items={[...STACK].reverse()} baseVelocity={-1.7} />
        </div>
      )}
    </section>
  );
}
