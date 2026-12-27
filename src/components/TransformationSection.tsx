import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Check, X, Sparkles, Coffee, Leaf, ShieldCheck, Video, Eye } from 'lucide-react';
import { TiltCard } from './TiltCard';

interface ProductPreviewItem {
  name: string;
  tag: string;
  image: string;
  profit: string;
  reelIdea: string;
  storyTip: string;
}

const COMPARISON_ROWS = [
  {
    feature: 'استدامة الدخل',
    dxn: 'دخل متراكم ومستدام من قاعدة زبائنك وفريقك',
    ecom: 'يتوقف عند توقف الإعلانات الممولة',
    ads: 'دفعة واحدة فقط وتتوقف فور انتهاء الحملة',
  },
  {
    feature: 'الجهد اللوجستي والمخزون',
    dxn: '0% — DXN تتولى المخزون والشحن والتوصيل',
    ecom: 'عالٍ جداً (رأس مال، تخزين، شحن، مرتجعات)',
    ads: 'عقود معقدة وتعديلات مستمرة من المعلنين',
  },
  {
    feature: 'المصداقية أمام الجمهور',
    dxn: 'عالية — منتجات يومية تندمج بعفوية في روتينك',
    ecom: 'متوسطة وتعتمد على جودة الموردين',
    ads: 'تتآكل مع كثرة الإعلانات المكررة',
  },
  {
    feature: 'سرعة الإطلاق والتكلفة',
    dxn: '3 دقائق للتسجيل ومجاناً بالكامل (0 تكلفة)',
    ecom: 'أسابيع وتكاليف تأسيس وتسويق مرتفعة',
    ads: 'تنتظر عروض الشركات والمعلنين',
  },
];

const REISHI_PREVIEW: ProductPreviewItem = {
  name: 'الفطر الريشي الأحمر (Ganoderma Lucidum)',
  tag: 'المكوّن الملكي الأساسي',
  image: '/products/red-reishi.jpg',
  profit: 'منظومة إنتاج متكاملة 100%',
  reelIdea:
    'صوّر لقطة سريعة لفنجان قهوتك الصباحي مع سؤال تفاعلي: "هل تعلم أن هناك مكوناً طبيعياً يُستخدم منذ آلاف السنين ويُزرع اليوم بمنظومة متكاملة في أكثر من 180 دولة؟"',
  storyTip: 'استخدم ملصق استطلاع رأي (Poll) لرفع التفاعل قبل مشاركة رابط متجرك الشخصي.',
};

const LIFESTYLE_PRODUCTS: ProductPreviewItem[] = [
  {
    name: 'قهوة لينجزي 3 بـ 1',
    tag: 'روتين القهوة الصباحي',
    image: '/products/lingzhi-3in1.jpg',
    profit: '~$3 / عبوة',
    reelIdea:
      'لقطة عفوية لتحضير كوب القهوة الصباحي في 10 ثوانٍ أثناء بدء يومك، مع تعليق صادق حول مذاقها الخفيف وروتينك الصباحي ووضع رابط المتجر في البايو.',
    storyTip: 'مثالية لقصص "صباح الخير" اليومية دون أي أسلوب إعلاني مباشر.',
  },
  {
    name: 'قهوة لينجزي السوداء',
    tag: 'طاقة وتركيز يومي',
    image: '/products/lingzhi-black.jpg',
    profit: 'مفضلة عشاق القهوة',
    reelIdea:
      'صوّر لحظة عملك على اللابتوب أو قبل التمرين مع كوب القهوة السوداء: "رفيقي اليومي للتركيز بدون سكر مضاف — الرابط لمن سألني عنها في البايو."',
    storyTip: 'ممتازة لجمهور ريادة الأعمال واللياقة والعمل عن بُعد.',
  },
  {
    name: 'صابونة جانوزي',
    tag: 'العناية الطبيعية بالبشرة',
    image: '/products/ganozhi-soap.jpg',
    profit: 'روتين عناية يومي',
    reelIdea:
      'فيديو "Get Ready With Me" قصير تستعرض فيه خطوات العناية الصباحية البسيطة، وتذكر صابونة جانوزي كجزء طبيعي من روتينك اليومي.',
    storyTip: 'أجب على أسئلة المتابعين حول روتين بشرتك بمشاركة رابط المنتج مباشرة.',
  },
  {
    name: 'سبيرولينا DXN',
    tag: 'المكملات واللياقة',
    image: '/products/spirulina.jpg',
    profit: 'خيار الرياضيين',
    reelIdea:
      'مقطع سريع بعد التمرين أو مع وجبة الفطور توضّح فيه كيف تهتم بعاداتك الغذائية اليومية ومكملاتك الطبيعية بصدق وشفافية.',
    storyTip: 'التزم دائماً بمشاركة تجربتك الشخصية والمعلومات المعتمدة فقط.',
  },
];

