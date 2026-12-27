import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG } from '../config';

interface PreloaderProps {
  progress: number;
  done: boolean;
}

export function Preloader({ progress, done }: PreloaderProps) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#120826] px-6 text-center"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#D4AF37]/15 blur-[110px]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <div className="conic-gold-halo absolute inset-0" aria-hidden="true" />
              <div className="relative h-[106px] w-[106px] overflow-hidden rounded-full bg-[#180B33] shadow-[0_0_45px_rgba(212,175,55,0.35)]">
                <img
                  src={BRAND_CONFIG.logoPath}
                  alt={BRAND_CONFIG.ownerNameAr}
                  className="logo-blend h-full w-full scale-105 object-cover"
                />
              </div>
            </div>

            <p className="font-display mt-5 text-sm font-bold text-[#F5E09B] sm:text-base">
              {BRAND_CONFIG.ownerNameAr} • {BRAND_CONFIG.taglineEn}
            </p>

            {/* Giant numeric 0% -> 100% counter */}
            <div className="font-display mt-3 text-5xl font-black text-gold-gradient tabular-nums sm:text-6xl">
              {Math.min(100, Math.max(0, Math.round(progress)))}%
            </div>

            {/* Minimal gold progress bar */}
            <div className="mt-5 h-[3px] w-56 overflow-hidden rounded-full bg-white/10 sm:w-72">
              <motion.div
                className="h-full bg-gradient-to-l from-[#F5E09B] via-[#D4AF37] to-[#10B981]"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>

            <span className="mt-3 text-xs text-[#D8CEF2]/65">
              جاري تجهيز التجربة التفاعلية...
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
