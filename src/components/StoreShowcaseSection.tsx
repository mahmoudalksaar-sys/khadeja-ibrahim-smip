import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Store,
  Share2,
  MousePointerClick,
  ShoppingBag,
  Coins,
  ArrowLeft,
  Info,
  Maximize2,
  X,
  Package,
  HeartPulse,
} from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

const STORE_STEPS = [
  { num: '01', label: 'مشاركة الرابط', icon: Share2 },
  { num: '02', label: 'زيارة المتجر', icon: MousePointerClick },
  { num: '03', label: 'شراء أو تسجيل', icon: ShoppingBag },
  { num: '04', label: 'استحقاق العمولات', icon: Coins },
];

export function StoreShowcaseSection() {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="store-preview" className="relative z-10 py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Global Product Assortment Stats (743 & 192) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <div className="glass-card-gold shimmer-gold rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/20 text-[#F5E09B] ring-1 ring-[#D4AF37]/40">
                <Package className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold text-[#F5E09B] sm:text-sm">
                عدد أصناف المنتجات عالميًا
              </span>
            </div>
            <div className="font-display mt-4 text-5xl font-black text-gold-gradient sm:text-6xl">
              <AnimatedCounter target={743} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
              تشكيلة متنوعة من الأغذية والمشروبات والمكملات والعناية الشخصية ومنتجات الحياة اليومية.
            </p>
          </div>

          <div className="glass-card rounded-3xl border-[#10B981]/30 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981] ring-1 ring-[#10B981]/35">
                <HeartPulse className="h-6 w-6" />
              </div>
              <span className="text-xs font-bold text-[#10B981] sm:text-sm">
                المنتجات الصحية والمكملات الغذائية
              </span>
            </div>
            <div className="font-display mt-4 text-5xl font-black text-white sm:text-6xl">
              <AnimatedCounter target={192} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
              صنفًا من المنتجات الصحية والمكملات الغذائية.
            </p>
            <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-[#D8CEF2]/70">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF37]" />
              <span>
                وفق عرض DXN للمستثمرين للربع الثاني من السنة المالية 2027. يختلف توفر الأصناف حسب السوق.
              </span>
            </p>
          </div>
        </motion.div>

        {/* Real Influencer Store Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="glass-card-gold mt-10 overflow-hidden rounded-3xl p-5 sm:p-9"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#120826]/75 px-4 py-1 text-xs font-bold text-[#F5E09B]">
              <Store className="h-3.5 w-3.5" />
              متجرك الإلكتروني
            </span>
            <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:text-4xl">
              شاهد نموذجًا حقيقيًا <span className="text-gold-gradient">للمتجر</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#D8CEF2]/85 sm:text-base">
              واجهة عرض المنتجات في متجر شخصي للمؤثرين.
            </p>
          </div>

          {/* Sleek Browser Window Frame around Real Store Screenshot */}
          <div className="mt-7 overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#0F0621] shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:rounded-3xl">
            {/* Browser Top Chrome */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#1A0D35]/90 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="rounded-full border border-white/10 bg-[#120826]/80 px-3.5 py-1 text-[11px] font-semibold text-[#F5E09B]" dir="ltr">
                dxn.link/your-store
              </div>
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/15 px-2.5 py-1 text-[11px] font-bold text-[#F5E09B] transition-colors hover:bg-[#D4AF37]/25"
              >
                <Maximize2 className="h-3 w-3" />
                <span className="hidden sm:inline">تكبير</span>
              </button>
            </div>

            {/* Real Store Screenshot */}
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="group relative block w-full cursor-zoom-in overflow-hidden bg-white"
              aria-label="تكبير صورة نموذج المتجر الإلكتروني"
            >
              <img
                src="/products/store-preview.jpg"
                alt="نموذج حقيقي لواجهة متجر DXN الشخصي للمؤثرين"
                loading="lazy"
                className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </button>
          </div>

          {/* Official Market Note */}
          <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-[#D8CEF2]/75 sm:text-sm">
            <Info className="h-4 w-4 shrink-0 text-[#D4AF37]" />
            <span>لقطة من سوق تركيا؛ قد تختلف الأسعار والمنتجات المتاحة حسب الدولة والوقت.</span>
          </p>

          {/* 4-Step Flow Strip: مشاركة الرابط -> زيارة المتجر -> شراء أو تسجيل -> استحقاق العمولات */}
          <div className="mt-8 border-t border-white/10 pt-7">
            <div className="mb-4 text-center text-xs font-extrabold text-[#F5E09B] sm:text-sm">
              آلية العمل داخل متجرك في 4 خطوات بسيطة:
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {STORE_STEPS.map((step, idx) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="relative flex flex-col items-center rounded-2xl border border-[#D4AF37]/25 bg-[#120826]/80 px-3 py-4 text-center sm:px-4 sm:py-5"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5E09B]/20 to-[#D4AF37]/10 text-[#F5E09B] ring-1 ring-[#D4AF37]/40">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="mt-2.5 text-[11px] font-bold text-[#10B981]">
                      الخطوة {step.num}
                    </span>
                    <h3 className="font-display mt-0.5 text-sm font-black text-white sm:text-base">
                      {step.label}
                    </h3>

                    {/* Connecting Arrow on Desktop (RTL: points left to next step) */}
                    {idx < STORE_STEPS.length - 1 && (
                      <ArrowLeft
                        aria-hidden="true"
                        className="absolute top-1/2 -left-3.5 z-10 hidden h-5 w-5 -translate-y-1/2 text-[#F5E09B] lg:block"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal for Full-Resolution Store Preview */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(false)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#080314]/90 p-3 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl border border-[#D4AF37]/40 bg-[#120826] p-2 sm:p-3"
            >
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="إغلاق"
                className="sticky top-2 left-2 z-10 mr-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#120826]/90 text-white hover:border-[#F5E09B] hover:text-[#F5E09B]"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src="/products/store-preview.jpg"
                alt="نموذج حقيقي لواجهة متجر DXN الشخصي للمؤثرين"
                className="mt-1 w-full rounded-xl object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
