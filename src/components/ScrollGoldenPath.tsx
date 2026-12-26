import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function ScrollGoldenPath() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  const orbY = useTransform(smoothProgress, [0, 1], ['2%', '98%']);

  return (
    <>
      {/* Top golden progress hairline */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: 'right center' }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] bg-gradient-to-l from-[#F5E09B] via-[#D4AF37] to-[#10B981] shadow-[0_0_16px_rgba(212,175,55,0.85)]"
      />

      {/* Side continuous scroll-drawn golden spine (desktop & tablet) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-20 bottom-10 right-4 z-20 hidden w-8 flex-col items-center opacity-75 lg:flex"
      >
        <svg
          className="h-full w-full overflow-visible"
          viewBox="0 0 32 1000"
          preserveAspectRatio="none"
          fill="none"
        >
          <defs>
            <linearGradient id="goldenSpineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5E09B" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
            <filter id="goldGlow" x="-60%" y="-10%" width="220%" height="120%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dimmed track */}
          <path
            d="M16 0 C 26 140, 6 280, 16 420 C 26 560, 6 700, 16 840 C 22 920, 16 960, 16 1000"
            stroke="rgba(216, 206, 242, 0.14)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Live scroll-drawn golden path */}
          <motion.path
            d="M16 0 C 26 140, 6 280, 16 420 C 26 560, 6 700, 16 840 C 22 920, 16 960, 16 1000"
            stroke="url(#goldenSpineGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#goldGlow)"
            style={{ pathLength: smoothProgress }}
          />
        </svg>

        {/* Moving golden beacon */}
        <motion.div
          style={{ top: orbY }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="h-3.5 w-3.5 rounded-full bg-[#F5E09B] shadow-[0_0_20px_6px_rgba(212,175,55,0.85)] ring-4 ring-[#D4AF37]/25" />
        </motion.div>
      </div>
    </>
  );
}
