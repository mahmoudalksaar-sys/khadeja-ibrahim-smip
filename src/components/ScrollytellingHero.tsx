import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, ArrowDown } from 'lucide-react';
import { buildWhatsAppUrl } from '../config';

const TOTAL_FRAMES = 120;

interface ScrollytellingHeroProps {
  onLoadProgress: (percent: number) => void;
  onLoadComplete: () => void;
}

const STAGES = [
  { id: 0, label: 'التأثير', outlineWord: 'تأثيرك', pStart: 0.0, pEnd: 0.25 },
  { id: 1, label: 'التحول', outlineWord: 'الروتين', pStart: 0.25, pEnd: 0.5 },
  { id: 2, label: 'النظام', outlineWord: 'العالمية', pStart: 0.5, pEnd: 0.75 },
  { id: 3, label: 'الانطلاق', outlineWord: 'استدامة', pStart: 0.75, pEnd: 1.0 },
];

const PINNED_LABELS = [
  {
    text: '0$ تكلفة انضمام',
    sub: 'بدون شراء إجباري',
    top: '22%',
    left: '16%',
    pMin: 0.16,
    pMax: 0.34,
  },
  {
    text: 'موقعك الجاهز مجاناً',
    sub: 'رابط شخصي في البايو',
    top: '23%',
    left: '70%',
    pMin: 0.32,
    pMax: 0.54,
  },
  {
    text: 'صفر مخزون وشحن',
    sub: 'DXN تتولى التوصيل عالمياً',
    top: '60%',
    left: '17%',
    pMin: 0.52,
    pMax: 0.76,
  },
  {
    text: 'عمولة تصل إلى 37%',
    sub: '+ ربح تجزئة فوري',
    top: '24%',
    left: '68%',
    pMin: 0.74,
    pMax: 0.98,
  },
];

const AUDIENCE_PILLS = [
  'مؤثرو Instagram وTikTok',
  'صنّاع محتوى YouTube',
  'حسابات التوعية والتعليم',
  'المدربون والخبراء',
  'أصحاب الجمهور المتفاعل (حتى لو كان عدد المتابعين غير كبير)',
];

function frameUrl(index1Based: number, isMobile: boolean): string {
  const folder = isMobile ? '/frames-mobile' : '/frames';
  return `${folder}/frame_${String(index1Based).padStart(3, '0')}.jpg`;
}