export function TransformationSection() {
  const [selectedProduct, setSelectedProduct] = useState<ProductPreviewItem | null>(null);
  const graphRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
  const { scrollYProgress } = useScroll({
    target: graphRef,
    offset: ['start 85%', 'end 45%'],
  });

  const smipPathLength = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const adPathLength = useTransform(scrollYProgress, [0, 0.85], [0.05, 1]);

  return (
    <section id="idea" className="relative z-10 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#231147]/70 px-4 py-1 text-xs font-bold text-[#F5E09B]">
            <Sparkles className="h-3.5 w-3.5" />
            المرحلة 02 • نقطة التحول
          </span>
          <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            وداعاً <span className="text-[#9B8CC4]">للإرهاق الإعلاني</span>.. أهلاً{' '}
            <span className="text-gold-gradient">ببناء الأصول الرقمية</span>
          </h2>
          <p className="mt-4 text-base text-[#D8CEF2]/80 sm:text-lg">
            كيف يتحول تأثيرك اليومي من دخل مؤقت مرتبط بمنشور واحد إلى مشروع تجاري ينمو معك؟
          </p>
        </motion.div>

        {/* Scroll-Linked Interactive Graph Card */}
        <div
          ref={graphRef}
          className="glass-card-gold mt-12 overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Dual Animated SVG Chart */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs font-bold sm:text-sm">
                  <span className="inline-flex items-center gap-2 text-[#F5E09B]">
                    <span className="h-2.5 w-6 rounded-full bg-gradient-to-l from-[#10B981] to-[#F5E09B]" />
                    نموذج الأصول الرقمية (SMIP)
                  </span>
                  <span className="inline-flex items-center gap-2 text-[#9B8CC4]">
                    <span className="h-2 w-6 rounded-full bg-[#9B8CC4]/45" />
                    الإعلان التقليدي
                  </span>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-[#D8CEF2]/70">
                  يتفاعل تلقائياً مع السكرول
                </span>
              </div>

              <div className="relative rounded-2xl border border-white/10 bg-[#0F0621]/85 p-4 pt-12 sm:p-6 sm:pt-12">
                {/* Crisp HTML Badges (always readable on mobile & desktop, never shrunk by SVG viewBox) */}
                <div className="pointer-events-none absolute top-3 right-3 z-10 sm:top-4 sm:right-5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#10B981]/15 px-3 py-1 text-xs font-extrabold text-[#34D399] shadow-[0_0_18px_rgba(16,185,129,0.25)] backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-sm">
                    <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                    نمو مستدام ومتراكم ↑
                  </span>
                </div>

                <div className="pointer-events-none absolute top-[44%] left-3 z-10 sm:top-[38%] sm:left-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8CEF2]/30 bg-[#1B0D38]/90 px-3 py-1 text-xs font-bold text-[#EFE9FA] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-3.5 sm:py-1.5 sm:text-sm">
                    <span className="h-2 w-2 rounded-full bg-[#9B8CC4]" />
                    منشور واحد ثم يتوقف الدخل
                  </span>
                </div>

                <svg
                  viewBox="0 0 600 240"
                  className="h-52 w-full overflow-visible sm:h-64"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="smipCurve" x1="0" y1="1" x2="1" y2="0">
                      <stop offset="0%" stopColor="#D4AF37" />
                      <stop offset="55%" stopColor="#F5E09B" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                    <filter id="curveGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="4.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Subtle horizontal grid */}
                  {[35, 90, 145, 200].map((y) => (
                    <line
                      key={y}
                      x1="20"
                      y1={y}
                      x2="580"
                      y2={y}
                      stroke="rgba(216, 206, 242, 0.08)"
                      strokeDasharray="4 6"
                    />
                  ))}

                  {/* Jagged Traditional Ad Line (peaks once, drops to zero) */}
                  <motion.path
                    d="M 30 210 L 95 208 L 135 115 L 175 206 L 260 210 L 340 210 L 420 210 L 570 210"
                    stroke="rgba(184, 170, 224, 0.7)"
                    strokeWidth="3.2"
                    strokeDasharray="6 5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ pathLength: adPathLength }}
                  />

                  {/* Radiant Golden-Emerald SMIP Curve */}
                  <motion.path
                    d="M 30 208 C 130 202, 210 175, 300 132 C 395 86, 480 52, 570 18"
                    stroke="url(#smipCurve)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    filter="url(#curveGlow)"
                    style={{ pathLength: smipPathLength }}
                  />
                </svg>
              </div>
            </div>

            {/* Contrast Cards */}
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#120826]/75 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#9B8CC4]">
                  <X className="h-4 w-4 text-rose-400" />
                  <span>الإرهاق الإعلاني (النموذج التقليدي)</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#D8CEF2]/75">
                  منشور واحد، دفعة واحدة، عقود معقدة، ويتوقف الدخل فور انتهاء الحملة الإعلانية لتبدأ البحث عن المعلن التالي من الصفر.
                </p>
              </div>

              <div className="rounded-2xl border border-[#10B981]/35 bg-gradient-to-br from-[#10B981]/12 via-[#231147]/70 to-[#120826]/85 p-5 shadow-[0_0_32px_rgba(16,185,129,0.12)]">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#F5E09B]">
                  <Check className="h-4 w-4 text-[#10B981]" />
                  <span>نموذج الأصول الرقمية (SMIP)</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE9FA]">
                  نمو مستمر ومتراكم؛ أنت تملك قاعدة الزبائن، وتبني دخلاً مستداماً يتكرر مع كل إعادة طلب للمنتجات اليومية.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Core Philosophy + Real Product Lifestyle Strip */}
        <div className="mt-14">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#10B981] sm:text-sm">
                <Coffee className="h-4 w-4" />
                <span>فلسفة البرنامج الجوهرية</span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-black text-white sm:text-3xl">
                لا تبع منتجات.. <span className="text-gold-gradient">فقط شارك أسلوب حياتك</span>
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#D8CEF2]/80 sm:text-base">
                منتجات استهلاكية يومية عالية الجودة (قهوة، عناية بالبشرة، مكملات طبيعية) تندمج بعفوية في روتينك دون تغيير محتواك أو الضغط على متابعيك.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8CEF2]/15 bg-white/5 px-4 py-2 text-xs text-[#D8CEF2]">
              <Leaf className="h-4 w-4 text-[#10B981]" />
              <span>منتجات يومية تُطلب وتُعاد تلقائياً</span>
            </div>
          </div>

          {/* Featured Royal Ingredient Spotlight: Red Reishi Mushroom (Ganoderma Lucidum) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="glass-card-gold shimmer-gold mt-8 overflow-hidden rounded-3xl p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-4 lg:col-span-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(REISHI_PREVIEW)}
                  className="group relative block aspect-square w-full cursor-pointer overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#180B33] text-right shadow-[0_14px_38px_rgba(0,0,0,0.5)]"
                >
                  <img
                    src="/products/red-reishi.jpg"
                    alt="الفطر الريشي الأحمر Ganoderma Lucidum"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#120826]/80 px-2.5 py-1 text-[10px] font-bold text-[#F5E09B] backdrop-blur-md">
                    <Eye className="h-3 w-3" />
                    فكرة محتوى
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-full border border-[#D4AF37]/50 bg-[#120826]/85 px-3 py-1 text-[11px] font-extrabold text-[#F5E09B] backdrop-blur-md">
                    Ganoderma Lucidum
                  </span>
                </button>
              </div>

              <div className="md:col-span-8 lg:col-span-9">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#D4AF37]/15 px-3.5 py-1 text-xs font-extrabold text-[#F5E09B]">
                  <Sparkles className="h-3.5 w-3.5" />
                  المكوّن الملكي الأساسي لمنتجات DXN
                </span>
                <h4 className="font-display mt-3 text-2xl font-black text-white sm:text-3xl">
                  الفطر الريشي الأحمر{' '}
                  <span className="text-gold-gradient">(الجانوديرما)</span>
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#EFE9FA]/85 sm:text-base">
                  تمتلك شركة <strong className="text-white">DXN</strong> منظومة إنتاج عالمية متكاملة للفطر الريشي الأحمر من الاستزراع العضوي والتصنيع والتعبئة حتى التوزيع في أكثر من 180 دولة — وهو الأساس الطبيعي الذي يميّز قهوة لينجزي، ومنتجات العناية بالبشرة، والمكملات اليومية (إلى جانب عرف الأسد، الكورديسيبس، والسبيرولينا).
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
                  {[
                    'استزراع وإنتاج متكامل 100%',
                    'مكوّنات طبيعية معتمدة عالمياً',
                    'يدخل في القهوة والعناية والمكملات',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#D4AF37]/30 bg-[#120826]/75 px-3.5 py-1.5 text-[#F5E09B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-4">
            {LIFESTYLE_PRODUCTS.map((product, idx) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <TiltCard className="glass-card group h-full rounded-2xl p-2 hover:border-[#D4AF37]/45 sm:rounded-3xl sm:p-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="block w-full cursor-pointer text-right"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-[#180B33] sm:rounded-2xl">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2 right-2 rounded-full border border-[#D4AF37]/40 bg-[#120826]/85 px-2.5 py-0.5 text-[10px] font-bold text-[#F5E09B] backdrop-blur-md sm:top-3 sm:right-3 sm:px-3 sm:py-1 sm:text-[11px]">
                        {product.tag}
                      </span>
                      <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#120826]/85 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md opacity-90 transition-opacity group-hover:opacity-100">
                        <Video className="h-3 w-3 text-[#10B981]" />
                        فكرة Reel
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5 px-1.5 pt-2.5 pb-1 sm:flex-row sm:items-center sm:justify-between sm:px-2 sm:pt-3.5 sm:pb-1.5">
                      <h4 className="font-display text-xs font-bold text-white sm:text-base">
                        {product.name}
                      </h4>
                      <span className="text-[11px] font-semibold text-[#10B981] sm:text-xs">
                        {product.profit}
                      </span>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Clean Executive Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="glass-card mt-14 overflow-hidden rounded-3xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
            <div>
              <h3 className="font-display text-xl font-extrabold text-white sm:text-2xl">
                مقارنة سريعة: لماذا يختار صنّاع المحتوى <span className="text-gold-gradient">SMIP</span>؟
              </h3>
            </div>
            <ShieldCheck className="hidden h-6 w-6 text-[#D4AF37] sm:block" />
          </div>

          {/* Mobile-Native Stacked Comparison Cards (zero horizontal scroll on phones) */}
          <div className="divide-y divide-white/10 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <div key={row.feature} className="space-y-2.5 p-4">
                <div className="font-display text-sm font-black text-white">{row.feature}</div>
                <div className="rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-3 text-xs font-semibold text-[#F5E09B]">
                  <div className="mb-1 text-[10px] font-bold text-[#10B981]">
                    برنامج مؤثرين DXN (SMIP)
                  </div>
                  <span className="inline-flex items-start gap-1.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                    <span>{row.dxn}</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-xl border border-white/8 bg-[#120826]/70 p-2.5 text-[#D8CEF2]/80">
                    <div className="mb-1 text-[10px] font-bold text-[#9B8CC4]">
                      التجارة الإلكترونية
                    </div>
                    {row.ecom}
                  </div>
                  <div className="rounded-xl border border-white/8 bg-[#120826]/70 p-2.5 text-[#D8CEF2]/75">
                    <div className="mb-1 text-[10px] font-bold text-[#9B8CC4]">
                      الإعلانات التقليدية
                    </div>
                    {row.ads}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop & Tablet Comparison Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full min-w-[660px] text-right text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-[#1A0C38]/75 text-xs font-bold text-[#D8CEF2]">
                  <th className="px-6 py-4">معيار المقارنة</th>
                  <th className="bg-[#D4AF37]/12 px-6 py-4 text-[#F5E09B]">
                    برنامج مؤثرين DXN (SMIP)
                  </th>
                  <th className="px-6 py-4">التجارة الإلكترونية العادية</th>
                  <th className="px-6 py-4">الإعلانات التقليدية</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-white/[0.025]">
                    <td className="px-6 py-4 font-bold text-white">{row.feature}</td>
                    <td className="bg-[#D4AF37]/[0.06] px-6 py-4 font-semibold text-[#F5E09B]">
                      <span className="inline-flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                        <span>{row.dxn}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-[#D8CEF2]/75">{row.ecom}</td>
                    <td className="px-6 py-4 text-[#D8CEF2]/70">{row.ads}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Product Quick-View & Creator Content Idea Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#080314]/82 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-gold relative w-full max-w-lg overflow-hidden rounded-3xl p-5 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="إغلاق"
                className="absolute top-4 left-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#120826]/85 text-white transition-colors hover:border-[#F5E09B] hover:text-[#F5E09B]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="h-44 w-full shrink-0 overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#180B33] sm:h-40 sm:w-40">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="text-right">
                  <span className="inline-block rounded-full bg-[#D4AF37]/15 px-3 py-1 text-[11px] font-bold text-[#F5E09B]">
                    {selectedProduct.tag}
                  </span>
                  <h4 className="font-display mt-2 text-xl font-black text-white">
                    {selectedProduct.name}
                  </h4>
                  <p className="mt-1 text-xs font-bold text-[#10B981]">
                    {selectedProduct.profit}
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-[#D4AF37]/30 bg-[#120826]/80 p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#F5E09B]">
                  <Video className="h-4 w-4 text-[#10B981]" />
                  <span>فكرة محتوى عفوية جاهزة (Reel / Story)</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#EFE9FA]/90">
                  {selectedProduct.reelIdea}
                </p>
                <p className="mt-2.5 border-t border-white/10 pt-2.5 text-xs text-[#D8CEF2]/75">
                  <strong className="text-[#10B981]">نصيحة سريعة:</strong> {selectedProduct.storyTip}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
