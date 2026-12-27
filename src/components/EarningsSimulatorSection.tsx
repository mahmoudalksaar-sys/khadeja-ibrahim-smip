import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Coins,
  Users,
  Award,
  Handshake,
  Calculator,
  Sparkles,
  Info,
  TrendingUp,
} from 'lucide-react';
import { TiltCard } from './TiltCard';

export function EarningsSimulatorSection() {
  const [followers, setFollowers] = useState(50000);
  const splitRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: splitRef,
    offset: ['start 85%', 'end 50%'],
  });
  const branchProgress = useTransform(scrollYProgress, [0, 1], [0.1, 1]);

  // Formula: 0.5% conservative monthly conversion rate x $3 USD average retail profit
  const estimatedOrders = Math.round(followers * 0.005);
  const monthlyRetailUSD = Math.round(estimatedOrders * 3);
  const annualRetailUSD = monthlyRetailUSD * 12;

  const sliderPercent = ((followers - 10000) / (500000 - 10000)) * 100;

  return (
    <section id="earnings" className="relative z-10 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#231147]/70 px-4 py-1 text-xs font-bold text-[#F5E09B]">
            <Sparkles className="h-3.5 w-3.5" />
            نموذج الأرباح
          </span>
          <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            مسارات متعددة.{' '}
            <span className="text-gold-gradient">قيمة تتجاوز الإعلان.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#D8CEF2]/85 sm:text-lg">
            أرباح متنامية مع نمو المبيعات وتوسّع نشاطك التجاري. يجمع البرنامج بين فرص الربح بالتجزئة وعمولات بناء شبكة العمل والحوافز وفق الخطة المعتمدة.
          </p>
        </motion.div>

        {/* Highlight Banner: Up to 37% Commission */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="glass-card-gold shimmer-gold mx-auto mt-10 max-w-4xl rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-right">
            <div className="flex h-24 w-28 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#120826]/85 shadow-[0_0_32px_rgba(212,175,55,0.22)]">
              <span className="font-display text-4xl font-black text-gold-gradient">37%</span>
              <span className="text-[11px] font-bold text-[#10B981]">تصل إلى</span>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#10B981]">
                <TrendingUp className="h-4 w-4" />
                <span>الخطة التسويقية الرسمية لشركة DXN</span>
              </div>
              <h3 className="font-display mt-1 text-2xl font-black text-white sm:text-3xl">
                عمولة تصل إلى 37%
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#EFE9FA]/85 sm:text-base">
                تخضع نسب العمولات للخطة التسويقية الرسمية لشركة DXN. وتعتمد الأرباح الفعلية على الجهد الجماعي وحجم المبيعات.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Two Sources with Different Conditions */}
        <div ref={splitRef} className="relative mt-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D8CEF2]/20 bg-[#231147]/70 px-4 py-1.5 text-xs font-extrabold text-[#F5E09B] sm:text-sm">
              مصدران للأرباح بشروط مختلفة
            </span>
          </div>

          {/* Animated Splitting Golden Path Visual */}
          <div className="mx-auto hidden max-w-2xl md:block">
            <svg viewBox="0 0 600 96" className="h-20 w-full overflow-visible" fill="none">
              <defs>
                <linearGradient id="splitGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F5E09B" />
                  <stop offset="100%" stopColor="#D4AF37" />
                </linearGradient>
                <linearGradient id="splitEmerald" x1="1" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F5E09B" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              <motion.path
                d="M 300 0 L 300 28"
                stroke="#F5E09B"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: branchProgress }}
              />
              <motion.path
                d="M 300 28 C 300 62, 460 48, 460 92"
                stroke="url(#splitGold)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: branchProgress }}
              />
              <motion.path
                d="M 300 28 C 300 62, 140 48, 140 92"
                stroke="url(#splitEmerald)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ pathLength: branchProgress }}
              />
              <circle cx="300" cy="28" r="6.5" fill="#F5E09B" />
            </svg>
          </div>

          {/* 4 Official Earnings Pillars */}
          <div className="mt-5 grid grid-cols-1 gap-6 md:mt-0 md:grid-cols-2">
            {/* Pillar 1: Retail Profit */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <TiltCard className="glass-card-gold h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/20 text-[#F5E09B] ring-1 ring-[#D4AF37]/40">
                    <Coins className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#10B981]/15 px-3.5 py-1 text-xs font-extrabold text-[#10B981]">
                    بدون شرط 100 PV
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-black text-white">
                  الربح بالتجزئة
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
                  ربح مباشر من فرق سعر العضوية وسعر البيع بالتجزئة؛ وتختلف نسبته بحسب المنتج والسوق وآلية البيع. لا يشترط الربح بالتجزئة عبر الرابط الشخصي تحقيق{' '}
                  <strong className="text-[#F5E09B]">100 PV شهريًا</strong>.
                </p>
              </TiltCard>
            </motion.div>

            {/* Pillar 2: Network Commissions */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <TiltCard className="glass-card h-full rounded-3xl border-[#10B981]/30 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981] ring-1 ring-[#10B981]/35">
                    <Users className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-[#D4AF37]/15 px-3.5 py-1 text-xs font-extrabold text-[#F5E09B]">
                    تأهيل 100 PV شهريًا
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-black text-white">
                  عمولات شبكة العمل
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
                  تأهل للعمولات والمكافآت والترقيات وفق نشاط الشبكة والخطة التسويقية المعتمدة. يشترط استحقاق عمولات ومكافآت الخطة الاعتيادية تحقيق التأهيل الشخصي الشهري البالغ{' '}
                  <strong className="text-[#F5E09B]">100 PV</strong>.
                </p>
              </TiltCard>
            </motion.div>

            {/* Pillar 3: Rewards & Incentives */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <TiltCard className="glass-card h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/18 text-[#F5E09B] ring-1 ring-[#D4AF37]/35">
                    <Award className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/8 px-3.5 py-1 text-xs font-bold text-[#D8CEF2]">
                    الرتب والرحلات الدولية
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-black text-white">
                  المكافآت والحوافز
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
                  يتمتع المؤثر بجميع الفرص والمزايا المتاحة لأعضاء DXN وفق شروط الخطة المعتمدة: بناء شبكة أعمال، والعمولات والمكافآت، والترقيات والرتب القيادية، والتأهل للرحلات الدولية التحفيزية، وإمكانية الوصول إلى رتبة السفير الملكي{' '}
                  <strong className="text-[#F5E09B]">Royal Ambassador</strong>.
                </p>
              </TiltCard>
            </motion.div>

            {/* Pillar 4: Mutual Benefit */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <TiltCard className="glass-card h-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10B981]/15 text-[#10B981] ring-1 ring-[#10B981]/30">
                    <Handshake className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white/8 px-3.5 py-1 text-xs font-bold text-[#D8CEF2]">
                    قيمة مشتركة للجميع
                  </span>
                </div>
                <h3 className="font-display mt-4 text-2xl font-black text-white">
                  المنفعة المتبادلة
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
                  كل متابع ينضم بصفة عضو يستطيع الاستفادة من أسعار العضوية، وبناء نشاطه التجاري وتحقيق عمولاته الخاصة عند استيفاء شروط الاستحقاق. ومع توسّع شبكة العمل والمبيعات، تتنامى فرص المنفعة المشتركة للمؤثر وأعضاء فريقه.
                </p>
              </TiltCard>
            </motion.div>
          </div>
        </div>

        {/* Interactive Passive Income Simulator */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card-gold mt-10 rounded-3xl p-6 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F5E09B] to-[#A67C2E] text-[#120826] shadow-[0_0_25px_rgba(212,175,55,0.45)]">
                <Calculator className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-black text-white sm:text-2xl">
                  حاسبة العائد التقديري لصنّاع المحتوى
                </h3>
                <p className="text-xs text-[#D8CEF2]/80 sm:text-sm">
                  حرّك المؤشر حسب عدد متابعيك لمشاهدة التقدير التحفظي لأرباح التجزئة فقط
                </p>
              </div>
            </div>
            <span className="rounded-full border border-[#D4AF37]/35 bg-[#120826]/70 px-4 py-1.5 text-xs font-bold text-[#F5E09B]">
              نسبة تحويل تحفظية: 0.5% شهرياً
            </span>
          </div>

          {/* Slider Control */}
          <div className="mt-8">
            <div className="mb-3 flex items-end justify-between">
              <span className="text-sm font-bold text-[#D8CEF2]">عدد المتابعين التقريبي</span>
              <span className="font-display text-3xl font-black text-gold-gradient sm:text-4xl">
                {followers.toLocaleString('en-US')}
              </span>
            </div>

            <input
              type="range"
              min={10000}
              max={500000}
              step={5000}
              value={followers}
              onChange={(e) => setFollowers(Number(e.target.value))}
              aria-label="عدد المتابعين"
              className="gold-slider"
              style={{
                background: `linear-gradient(to left, #D4AF37 0%, #F5E09B ${sliderPercent}%, rgba(216,206,242,0.16) ${sliderPercent}%, rgba(216,206,242,0.16) 100%)`,
              }}
            />

            <div className="mt-2 flex justify-between text-xs font-semibold text-[#D8CEF2]/65">
              <span>10,000 متابع</span>
              <span>250,000 متابع</span>
              <span>500,000 متابع</span>
            </div>
          </div>

          {/* Live Output Cards (USD $) */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#120826]/80 p-5 text-center">
              <div className="text-xs font-semibold text-[#D8CEF2]/75">طلبات شهرية تقديرية</div>
              <div className="font-display mt-2 text-3xl font-black text-white">
                {estimatedOrders.toLocaleString('en-US')}
              </div>
              <div className="mt-1 text-xs text-[#9B8CC4]">طلب / شهر (بمتوسط 3$ للطلب)</div>
            </div>

            <div className="rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-b from-[#D4AF37]/15 to-[#120826]/85 p-5 text-center shadow-[0_0_30px_rgba(212,175,55,0.15)]">
              <div className="text-xs font-bold text-[#F5E09B]">العائد الشهري التقديري (تجزئة)</div>
              <div className="font-display mt-2 text-3xl font-black text-gold-gradient sm:text-4xl">
                ${monthlyRetailUSD.toLocaleString('en-US')}{' '}
                <span className="text-base font-bold text-[#F5E09B]">دولار</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-[#10B981]">
                + تضاف إليها عمولات شبكة العمل وفق الخطة
              </div>
            </div>

            <div className="rounded-2xl border border-[#10B981]/35 bg-gradient-to-b from-[#10B981]/12 to-[#120826]/85 p-5 text-center">
              <div className="text-xs font-bold text-[#10B981]">العائد السنوي التقديري (تجزئة)</div>
              <div className="font-display mt-2 text-3xl font-black text-white sm:text-4xl">
                ${annualRetailUSD.toLocaleString('en-US')}{' '}
                <span className="text-base font-bold text-[#10B981]">دولار</span>
              </div>
              <div className="mt-1 text-xs text-[#D8CEF2]/75">قابل للنمو مع إعادة الطلب</div>
            </div>
          </div>

          {/* Mandatory Official Disclaimer */}
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#0E0620]/85 px-4 py-3.5 text-xs leading-relaxed text-[#D8CEF2]/75">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
            <p>
              <strong className="text-[#F5E09B]">توضيح رسمي:</strong> الأرقام للتوضيح فقط. الأرباح غير مضمونة وتعتمد نتائجك على جهدك ووقتك وسوقك وتختلف من شخص لآخر.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