export function ScrollytellingHero({
  onLoadProgress,
  onLoadComplete,
}: ScrollytellingHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const targetPRef = useRef(0);
  const currentPRef = useRef(0);

  const [uiProgress, setUiProgress] = useState(0);
  const [inViewStage, setInViewStage] = useState(true);

  // 1. Adaptive Preload: lightweight 640px frames on mobile (< 768px), HD 1280px on tablet/desktop
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    const isMobile = window.innerWidth < 768;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    const handleOneDone = () => {
      if (cancelled) return;
      loaded += 1;
      const pct = Math.round((loaded / TOTAL_FRAMES) * 100);
      onLoadProgress(pct);
      if (loaded >= TOTAL_FRAMES) {
        onLoadComplete();
      }
    };

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      img.decoding = 'async';
      img.src = frameUrl(i, isMobile);
      img.onload = handleOneDone;
      img.onerror = handleOneDone;
      imgs[i - 1] = img;
    }
    imagesRef.current = imgs;

    // Safety timeout so preloader never blocks on slow cellular connections
    const safety = window.setTimeout(() => {
      if (!cancelled) {
        onLoadProgress(100);
        onLoadComplete();
      }
    }, 4500);

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
    };
  }, [onLoadProgress, onLoadComplete]);

  // 2. Ultra-smooth 60fps lerp Canvas Renderer with anti-jitter mobile resize
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let rafId = 0;
    let lastDrawnFrame = -1;
    let lastWidth = 0;
    let lastHeight = 0;

    const applyCanvasSize = (force = false) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Ignore minor mobile URL-bar height changes (< 120px) when width is unchanged to prevent flicker
      if (!force && vw === lastWidth && Math.abs(vh - lastHeight) < 120) {
        return;
      }
      lastWidth = vw;
      lastHeight = vh;
      const isMobile = vw < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      lastDrawnFrame = -1;
    };

    applyCanvasSize(true);
    window.addEventListener('resize', () => applyCanvasSize(false));

    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      targetPRef.current = clamped;
      setInViewStage(rect.bottom > 80 && rect.top <= 120);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const renderFrame = (frameIdx: number, p: number) => {
      // Fall back to nearest already-loaded frame if a frame is still decoding on slow mobile network
      let img = imagesRef.current[frameIdx];
      if (!img || !img.complete || img.naturalWidth === 0) {
        img = imagesRef.current[0];
      }

      const cw = canvas.width;
      const ch = canvas.height;

      ctx.fillStyle = '#120826';
      ctx.fillRect(0, 0, cw, ch);

      if (img && img.complete && img.naturalWidth > 0) {
        const divePulse =
          p > 0.22 && p < 0.65
            ? 1 + Math.sin(((p - 0.22) / 0.43) * Math.PI) * 0.12
            : 1;

        const baseScale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const drawW = img.naturalWidth * baseScale * divePulse;
        const drawH = img.naturalHeight * baseScale * divePulse;
        const dx = (cw - drawW) / 2;
        const dy = (ch - drawH) / 2;

        ctx.drawImage(img, dx, dy, drawW, drawH);

        // Luxury Royal-Purple Vignette
        const grad = ctx.createRadialGradient(
          cw * 0.5,
          ch * 0.48,
          cw * 0.1,
          cw * 0.5,
          ch * 0.5,
          Math.max(cw, ch) * 0.72
        );
        grad.addColorStop(0, 'rgba(18, 8, 38, 0.2)');
        grad.addColorStop(0.65, 'rgba(18, 8, 38, 0.54)');
        grad.addColorStop(1, 'rgba(18, 8, 38, 0.88)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);

        // Seamless bottom fade into #120826
        const bottomFade = ctx.createLinearGradient(0, ch * 0.6, 0, ch);
        bottomFade.addColorStop(0, 'rgba(18, 8, 38, 0)');
        bottomFade.addColorStop(1, 'rgba(18, 8, 38, 0.95)');
        ctx.fillStyle = bottomFade;
        ctx.fillRect(0, ch * 0.6, cw, ch * 0.4);
      }
    };

    let uiSyncCounter = 0;
    const tick = () => {
      const diff = targetPRef.current - currentPRef.current;
      // Snappy yet silky smooth lerp (responsive to finger swipe & mouse wheel)
      currentPRef.current += diff * 0.15;
      if (Math.abs(diff) < 0.0004) {
        currentPRef.current = targetPRef.current;
      }

      const p = currentPRef.current;
      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(p * (TOTAL_FRAMES - 1)))
      );

      if (frameIdx !== lastDrawnFrame || Math.abs(diff) > 0.0008) {
        renderFrame(frameIdx, p);
        lastDrawnFrame = frameIdx;
      }

      uiSyncCounter += 1;
      if (uiSyncCounter % 2 === 0) {
        setUiProgress((prev) => (Math.abs(prev - p) > 0.003 ? p : prev));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeStageIndex = Math.min(3, Math.floor(uiProgress * 4));
  const activeStage = STAGES[activeStageIndex];

  const scrollToStage = (pTarget: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = section.offsetHeight - window.innerHeight;
    const targetTop = section.offsetTop + scrollable * pTarget;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const heroIntroOpacity = Math.max(0, Math.min(1, 1 - uiProgress / 0.18));
  const stage2Opacity =
    uiProgress > 0.23 && uiProgress < 0.52
      ? Math.min(1, (uiProgress - 0.23) / 0.07, (0.52 - uiProgress) / 0.07)
      : 0;
  const stage3Opacity =
    uiProgress > 0.5 && uiProgress < 0.77
      ? Math.min(1, (uiProgress - 0.5) / 0.07, (0.77 - uiProgress) / 0.07)
      : 0;
  const stage4Opacity =
    uiProgress > 0.75 ? Math.min(1, (uiProgress - 0.75) / 0.08) : 0;

  const waUrl = buildWhatsAppUrl(
    'السلام عليكم أستاذة خديجة، أرغب بالاستفسار عن الانضمام لبرنامج دعم المؤثرين من DXN (SMIP).'
  );

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="relative h-[380vh] w-full sm:h-[440vh] lg:h-[500vh]"
      >
        {/* Sticky Full-Screen Cinematic Stage (100dvh avoids mobile URL-bar jitter) */}
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Scroll-Controlled Frame-by-Frame Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full will-change-transform"
          />

          {/* Compact Mobile Stage Progress Pill (appears once scrolling begins) */}
          {inViewStage && uiProgress > 0.16 && (
            <div className="fixed top-[72px] inset-x-0 z-30 flex justify-center px-4 md:hidden">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#120826]/80 px-3.5 py-1.5 backdrop-blur-md">
                {STAGES.map((stage, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <button
                      key={stage.label}
                      type="button"
                      onClick={() => scrollToStage(stage.pStart + 0.04)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all ${
                        isActive
                          ? 'bg-gradient-to-l from-[#F5E09B] to-[#D4AF37] text-[#120826]'
                          : 'text-[#D8CEF2]/70'
                      }`}
                    >
                      {stage.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Translucent Frosted-Blur Glass Display Word Over Visuals (Zero stroke overlap) */}
          <div
            aria-hidden="true"
            style={{ opacity: Math.min(1, Math.max(0, (uiProgress - 0.15) / 0.09)) }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden px-4 pb-36 transition-opacity duration-300 sm:pb-32"
          >
            <motion.div
              key={activeStage.outlineWord}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="glass-word-plaque rounded-full px-9 py-3 sm:px-14 sm:py-4"
            >
              <span className="outlined-display-text block select-none text-center text-[clamp(2.8rem,11vw,7.2rem)] leading-[1.15] font-bold">
                {activeStage.outlineWord}
              </span>
            </motion.div>
          </div>

          {/* Pinned Percentage Callout Labels (Tablet & Desktop) */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
            {PINNED_LABELS.map((label) => {
              const visible = uiProgress >= label.pMin && uiProgress <= label.pMax;
              return (
                <div
                  key={label.text}
                  style={{ top: label.top, left: label.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                    visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                >
                  <div className="glass-card-gold flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F5E09B] shadow-[0_0_12px_#F5E09B]" />
                    <div className="text-right leading-tight">
                      <div className="font-display text-xs font-extrabold text-[#F5E09B] sm:text-sm">
                        {label.text}
                      </div>
                      <div className="text-[11px] text-[#EFE9FA]/80">{label.sub}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Fixed Vertical Side Progress Rail (Tablet & Desktop) */}
          {inViewStage && (
            <aside
              aria-label="مراحل الرحلة"
              className="fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex lg:left-7"
            >
              {STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <button
                    key={stage.label}
                    type="button"
                    onClick={() => scrollToStage(stage.pStart + 0.04)}
                    className="group flex items-center gap-3 cursor-pointer"
                  >
                    <span
                      className={`text-xs font-bold transition-colors ${
                        isActive
                          ? 'text-[#F5E09B]'
                          : 'text-[#D8CEF2]/55 group-hover:text-[#D8CEF2]'
                      }`}
                    >
                      {stage.label}
                    </span>
                    <span
                      className={`block h-[2.5px] rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-6 bg-gradient-to-l from-[#F5E09B] to-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.85)]'
                          : 'w-2 bg-[#D8CEF2]/35 group-hover:bg-[#D8CEF2]/70'
                      }`}
                    />
                  </button>
                );
              })}
            </aside>
          )}

          {/* STAGE 1 OVERLAY: Fluid Editorial Hero + 3 Real Numbers (p = 0..0.18) */}
          <div
            style={{
              opacity: heroIntroOpacity,
              pointerEvents: heroIntroOpacity > 0.15 ? 'auto' : 'none',
            }}
            className="absolute inset-0 z-20 flex flex-col justify-between bg-gradient-to-t from-[#120826]/95 via-[#120826]/65 to-[#120826]/35 px-4 pt-20 pb-5 transition-opacity duration-200 sm:bg-gradient-to-l sm:from-[#120826]/92 sm:via-[#120826]/58 sm:to-[#120826]/10 sm:px-8 sm:pt-24 sm:pb-6 lg:px-14"
          >
            <div className="mx-auto flex w-full max-w-7xl flex-1 items-center">
              <div className="w-full max-w-2xl text-right">
                {/* Top Executive Badge */}
                <div className="mb-3.5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#120826]/80 px-3.5 py-1 text-[11px] font-bold text-[#F5E09B] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md sm:mb-5 sm:px-4 sm:py-1.5 sm:text-sm">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F5E09B] sm:h-4 sm:w-4" />
                  <span className="truncate sm:whitespace-normal">
                    بإشراف المدربة خديجة إبراهيم | مبادرة ريادة الأعمال
                  </span>
                </div>

                <h1 className="font-hero text-right leading-[1.32] font-extrabold text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
                  <span className="block text-[clamp(1.65rem,6.2vw,3.1rem)]">
                    أنت تمتلك جمهوراً
                  </span>
                  <span className="mt-0.5 block text-[clamp(1.5rem,5.6vw,2.85rem)] text-[#EFE9FA]/95">
                    وتؤثر يومياً..
                  </span>
                  <span className="text-gold-gradient mt-2.5 block whitespace-nowrap text-[clamp(1.06rem,4.35vw,2.45rem)] font-black leading-[1.35]">
                    حوّل تأثيرك إلى مشروعك التجاري الخاص
                  </span>
                </h1>

                <p className="mt-3 max-w-xl text-[clamp(0.88rem,2.4vw,1.125rem)] leading-relaxed text-[#EFE9FA]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:mt-4">
                  انتقل من الإعلانات المؤقتة إلى بناء{' '}
                  <strong className="text-[#F5E09B]">أصل رقمي ودخل مستدام</strong> — بصفر تكلفة وصفر أعباء لوجستية عبر برنامج دعم المؤثرين من{' '}
                  <strong className="text-white">DXN (SMIP)</strong>.
                </p>

                {/* Dual CTAs (Touch-friendly on mobile) */}
                <div className="mt-5 flex w-full flex-col gap-2.5 sm:mt-7 sm:w-auto sm:flex-row sm:items-center sm:gap-3.5">
                  <a
                    href="#apply"
                    className="btn-gold inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span>قدّم طلب الانضمام الآن</span>
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-[#EFE9FA] transition-all hover:border-[#10B981]/50 hover:bg-[#10B981]/15 sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4 text-[#10B981] sm:h-5 sm:w-5" />
                    <span>تواصل عبر واتساب</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom 3 Real Numbers + Scroll Hint */}
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row sm:gap-4">
              <div className="glass-card-gold grid w-full max-w-2xl grid-cols-3 divide-x divide-x-reverse divide-[#D4AF37]/30 rounded-2xl py-2.5 text-center sm:py-4">
                <div className="px-1.5 sm:px-4">
                  <div className="font-display text-lg font-black text-gold-gradient sm:text-3xl">
                    0$
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight font-medium text-[#EFE9FA]/85 sm:text-xs">
                    شراء إجباري للانضمام
                  </div>
                </div>
                <div className="px-1.5 sm:px-4">
                  <div className="font-display text-lg font-black text-gold-gradient sm:text-3xl">
                    37%
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight font-medium text-[#EFE9FA]/85 sm:text-xs">
                    عمولة تصل إلى 37%
                  </div>
                </div>
                <div className="px-1.5 sm:px-4">
                  <div className="font-display text-lg font-black text-gold-gradient sm:text-3xl">
                    3 دقائق
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight font-medium text-[#EFE9FA]/85 sm:text-xs">
                    للتسجيل وتفعيل موقعك
                  </div>
                </div>
              </div>

              <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#120826]/75 px-3.5 py-1.5 text-[11px] font-bold text-[#F5E09B] backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs">
                <span>اسحب للغوص داخل التجربة</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </div>
            </div>
          </div>

          {/* STAGE 2 OVERLAY: Dive-In / Routine (p = 0.23..0.52) */}
          <div
            style={{ opacity: stage2Opacity }}
            className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex justify-center px-4 transition-opacity duration-200 sm:bottom-12"
          >
            <div className="glass-card-gold w-full max-w-xl rounded-2xl px-5 py-4 text-center sm:rounded-3xl sm:px-6 sm:py-5">
              <span className="text-[11px] font-bold text-[#F5E09B] sm:text-xs">
                02 • نقطة التحول
              </span>
              <h2 className="font-display mt-1 text-lg font-black text-white sm:text-2xl lg:text-3xl">
                لا تبع منتجات.. <span className="text-gold-gradient">فقط شارك روتينك اليومي</span>
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#EFE9FA]/85 sm:mt-2 sm:text-sm">
                قهوة صباحية، عناية بالبشرة، ومكملات طبيعية تندمج بعفوية في محتواك دون تغيير هويتك أو الضغط على جمهورك.
              </p>
            </div>
          </div>

          {/* STAGE 3 OVERLAY: Global System (p = 0.50..0.77) */}
          <div
            style={{ opacity: stage3Opacity }}
            className="pointer-events-none absolute inset-x-0 bottom-7 z-20 flex justify-center px-4 transition-opacity duration-200 sm:bottom-12"
          >
            <div className="glass-card-gold w-full max-w-xl rounded-2xl px-5 py-4 text-center sm:rounded-3xl sm:px-6 sm:py-5">
              <span className="text-[11px] font-bold text-[#10B981] sm:text-xs">
                03 • النظام العالمي
              </span>
              <h2 className="font-display mt-1 text-lg font-black text-white sm:text-2xl lg:text-3xl">
                موقعك الشخصي جاهز.. <span className="text-gold-gradient">وصفر أعباء لوجستية</span>
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#EFE9FA]/85 sm:mt-2 sm:text-sm">
                اختر حتى 12 منتجاً في واجهة متجرك، وتتولى DXN المخزون والشحن والتوصيل في منظومة عالمية ممتدة لأكثر من 180 دولة.
              </p>
            </div>
          </div>

          {/* STAGE 4 OVERLAY: Digital Asset & Sustainability (p = 0.75..1.00) */}
          <div
            style={{
              opacity: stage4Opacity,
              pointerEvents: stage4Opacity > 0.2 ? 'auto' : 'none',
            }}
            className="absolute inset-x-0 bottom-7 z-20 flex justify-center px-4 transition-opacity duration-200 sm:bottom-12"
          >
            <div className="glass-card-gold w-full max-w-xl rounded-2xl px-5 py-4 text-center sm:rounded-3xl sm:px-6 sm:py-5">
              <span className="text-[11px] font-bold text-[#F5E09B] sm:text-xs">
                04 • الأصل الرقمي المستدام
              </span>
              <h2 className="font-display mt-1 text-lg font-black text-white sm:text-2xl lg:text-3xl">
                محرك أرباح مزدوج <span className="text-gold-gradient">ينمو معك شهراً بعد شهر</span>
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#EFE9FA]/85 sm:mt-2 sm:text-sm">
                ربح مباشر بالتجزئة (دون شرط 100 PV) + عمولات شبكة عمل تصل إلى 37% ومكافآت ورحلات دولية بإشراف المدربة خديجة إبراهيم.
              </p>
              <a
                href="#apply"
                className="btn-gold mt-3.5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold sm:mt-4 sm:px-6 sm:text-sm"
              >
                <Sparkles className="h-4 w-4" />
                <span>احجز لقاءك التعريفي الآن</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Target Audience Marquee Bar immediately below the scrollytelling stage */}
      <div className="relative z-10 w-full overflow-hidden border-y border-[#D8CEF2]/12 bg-[#170A32]/85 py-3 backdrop-blur-md sm:py-3.5">
        <div className="animate-marquee flex items-center gap-3 sm:gap-4">
          {[...AUDIENCE_PILLS, ...AUDIENCE_PILLS].map((pill, idx) => (
            <span
              key={idx}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-[#231147]/75 px-3.5 py-1 text-xs font-semibold text-[#EFE9FA] sm:px-4 sm:py-1.5 sm:text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              {pill}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
