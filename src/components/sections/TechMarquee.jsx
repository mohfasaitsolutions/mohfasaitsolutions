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
import { useCycle } from '../motion';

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

// Set at display size in the lead row.
const HEADLINERS = STACK.filter(({ name }) =>
  ['React', 'Next.js', 'Node.js', 'Python', 'AWS Cloud', 'Docker', 'OpenAI API', 'Claude API'].includes(name)
);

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
function VelocityRow({ items, baseVelocity = 2.2, renderItem }) {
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
    <div className="edge-fade overflow-hidden">
      <motion.div className="flex w-max whitespace-nowrap" style={{ x }}>
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <React.Fragment key={`${item.name}-${i}`}>{renderItem(item)}</React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}

// Spacing lives on the items, not in a flex gap, so half the track is exactly
// two copies of the list and the loop has no seam.
const headlineItem = ({ name, icon: Icon }) => (
  <span className="inline-flex items-center gap-5 pr-14 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.2] tracking-display text-ink md:pr-20">
    <Icon className="h-[0.72em] w-[0.72em] text-copper" />
    {name}
  </span>
);

const pillItem = ({ name, icon: Icon }) => (
  <span className="pr-3">
    <span className="inline-flex items-center gap-3 rounded-full border border-rule bg-paper px-6 py-3 text-sm font-medium text-ink">
      <Icon className="h-[18px] w-[18px] text-copper" />
      {name}
    </span>
  </span>
);

/* --------------------------------------------------------------------------
   StaticStack — the reduced-motion version. Nothing travels; a highlight steps
   from one technology to the next instead.
   -------------------------------------------------------------------------- */
function StaticStack() {
  const ref = useRef(null);
  const lit = useCycle(ref, STACK.length, 1100);

  return (
    <ul
      ref={ref}
      className="mx-auto flex max-w-[88rem] flex-wrap justify-center gap-3 px-6 md:px-12"
    >
      {STACK.map(({ name, icon: Icon }, i) => (
        <li
          key={name}
          className={`inline-flex items-center gap-3 rounded-full border px-6 py-3 text-sm font-medium ${
            i === lit ? 'border-copper bg-copper text-paper' : 'border-rule bg-paper text-ink'
          }`}
        >
          <Icon className={`h-[18px] w-[18px] ${i === lit ? 'text-paper' : 'text-copper'}`} />
          {name}
        </li>
      ))}
    </ul>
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
        <StaticStack />
      ) : (
        <div className="flex flex-col gap-8">
          <VelocityRow items={HEADLINERS} baseVelocity={-1.6} renderItem={headlineItem} />
          <VelocityRow items={STACK} baseVelocity={1.3} renderItem={pillItem} />
        </div>
      )}
    </section>
  );
}
