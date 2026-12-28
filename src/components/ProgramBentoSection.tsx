import { motion } from 'framer-motion';
import {
  Gift,
  Globe,
  Headphones,
  HeartHandshake,
  MapPin,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ProgramBentoSection() {
  const { t } = useApp();

  return (
    <section id="program" className="relative z-10 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#231147]/70 px-4 py-1 text-xs font-bold text-[#F5E09B]">
            <Sparkles className="h-3.5 w-3.5" />
            {t.program.badge}
          </span>
          <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            {t.program.h2Start}
            <span className="text-gold-gradient whitespace-nowrap">{t.program.h2Gold}</span>
            {t.program.h2And}
            <span className="text-lavender-gradient whitespace-nowrap">{t.program.h2Lav}</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-12">
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-card-gold flex flex-col justify-between rounded-3xl p-6 md:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5E09B]/25 to-[#D4AF37]/10 text-[#F5E09B] ring-1 ring-[#D4AF37]/35">
                  <Gift className="h-6 w-6" />
                </div>
                <span className="inline-block rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#10B981]">
                  {t.program.forYou}
                </span>
              </div>
              <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
                {t.program.c1Title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8CEF2]/85">
                {t.program.c1Body}
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#D4AF37]/25 bg-[#120826]/70 px-4 py-3 text-xs font-bold text-[#F5E09B]">
              <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
              <span>{t.program.c1Foot}</span>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glass-card flex flex-col justify-between rounded-3xl p-6 md:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8CEF2]/15 text-[#D8CEF2] ring-1 ring-[#D8CEF2]/25">
                    <Globe className="h-6 w-6" />
                  </div>
                  <span className="inline-block rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#10B981]">
                    {t.program.forYou}
                  </span>
                </div>
                <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-bold text-[#F5E09B]">
                  Zero Inventory
                </span>
              </div>
              <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
                {t.program.c2Title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D8CEF2]/85">
                {t.program.c2Body}
              </p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2.5 text-center text-xs font-bold">
              {t.program.c2Pills.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-[#120826]/70 px-2 py-2.5 text-[#EFE9FA]"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="glass-card rounded-3xl p-6 md:col-span-6"
          >
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981] ring-1 ring-[#10B981]/30">
                <Headphones className="h-6 w-6" />
              </div>
              <span className="inline-block rounded-full bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#10B981]">
                {t.program.forYou}
              </span>
            </div>
            <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
              {t.program.c3Title}
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D8CEF2]/85">
              {t.program.c3Bullets.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5E09B]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card rounded-3xl border-[#9B8CC4]/30 p-6 md:col-span-6"
          >
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8CEF2]/15 text-[#F5E09B] ring-1 ring-[#D8CEF2]/25">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <span className="inline-block rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-bold text-[#F5E09B]">
                {t.program.onYou}
              </span>
            </div>
            <h3 className="font-display mt-4 text-2xl font-extrabold text-white">
              {t.program.c4Title}
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-[#D8CEF2]/85">
              {t.program.c4Bullets.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D8CEF2]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Card 5: Markets */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="glass-card-gold rounded-3xl p-6 sm:p-8 md:col-span-12"
          >
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F5E09B]">
                  <MapPin className="h-4 w-4" />
                  <span>{t.program.marketsBadge}</span>
                </div>
                <h3 className="font-display mt-2 text-xl font-black text-white sm:text-2xl">
                  {t.program.marketsTitle}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.program.markets.map((country) => (
                    <span
                      key={country}
                      className="rounded-full border border-[#D4AF37]/30 bg-[#120826]/80 px-3.5 py-1 text-xs font-bold text-[#EFE9FA]"
                    >
                      {country}
                    </span>
                  ))}
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#10B981]/15 px-3.5 py-1 text-xs font-extrabold text-[#10B981]">
                    <Sparkles className="h-3 w-3" />
                    {t.program.moreCountries}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#10B981]/35 bg-[#10B981]/10 p-5 lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold text-[#10B981]">
                  <Sparkles className="h-4 w-4" />
                  <span>{t.program.specialPathBadge}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE9FA]">
                  {t.program.specialPathBody}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
