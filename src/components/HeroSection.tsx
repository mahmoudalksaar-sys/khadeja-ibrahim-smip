import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  Heart,
  Eye,
  Play,
  Sparkles,
  MessageCircle,
  TrendingUp,
  BadgeCheck,
} from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function YoutubeGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

const AUDIENCE_PILLS = [
  'مؤثرو Instagram وTikTok',
  'صنّاع محتوى YouTube',
  'حسابات التوعية والتعليم',
  'المدربون والخبراء',
  'أصحاب الجمهور المتفاعل (حتى لو كان عدد المتابعين غير كبير)',
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked expansion of the orbiting creator icons
  const orbitExpand = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const orbitExpandNeg = useTransform(scrollYProgress, [0, 1], [0, -56]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [0, -4]);

  const waUrl = buildWhatsAppUrl(
    'السلام عليكم أستاذة خديجة، أرغب بالاستفسار عن الانضمام لبرنامج دعم المؤثرين من DXN (SMIP).'
  );

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28"
    >
      {/* Velvet radial ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-12%] left-1/2 h-[540px] w-[780px] -translate-x-1/2 rounded-full bg-[#361A70]/45 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[28%] right-[-8%] h-[320px] w-[320px] rounded-full bg-[#D4AF37]/12 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Right Column (Text & CTAs in RTL) */}
        <div className="flex flex-col items-start text-right lg:col-span-7">
          {/* Top Executive Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#231147]/70 px-4 py-1.5 text-xs font-semibold text-[#F5E09B] shadow-[0_0_24px_rgba(212,175,55,0.18)] backdrop-blur-md sm:text-sm"
          >
            <Sparkles className="h-4 w-4 text-[#F5E09B]" />
            <span>بإشراف المدربة خديجة إبراهيم | مبادرة ريادة الأعمال لصنّاع المحتوى</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="font-display text-3xl leading-[1.32] font-black text-white sm:text-4xl lg:text-[2.9rem] lg:leading-[1.24]"
          >
            أنت تمتلك جمهوراً، وتصنع محتوى، وتؤثر في قرارات الناس يومياً..{' '}
            <span className="text-gold-gradient">
              لماذا لا تحوّل هذا التأثير إلى مشروعك التجاري الخاص؟
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8CEF2]/85 sm:text-lg"
          >
            انتقل من الإعلانات المؤقتة إلى بناء <strong className="text-[#F5E09B]">أصل رقمي ودخل مستدام</strong>، بصفر تكلفة وصفر أعباء لوجستية — عبر برنامج دعم المؤثرين الرسمي من{' '}
            <strong className="text-white">DXN (SMIP)</strong>.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="mt-8 flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#apply"
              className="btn-gold inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-base font-extrabold"
            >
              <Sparkles className="h-5 w-5" />
              <span>قدّم طلب الانضمام الآن</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-4 text-base font-bold text-[#EFE9FA] transition-all hover:border-[#10B981]/50 hover:bg-[#10B981]/12 hover:text-white"
            >
              <MessageCircle className="h-5 w-5 text-[#10B981]" />
              <span>تواصل عبر واتساب</span>
            </a>
          </motion.div>

          {/* Quick Executive Trust Signals */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#D8CEF2]/75 sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4 text-[#10B981]" />
              انضمام مجاني 100%
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4 text-[#F5E09B]" />
              صفر مخزون وصفر شحن
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="h-4 w-4 text-[#D8CEF2]" />
              توجيه مباشر مع المدربة خديجة
            </span>
          </motion.div>
        </div>

        {/* Left Column (Glowing Logo + Interactive Smartphone & Creator Aura) */}
        <div className="relative flex items-center justify-center py-6 lg:col-span-5">
          {/* Concentric golden aura rings */}
          <div className="relative flex h-[360px] w-[360px] items-center justify-center sm:h-[430px] sm:w-[430px]">
            <div className="absolute inset-0 rounded-full border border-[#D4AF37]/20 animate-[spin_28s_linear_infinite]" />
            <div className="absolute inset-7 rounded-full border border-dashed border-[#D8CEF2]/20 animate-[spin_22s_linear_infinite_reverse]" />
            <div className="absolute inset-16 rounded-full bg-gradient-to-tr from-[#D4AF37]/20 via-[#231147]/60 to-[#9B8CC4]/20 blur-2xl" />

            {/* Orbiting Social & Creator Icons (Expand outward on scroll) */}
            <motion.div
              style={{ x: orbitExpand, y: orbitExpandNeg }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card-gold absolute -top-2 -right-3 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-right-6"
            >
              <InstagramGlyph className="h-5 w-5 text-[#F5E09B]" />
              <div className="text-right leading-tight">
                <div className="text-[11px] font-bold text-white">Instagram</div>
                <div className="text-[10px] text-[#F5E09B]">رابط البايو</div>
              </div>
            </motion.div>

            <motion.div
              style={{ x: orbitExpandNeg, y: orbitExpandNeg }}
              animate={{ y: [0, 9, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="glass-card absolute top-4 -left-3 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-left-6"
            >
              <Play className="h-5 w-5 fill-[#D8CEF2] text-[#D8CEF2]" />
              <div className="text-right leading-tight">
                <div className="text-[11px] font-bold text-white">TikTok</div>
                <div className="text-[10px] text-[#D8CEF2]/80">محتوى يومي</div>
              </div>
            </motion.div>

            <motion.div
              style={{ x: orbitExpand, y: orbitExpand }}
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="glass-card absolute -right-3 -bottom-1 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-right-7"
            >
              <YoutubeGlyph className="h-5 w-5 text-[#F5E09B]" />
              <div className="text-right leading-tight">
                <div className="text-[11px] font-bold text-white">YouTube</div>
                <div className="text-[10px] text-[#10B981]">نمو متراكم</div>
              </div>
            </motion.div>

            <motion.div
              style={{ x: orbitExpandNeg, y: orbitExpand }}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="glass-card-gold absolute -bottom-2 -left-3 z-20 flex items-center gap-2 rounded-2xl px-3.5 py-2.5 sm:-left-7"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#10B981]/20 text-[#10B981]">
                <TrendingUp className="h-4 w-4" />
              </div>
              <div className="text-right leading-tight">
                <div className="text-[11px] font-extrabold text-[#10B981]">+11 AED</div>
                <div className="text-[10px] text-[#D8CEF2]/85">طلب جديد من رابطك</div>
              </div>
            </motion.div>

            {/* Central Glassmorphic Creator Smartphone + Coach Khadeja Emblem */}
            <motion.div
              style={{ y: phoneY, rotate: phoneRotate }}
              className="glass-card-gold relative z-10 flex w-[228px] flex-col items-center rounded-[34px] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.75)] sm:w-[250px]"
            >
              {/* Notch */}
              <div className="mb-3 h-1.5 w-16 rounded-full bg-[#D8CEF2]/25" />

              {/* Coach Khadeja Ibrahim Official Logo */}
              <div className="relative h-40 w-40 overflow-hidden rounded-full border border-[#D4AF37]/40 bg-[#120826] shadow-[0_0_45px_rgba(212,175,55,0.28)] sm:h-44 sm:w-44">
                <img
                  src={BRAND_CONFIG.logoPath}
                  alt={BRAND_CONFIG.ownerNameAr}
                  className="logo-blend h-full w-full object-cover scale-105"
                />
              </div>

              {/* Live Creator Metrics inside phone */}
              <div className="mt-4 w-full rounded-2xl border border-white/10 bg-[#120826]/75 p-3">
                <div className="flex items-center justify-between text-[11px] text-[#D8CEF2]/75">
                  <span>تأثيرك الرقمي اليوم</span>
                  <span className="inline-flex items-center gap-1 text-[#10B981]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
                    مباشر
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                    <Heart className="h-3.5 w-3.5 fill-[#F5E09B] text-[#F5E09B]" />
                    <span>تفاعل حقيقي</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5E09B]">
                    <Eye className="h-3.5 w-3.5" />
                    <span>أصل مستدام</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Interactive Target Audience Marquee + Scroll-Down Pill */}
      <div className="relative z-10 mt-10 flex flex-col items-center gap-6">
        <div className="w-full overflow-hidden border-y border-[#D8CEF2]/10 bg-[#190B36]/55 py-3.5 backdrop-blur-md">
          <div className="animate-marquee flex items-center gap-4">
            {[...AUDIENCE_PILLS, ...AUDIENCE_PILLS].map((pill, idx) => (
              <span
                key={idx}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#231147]/70 px-4 py-1.5 text-xs font-semibold text-[#EFE9FA] sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Glowing animated scroll-down pill */}
        <a
          href="#idea"
          className="group inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#231147]/70 px-5 py-2 text-xs font-bold text-[#F5E09B] shadow-[0_0_24px_rgba(212,175,55,0.2)] transition-all hover:border-[#F5E09B] hover:bg-[#231147]"
        >
          <span>اسحب لتشاهد كيف تبدأ رحلتك</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[#F5E09B]" />
        </a>
      </div>
    </section>
  );
}
