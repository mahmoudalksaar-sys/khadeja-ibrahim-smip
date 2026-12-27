import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Zap,
  Globe,
  Coffee,
  BarChart3,
  Bell,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

export function JourneyNodesSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="relative z-10 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#231147]/70 px-4 py-1 text-xs font-bold text-[#F5E09B]">
            <Sparkles className="h-3.5 w-3.5" />
            المرحلة 03 • رحلتك في 4 خطوات
          </span>
          <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            كيف تبدأ رحلتك <span className="text-gold-gradient">بأبسط خطوات ممكنة؟</span>
          </h2>
          <p className="mt-4 text-base text-[#D8CEF2]/80">
            شاهد كيف يتدفق المسار الذهبي من لحظة التسجيل حتى استلام أرباحك.
          </p>
        </motion.div>

        {/* Scroll-Driven Timeline Container */}
        <div ref={containerRef} className="relative mt-12 sm:mt-16">
          {/* Center Golden Vertical Track (desktop) / Right Track (mobile RTL) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 right-4 w-1 rounded-full bg-white/10 sm:right-6 md:right-1/2 md:translate-x-1/2"
          >
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: 'top center' }}
              className="h-full w-full rounded-full bg-gradient-to-b from-[#F5E09B] via-[#D4AF37] to-[#10B981] shadow-[0_0_20px_rgba(212,175,55,0.8)]"
            />
          </div>

          <div className="space-y-12 md:space-y-16">
            {/* NODE 1: 3-Minute Registration */}
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative grid grid-cols-1 items-center gap-6 pr-16 md:grid-cols-2 md:gap-12 md:pr-0"
            >
              {/* Glowing Node Dot */}
              <div className="absolute top-6 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F5E09B] bg-[#120826] text-xs font-black text-[#F5E09B] shadow-[0_0_24px_rgba(212,175,55,0.85)] md:top-1/2 md:right-1/2 md:translate-x-1/2 md:-translate-y-1/2">
                1
              </div>

              <div className="glass-card-gold rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/20 text-[#F5E09B] ring-1 ring-[#D4AF37]/40">
                    <Zap className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#10B981]">الخطوة الأولى • 3 دقائق</span>
                    <h3 className="font-display text-xl font-black text-white">سجّل مجاناً</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#EFE9FA]/90">
                  تعبئة طلب الانضمام المجاني في 3 دقائق فقط — <strong className="text-[#F5E09B]">0 شراء شخصي مطلوب</strong> — وتتم مراجعة وتوثيق حسابك خلال 24 ساعة.
                </p>
              </div>

              <div className="hidden md:flex md:justify-start">
                <div className="glass-card flex items-center gap-4 rounded-2xl px-5 py-4">
                  <CheckCircle2 className="h-8 w-8 text-[#10B981]" />
                  <div>
                    <div className="text-sm font-extrabold text-white">توثيق سريع خلال 24 ساعة</div>
                    <div className="text-xs text-[#D8CEF2]/75">انضمام فوري دون أي تعقيدات ورقية</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* NODE 2: Ready Link-in-Bio Store Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative grid grid-cols-1 items-center gap-6 pr-16 md:grid-cols-2 md:gap-12 md:pr-0"
            >
              <div className="absolute top-6 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F5E09B] bg-[#120826] text-xs font-black text-[#F5E09B] shadow-[0_0_24px_rgba(212,175,55,0.85)] md:top-1/2 md:right-1/2 md:translate-x-1/2 md:-translate-y-1/2">
                2
              </div>

              {/* Miniature Glowing Phone Store Mockup */}
              <div className="order-2 md:order-1">
                <div className="glass-card mx-auto max-w-xs rounded-[28px] border-[#D4AF37]/30 p-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px] text-[#D8CEF2]/80">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#F5E09B]">
                      <ExternalLink className="h-3.5 w-3.5" />
                      dxn.link/your-name
                    </span>
                    <span className="rounded-full bg-[#10B981]/20 px-2 py-0.5 text-[10px] font-bold text-[#10B981]">
                      جاهز للعمل
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {[
                      '/products/lingzhi-3in1.jpg',
                      '/products/ganozhi-soap.jpg',
                      '/products/spirulina.jpg',
                    ].map((src, i) => (
                      <div key={i} className="overflow-hidden rounded-xl border border-white/10">
                        <img src={src} alt="منتج DXN" className="aspect-square w-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 rounded-xl bg-[#120826]/80 px-3 py-2 text-center text-[11px] font-semibold text-[#D8CEF2]">
                    الشحن والتوصيل والتسعير تلقائياً عبر DXN
                  </div>
                </div>
              </div>

              <div className="glass-card-gold order-1 rounded-3xl p-6 sm:p-7 md:order-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D8CEF2]/15 text-[#D8CEF2] ring-1 ring-[#D8CEF2]/30">
                    <Globe className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#F5E09B]">الخطوة الثانية • Link in Bio</span>
                    <h3 className="font-display text-xl font-black text-white">استلم موقعك وشارك</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#EFE9FA]/90">
                  تستلم موقعك الشخصي وكودك الخاص مجاناً، تضعه في البايو، وتتولى DXN المخزون والشحن والتسعير بالكامل (<strong className="text-[#10B981]">0 مخزون • 0 شحن</strong>).
                </p>
              </div>
            </motion.div>

            {/* NODE 3: Lifestyle & Daily Routine */}
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative grid grid-cols-1 items-center gap-6 pr-16 md:grid-cols-2 md:gap-12 md:pr-0"
            >
              <div className="absolute top-6 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#F5E09B] bg-[#120826] text-xs font-black text-[#F5E09B] shadow-[0_0_24px_rgba(212,175,55,0.85)] md:top-1/2 md:right-1/2 md:translate-x-1/2 md:-translate-y-1/2">
                3
              </div>

              <div className="glass-card-gold rounded-3xl p-6 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/20 text-[#F5E09B] ring-1 ring-[#D4AF37]/40">
                    <Coffee className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#F5E09B]">الخطوة الثالثة • أسلوب الحياة</span>
                    <h3 className="font-display text-xl font-black text-white">شارك روتينك بعفوية</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#EFE9FA]/90">
                  لا تبع منتجات بأسلوب تقليدي.. فقط شارك قهوتك الصباحية أو روتين العناية والمكملات بصدق وشفافية دون تغيير هوية محتواك.
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 md:justify-start">
                {[
                  { img: '/products/lingzhi-black.jpg', label: 'قهوة الصباح' },
                  { img: '/products/ganozhi-soap.jpg', label: 'العناية بالبشرة' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="glass-card w-36 overflow-hidden rounded-2xl p-2 text-center"
                  >
                    <img
                      src={item.img}
                      alt={item.label}
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                    <div className="mt-2 text-xs font-bold text-[#F5E09B]">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* NODE 4: Live Dashboard & Earnings */}
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative grid grid-cols-1 items-center gap-6 pr-16 md:grid-cols-2 md:gap-12 md:pr-0"
            >
              <div className="absolute top-6 right-2.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#10B981] bg-[#120826] text-xs font-black text-[#10B981] shadow-[0_0_24px_rgba(16,185,129,0.85)] md:top-1/2 md:right-1/2 md:translate-x-1/2 md:-translate-y-1/2">
                4
              </div>

              {/* Animated Rising Bars + Live Notification Ping */}
              <div className="order-2 md:order-1">
                <div className="glass-card mx-auto max-w-sm rounded-3xl border-[#10B981]/30 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#D8CEF2]">لوحة التحكم المباشرة</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 px-2.5 py-1 text-[11px] font-bold text-[#10B981]">
                      <Bell className="h-3 w-3" />
                      +11 AED طلب جديد
                    </span>
                  </div>
                  <div className="mt-5 flex h-24 items-end justify-between gap-2 px-2">
                    {[32, 48, 42, 65, 78, 96].map((height, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ height: 10 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, delay: idx * 0.08 }}
                        className={`w-full rounded-t-lg ${
                          idx === 5
                            ? 'bg-gradient-to-t from-[#D4AF37] to-[#10B981] shadow-[0_0_18px_rgba(16,185,129,0.5)]'
                            : 'bg-gradient-to-t from-[#2E195C] to-[#D4AF37]/75'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[11px] text-[#D8CEF2]/70">
                    <span>النقرات والمبيعات</span>
                    <span className="font-bold text-[#F5E09B]">نمو شهري متصاعد ↑</span>
                  </div>
                </div>
              </div>

              <div className="glass-card-gold order-1 rounded-3xl p-6 sm:p-7 md:order-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981] ring-1 ring-[#10B981]/35">
                    <BarChart3 className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#10B981]">الخطوة الرابعة • التتبع والربح</span>
                    <h3 className="font-display text-xl font-black text-white">تتبّع أرباحك وانمُ</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#EFE9FA]/90">
                  راقب النقرات والمبيعات والأعضاء المسجلين لحظة بلحظة عبر لوحة التحكم، واحصل على أرباحك بأمان وسرعة مع نمو مستمر.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
