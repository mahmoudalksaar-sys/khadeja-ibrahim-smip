import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  Award,
  CheckCircle2,
  FileBadge,
  ExternalLink,
} from 'lucide-react';
import { DxnOfficialLogo } from './DxnOfficialLogo';
import { AnimatedCounter } from './AnimatedCounter';

const DXN_CERTIFICATES_URL =
  'https://drive.google.com/file/d/1IJ8L-B526pQCqtFPyKXLpLbl_JultfAU/view?usp=drivesdk';
const DXN_OFFICIAL_SITE_URL = 'https://www.dxn2u.com/award/index.php';

const ROADMAP_PHASES = [
  {
    id: '30',
    label: 'اليوم 1 – 30',
    title: 'التأسيس والانطلاقة الصادقة',
    summary: 'التعرّف على المنتجات والقواعد المعتمدة، واستلام موقعك الجاهز، ونشر أول محتوى بصدق وعفوية.',
    bullets: [
      'استلام رابطك وكودك الخاص وإضافته في البايو.',
      'تجربة المنتجات التي تناسب أسلوب حياتك ومحتواك.',
      'مشاركة أول قصص يومية بوضوح وشفافية دون أي تكلّف.',
    ],
  },
  {
    id: '60',
    label: 'اليوم 31 – 60',
    title: 'بناء الإيقاع والتفاعل الحقيقي',
    summary: 'بناء روتين نشر طبيعي ينسجم مع هويتك، وبدء محادثات حقيقية مع المتابعين المهتمين.',
    bullets: [
      'دمج المنتجات بسلاسة في روتينك الأسبوعي (قهوة، عناية، لياقة).',
      'الإجابة على استفسارات المهتمين وتوجيههم لرابطك الجاهز.',
      'متابعة النقرات والطلبات عبر لوحة التحكم وتطوير الأسلوب.',
    ],
  },
  {
    id: '90',
    label: 'اليوم 61 – 90',
    title: 'توسيع القاعدة وبناء الفريق',
    summary: 'مراجعة النتائج مع المدربة خديجة، توسيع قاعدة الزبائن الدائمين، والبدء ببناء فريقك.',
    bullets: [
      'تحليل المنتجات الأكثر طلباً من جمهورك وتكثيف التركيز عليها.',
      'تفعيل إعادة الطلب التلقائية لقاعدة زبائنك وبناء دخل متراكم.',
      'استقبال الأعضاء الجدد عبر كودك وتوسيع مكافآت الفريق تلقائياً.',
    ],
  },
];

const ISO_BADGES = [
  { code: 'ISO 9001', label: 'إدارة الجودة العالمية' },
  { code: 'ISO 14001', label: 'معايير البيئة والاستدامة' },
  { code: 'ISO 22716', label: 'ممارسات التصنيع الجيد' },
];

