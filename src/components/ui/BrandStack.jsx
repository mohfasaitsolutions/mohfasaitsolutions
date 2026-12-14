import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { EASE_EXPO } from '../motion';

/* ==========================================================================
   BRAND STACK — the Mohfasa mark as a stack of 3D plates.

   Pure inline SVG and CSS 3D: no image request, nothing to wait for. The
   plates lift apart once the preloader clears, breathe and sway while idle,
   lean towards the pointer, and close back into a single mark as the hero
   scrolls away.
   ========================================================================== */

const MARK =
  'M652 606Q646 597 654 589L672 572Q683 564 692 574L955 946Q966 960 977 946L1240 574Q1248 564 1260 570L1284 589Q1293 597 1287 607L1186 748C1170 784 1190 826 1229 835L1236 833L1379 760Q1392 755 1397 768L1426 864Q1428 874 1420 880L1236 986C1180 1019 1146 1078 1146 1143L1146 1352Q1146 1364 1134 1364L1080 1364Q1069 1364 1067 1354L999 1045C992 1008 940 1008 933 1045L865 1354Q863 1364 852 1364L797 1364Q785 1364 785 1352L785 1143C785 1078 750 1019 695 986L512 880Q503 874 506 864L542 768Q547 755 561 760L695 833L704 835C741 826 761 784 747 750Z';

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
      viewBox="480 540 972 850"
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

export default function BrandStack({ ready = true, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['center center', 'end start'] });
  const spreadTarget = useTransform(scrollYProgress, [0, 1], [ready ? 62 : 4, 4]);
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
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: ready || reduced ? 1 : 0 }}
      transition={{ duration: 1, delay: 0.25, ease: EASE_EXPO }}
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
