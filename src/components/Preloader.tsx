import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_CONFIG } from '../config';
import { useApp } from '../context/AppContext';

interface PreloaderProps {
  progress: number;
  done: boolean;
}

const BASE_GREETINGS = [
  { text: 'مرحباً', lang: 'AR' },
  { text: 'Hello', lang: 'EN' },
  { text: 'Merhaba', lang: 'TR' },
  { text: 'Bonjour', lang: 'FR' },
  { text: 'Hola', lang: 'ES' },
  { text: 'Ciao', lang: 'IT' },
  { text: 'Hallo', lang: 'DE' },
  { text: 'こんにちは', lang: 'JP' },
];

export function Preloader({ progress, done }: PreloaderProps) {
  const { t } = useApp();
  const [index, setIndex] = useState(0);
  const [sequenceFinished, setSequenceFinished] = useState(false);

  const greetings = [
    ...BASE_GREETINGS.map((g) => ({ ...g, final: false })),
    { text: t.preloader.finalWord, lang: 'FINAL', final: true },
  ];

  useEffect(() => {
    if (index < greetings.length - 1) {
      // Fast, rhythmic Awwwards pacing (first word slightly longer, middle words snappy)
      const delay = index === 0 ? 320 : 155;
      const timer = window.setTimeout(() => setIndex((i) => i + 1), delay);
      return () => window.clearTimeout(timer);
    }

    // Hold final greeting for a graceful beat before lifting the curtain
    const finalTimer = window.setTimeout(() => setSequenceFinished(true), 780);
    return () => window.clearTimeout(finalTimer);
  }, [index, greetings.length]);

  const shouldHide = sequenceFinished && done;
  const current = greetings[index] ?? greetings[greetings.length - 1];

  return (
    <AnimatePresence>
      {!shouldHide && (
        <motion.div
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#120826] px-6 text-center"
        >
          {/* Velvet golden ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-96 w-96 rounded-full bg-[#D4AF37]/16 blur-[130px]"
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* Subtle rotating halo emblem */}
            <div className="mb-7 relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
              <div className="conic-gold-halo absolute inset-0" aria-hidden="true" />
              <div className="relative h-[74px] w-[74px] overflow-hidden rounded-full bg-[#180B33] shadow-[0_0_40px_rgba(212,175,55,0.35)] sm:h-[90px] sm:w-[90px]">
                <img
                  src={BRAND_CONFIG.logoPath}
                  alt={BRAND_CONFIG.ownerNameAr}
                  className="logo-blend h-full w-full scale-105 object-cover"
                />
              </div>
            </div>

            {/* Rapid Multilingual Greeting Display */}
            <div className="flex min-h-[86px] items-center justify-center sm:min-h-[110px]">
              <motion.div
                key={current.text}
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: current.final ? 0.35 : 0.14, ease: 'easeOut' }}
                className="flex items-center gap-3"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-[#F5E09B] shadow-[0_0_16px_#F5E09B]" />
                <span
                  className={
                    current.final
                      ? 'outlined-display-text text-5xl font-bold sm:text-7xl'
                      : 'font-hero text-3xl font-bold text-[#EFE9FA] sm:text-5xl'
                  }
                >
                  {current.text}
                </span>
              </motion.div>
            </div>

            {/* Subtle subtitle under final "أهلاً بك" */}
            <div className="mt-2 h-6">
              {current.final && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs font-semibold text-[#D8CEF2]/85 sm:text-sm"
                >
                  {t.preloader.subtitle}
                </motion.p>
              )}
            </div>

            {/* Minimal gold progress hairline */}
            <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-white/10 sm:w-64">
              <div
                className="h-full bg-gradient-to-l from-[#F5E09B] via-[#D4AF37] to-[#10B981] transition-[width] duration-200"
                style={{ width: `${Math.min(100, Math.max(8, progress))}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