export function RoadmapAndCasesSection() {
  const [activeTab, setActiveTab] = useState('30');
  const currentPhase = ROADMAP_PHASES.find((p) => p.id === activeTab) ?? ROADMAP_PHASES[0];

  return (
    <section id="roadmap" className="relative z-10 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 90-Day Interactive Roadmap */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-[#231147]/70 px-4 py-1 text-xs font-bold text-[#F5E09B]">
            <Calendar className="h-3.5 w-3.5" />
            المرحلة 05 • خارطة أول 90 يوماً
          </span>
          <h2 className="font-display mt-3.5 text-2xl leading-[1.3] font-black text-white sm:mt-4 sm:text-4xl lg:text-5xl">
            خطة واضحة <span className="text-gold-gradient">لأول 30 / 60 / 90 يوماً</span>
          </h2>
        </motion.div>

        <div className="glass-card-gold mx-auto mt-10 max-w-4xl rounded-3xl p-5 sm:p-8">
          {/* Interactive Tab Switcher */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-[#120826]/80 p-1.5">
            {ROADMAP_PHASES.map((phase) => {
              const isActive = phase.id === activeTab;
              return (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActiveTab(phase.id)}
                  className={`rounded-xl px-3 py-3 text-xs font-extrabold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-gradient-to-l from-[#F5E09B] via-[#D4AF37] to-[#A67C2E] text-[#120826] shadow-[0_6px_20px_rgba(212,175,55,0.45)]'
                      : 'text-[#D8CEF2]/80 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {phase.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhase.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-7"
            >
              <h3 className="font-display text-2xl font-black text-white">{currentPhase.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D8CEF2]/85 sm:text-base">
                {currentPhase.summary}
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {currentPhase.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#120826]/70 p-4 text-xs leading-relaxed text-[#EFE9FA] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* About DXN Company Section + Global Trust Badges Bar */}
        <motion.div
          id="about-dxn"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="glass-card-gold mt-14 rounded-3xl p-6 sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <DxnOfficialLogo className="h-16 w-16 shrink-0" />
              <div>
                <div className="text-xs font-bold text-[#10B981]">
                  عن شركة DXN • سوق واحد، عالم واحد — منذ عام 1993
                </div>
                <h3 className="font-display mt-1 text-2xl font-black text-white sm:text-3xl">
                  خبرة عالمية ورؤية <span className="text-gold-gradient">تصنع فرصًا للمستقبل.</span>
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {ISO_BADGES.map((badge) => (
                <a
                  key={badge.code}
                  href={DXN_CERTIFICATES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="اضغط لاستعراض ملف الشهادات والجوائز الرسمية لشركة DXN"
                  className="flex items-center gap-2.5 rounded-2xl border border-[#D4AF37]/35 bg-[#120826]/80 px-4 py-2.5 transition-all hover:border-[#F5E09B] hover:bg-[#231147]/80"
                >
                  <Award className="h-5 w-5 text-[#F5E09B]" />
                  <div className="leading-tight">
                    <div className="font-display text-sm font-black text-[#F5E09B]">{badge.code}</div>
                    <div className="text-[11px] text-[#D8CEF2]/75">{badge.label}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Company Story & Philosophy */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#120826]/70 p-6 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
              <p>
                تأسست شركة <strong className="text-[#F5E09B]">DXN</strong> عام 1993، واستطاعت على مدى أكثر من ثلاثة عقود بناء منظومة أعمال عالمية تجمع بين المنتجات الاستهلاكية والمكملات الغذائية والتكنولوجيا والبيع المباشر والتطوير البشري.
              </p>
              <p>
                ومن أبرز ما يميزها امتلاك منظومة إنتاج متكاملة للفطر الريشي الأحمر (
                <span className="font-semibold text-[#F5E09B]">Ganoderma Lucidum</span>)، تبدأ من الاستزراع، مرورًا بالتصنيع والإنتاج والتعبئة، وصولًا إلى التسويق والتوزيع، بما يعزز قدرتها على مراقبة الجودة في مراحل الإنتاج المختلفة.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#231147]/70 to-[#120826]/80 p-6 text-sm leading-relaxed text-[#EFE9FA]/90 sm:text-base">
              <p>
                ومع مواكبة الشركة للتحولات في الاقتصاد الرقمي، يأتي برنامج{' '}
                <strong className="text-[#10B981]">SMIP</strong> استثمارًا في قوة المشاهير والمؤثرين وصنّاع المحتوى لبناء شراكات تقوم على الثقة والقيمة المشتركة.
              </p>
              <p>
                وتنطلق فلسفتنا من مفهوم <strong className="text-[#F5E09B]">الثراء الشامل</strong> الذي يجمع بين النمو المالي والشخصي والمهني والاجتماعي. رؤيتنا لا تقتصر على تسويق منتج، بل تتجاوز ذلك إلى صناعة فرص حقيقية، وتعزيز العلاقات، وتطوير قدرات الإنسان في بيئة أعمال عالمية.
              </p>
            </div>
          </div>

          {/* Official Certificates & Awards Action Bar */}
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={DXN_CERTIFICATES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-extrabold sm:text-base"
            >
              <FileBadge className="h-5 w-5" />
              <span>استعرض ملف الشهادات والجوائز الرسمية لـ DXN</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            <a
              href={DXN_OFFICIAL_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-bold text-[#EFE9FA] transition-all hover:border-[#D4AF37]/50 hover:text-[#F5E09B] sm:text-sm"
            >
              <span>الجوائز والشهادات على موقع DXN الرسمي</span>
              <ExternalLink className="h-4 w-4 text-[#F5E09B]" />
            </a>
          </div>

          {/* Global DXN Figures with Live Animated Counters */}
          <div className="mt-6 grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
            {[
              { target: 180, prefix: '+', suffix: '', label: 'دولة حول العالم' },
              { target: 23, prefix: '+', suffix: ' مليون', label: 'عضو وموزع مسجّل' },
              { target: 743, prefix: '', suffix: '', label: 'صنفاً عالمياً متنوعاً' },
              { target: 192, prefix: '', suffix: '', label: 'منتجاً صحياً ومكملاً طبيعياً' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/8 bg-[#120826]/70 px-4 py-3 text-center"
              >
                <div className="font-display text-xl font-black text-gold-gradient sm:text-2xl">
                  <AnimatedCounter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="mt-0.5 text-xs text-[#D8CEF2]/75">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
