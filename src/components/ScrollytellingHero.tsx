import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, ArrowDown, ChevronsDown, UserPlus, ExternalLink } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config';
import { useApp } from '../context/AppContext';

const TOTAL_FRAMES = 120;

interface ScrollytellingHeroProps {
  onLoadProgress: (percent: number) => void;
  onLoadComplete: () => void;
}

const STAGE_RANGES = [
  { id: 0, pStart: 0.16, pEnd: 0.37, badgeColor: 'text-[#F5E09B]' },
  { id: 1, pStart: 0.37, pEnd: 0.58, badgeColor: 'text-[#F5E09B]' },
  { id: 2, pStart: 0.58, pEnd: 0.79, badgeColor: 'text-[#10B981]' },
  { id: 3, pStart: 0.79, pEnd: 1.0, badgeColor: 'text-[#F5E09B]' },
];

const PINNED_COORDS = [
  { top: '22%', left: '16%', pMin: 0.18, pMax: 0.36 },
  { top: '23%', left: '70%', pMin: 0.38, pMax: 0.57 },
  { top: '60%', left: '17%', pMin: 0.59, pMax: 0.78 },
  { top: '24%', left: '68%', pMin: 0.8, pMax: 0.99 },
];

function frameUrl(index1Based: number, isMobile: boolean): string {
  const folder = isMobile ? '/frames-mobile' : '/frames';
  return `${folder}/frame_${String(index1Based).padStart(3, '0')}.webp`;
}

export function ScrollytellingHero({
  onLoadProgress,
  onLoadComplete,
}: ScrollytellingHeroProps) {
  const { t, isRtl } = useApp();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const forceRedrawRef = useRef(true);
  const targetPRef = useRef(0);
  const currentPRef = useRef(0);

  const [uiProgress, setUiProgress] = useState(0);
  const [inViewStage, setInViewStage] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const PRIORITY_FRAMES = 20;
    let priorityLoaded = 0;
    let completed = false;
    const isMobile = window.innerWidth < 768;
    const imgs: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    const markPriorityDone = (idx0Based: number) => {
      if (cancelled) return;
      if (idx0Based <= 2) {
        forceRedrawRef.current = true;
      }
      if (idx0Based < PRIORITY_FRAMES && !completed) {
        priorityLoaded += 1;
        const pct = Math.min(100, Math.round((priorityLoaded / PRIORITY_FRAMES) * 100));
        onLoadProgress(pct);
        if (priorityLoaded >= PRIORITY_FRAMES) {
          completed = true;
          forceRedrawRef.current = true;
          onLoadComplete();
        }
      }
    };

    const loadFrame = (i: number) => {
      const idx0 = i - 1;
      const img = new Image();
      img.decoding = 'async';
      if (i <= 3) {
        img.fetchPriority = 'high';
      }
      img.src = frameUrl(i, isMobile);
      img.onload = () => markPriorityDone(idx0);
      img.onerror = () => markPriorityDone(idx0);
      imgs[idx0] = img;
    };

    // Phase 1: load first 20 WebP frames immediately for instant open
    for (let i = 1; i <= PRIORITY_FRAMES; i++) {
      loadFrame(i);
    }
    // Phase 2: stream remaining frames smoothly in the background
    const bgTimer = window.setTimeout(() => {
      if (cancelled) return;
      for (let i = PRIORITY_FRAMES + 1; i <= TOTAL_FRAMES; i++) {
        loadFrame(i);
      }
    }, 120);

    imagesRef.current = imgs;

    const safety = window.setTimeout(() => {
      if (!cancelled && !completed) {
        completed = true;
        onLoadProgress(100);
        onLoadComplete();
      }
    }, 2800);

    return () => {
      cancelled = true;
      window.clearTimeout(bgTimer);
      window.clearTimeout(safety);
    };
  }, [onLoadProgress, onLoadComplete]);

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
      if (!force && vw === lastWidth && Math.abs(vh - lastHeight) < 120) return;
      lastWidth = vw;
      lastHeight = vh;
      const isMobile = vw < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      lastDrawnFrame = -1;
      forceRedrawRef.current = true;
    };

    applyCanvasSize(true);
    const onResize = () => applyCanvasSize(false);
    window.addEventListener('resize', onResize);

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

        const grad = ctx.createRadialGradient(
          cw * 0.42,
          ch * 0.48,
          cw * 0.14,
          cw * 0.5,
          ch * 0.5,
          Math.max(cw, ch) * 0.78
        );
        grad.addColorStop(0, 'rgba(18, 8, 38, 0.08)');
        grad.addColorStop(0.68, 'rgba(18, 8, 38, 0.36)');
        grad.addColorStop(1, 'rgba(18, 8, 38, 0.78)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, cw, ch);

        const bottomFade = ctx.createLinearGradient(0, ch * 0.68, 0, ch);
        bottomFade.addColorStop(0, 'rgba(18, 8, 38, 0)');
        bottomFade.addColorStop(1, 'rgba(18, 8, 38, 0.92)');
        ctx.fillStyle = bottomFade;
        ctx.fillRect(0, ch * 0.68, cw, ch * 0.32);
      }
    };

    let uiSyncCounter = 0;
    const tick = () => {
      const diff = targetPRef.current - currentPRef.current;
      currentPRef.current += diff * 0.15;
      if (Math.abs(diff) < 0.0004) currentPRef.current = targetPRef.current;

      const p = currentPRef.current;
      const frameIdx = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(p * (TOTAL_FRAMES - 1)))
      );

      if (frameIdx !== lastDrawnFrame || Math.abs(diff) > 0.0008 || forceRedrawRef.current) {
        renderFrame(frameIdx, p);
        lastDrawnFrame = frameIdx;
        forceRedrawRef.current = false;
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
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const activeStageIndex =
    uiProgress < 0.37 ? 0 : uiProgress < 0.58 ? 1 : uiProgress < 0.79 ? 2 : 3;
  const activeRange = STAGE_RANGES[activeStageIndex];
  const activeWord = t.hero.outlineWords[activeStageIndex];
  const currentContent = t.hero.stages[activeStageIndex];

  const scrollToStage = (pTarget: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const scrollable = section.offsetHeight - window.innerHeight;
    const targetTop = section.offsetTop + scrollable * pTarget;
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  };

  const skipScrollVideo = () => {
    const ideaEl = document.getElementById('idea');
    if (ideaEl) {
      ideaEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroIntroOpacity = Math.max(0, Math.min(1, 1 - Math.max(0, uiProgress - 0.04) / 0.11));
  const narrativeOpacity = Math.min(1, Math.max(0, (uiProgress - 0.14) / 0.06));
  const stageSpan = Math.max(0.01, activeRange.pEnd - activeRange.pStart);
  const stageLocalProgress = Math.min(
    100,
    Math.max(0, ((uiProgress - activeRange.pStart) / stageSpan) * 100)
  );

  const waUrl = buildWhatsAppUrl(t.hero.waGreeting);

  return (
    <>
      <section
        id="hero"
        ref={sectionRef}
        className="relative h-[440vh] w-full sm:h-[480vh] lg:h-[520vh]"
      >
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full will-change-transform"
          />

          {/* Compact Mobile Stage Progress Pill */}
          {inViewStage && uiProgress > 0.16 && (
            <div className="fixed top-[68px] inset-x-0 z-30 flex justify-center px-4 md:hidden">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#120826]/82 px-3 py-1 backdrop-blur-md">
                {t.hero.stageLabels.map((label, idx) => {
                  const isActive = idx === activeStageIndex;
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={() => scrollToStage(STAGE_RANGES[idx].pStart + 0.04)}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-all ${
                        isActive
                          ? 'bg-gradient-to-l from-[#F5E09B] to-[#D4AF37] text-[#120826]'
                          : 'text-[#D8CEF2]/70'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Skip Scroll Video Button (visible cleanly during video scroll stages) */}
          {inViewStage && uiProgress > 0.14 && (
            <button
              type="button"
              onClick={skipScrollVideo}
              className="fixed right-4 bottom-5 z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D4AF37]/45 bg-[#120826]/82 px-4 py-2 text-xs font-extrabold text-[#F5E09B] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all hover:border-[#F5E09B] hover:bg-[#231147] sm:right-7 sm:bottom-7"
            >
              <ChevronsDown className="h-3.5 w-3.5 animate-bounce" />
              <span>{t.hero.skipVideo}</span>
            </button>
          )}

          {/* Unified Frosted Glass Word + Luminous Golden Pointer Beam + Close Dialog Card */}
          <div
            style={{
              opacity: narrativeOpacity,
              pointerEvents: narrativeOpacity > 0.2 ? 'auto' : 'none',
            }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-4 pt-20 pb-14 transition-opacity duration-300"
          >
            <motion.div
              key={activeWord}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex w-full max-w-xl flex-col items-center"
            >
              <div className="glass-word-plaque relative inline-flex items-center gap-3 rounded-full px-8 py-2.5 sm:gap-4 sm:px-12 sm:py-3.5">
                <Sparkles className="h-4 w-4 text-[#F5E09B]/85 sm:h-5 sm:w-5" />
                <span className="outlined-display-text block select-none text-center text-[clamp(2.2rem,9.5vw,5.2rem)] leading-[1.18] font-bold">
                  {activeWord}
                </span>
                <Sparkles className="h-4 w-4 text-[#F5E09B]/85 sm:h-5 sm:w-5" />
              </div>

              <div className="flex flex-col items-center" aria-hidden="true">
                <div className="h-2 w-2 rounded-full bg-[#F5E09B] shadow-[0_0_14px_#F5E09B]" />
                <div className="glow-connector-line h-9 sm:h-12" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#10B981] shadow-[0_0_16px_#10B981] ring-4 ring-[#10B981]/25" />
              </div>

              <div className="glass-card-gold mt-1 w-full rounded-2xl px-5 py-4 text-center sm:rounded-3xl sm:px-7 sm:py-5">
                <span className={`text-[11px] font-bold sm:text-xs ${activeRange.badgeColor}`}>
                  {currentContent.badge}
                </span>
                <h2 className="font-hero mt-1 text-lg font-extrabold text-white sm:text-2xl">
                  {currentContent.titleStart}{' '}
                  <span className="text-gold-gradient">{currentContent.titleGold}</span>
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EFE9FA]/90 sm:mt-2 sm:text-sm">
                  {currentContent.body}
                </p>
                {'cta' in currentContent && currentContent.cta && (
                  <a
                    href="#apply"
                    className="btn-gold mt-3.5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold sm:mt-4 sm:px-6 sm:text-sm"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>{currentContent.cta}</span>
                  </a>
                )}

                <div className="mt-4 h-[2.5px] w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-l from-[#F5E09B] via-[#D4AF37] to-[#10B981] transition-[width] duration-150 ease-out"
                    style={{ width: `${stageLocalProgress}%` }}
                  />
                </div>
              </div>
            </motion.div>
          </div>

          {/* Pinned Percentage Callout Labels (Tablet & Desktop) */}
          <div className="pointer-events-none absolute inset-0 z-20 hidden md:block">
            {PINNED_COORDS.map((coord, idx) => {
              const label = t.hero.pinnedLabels[idx];
              const visible = uiProgress >= coord.pMin && uiProgress <= coord.pMax;
              return (
                <div
                  key={label.text}
                  style={{ top: coord.top, left: coord.left }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
                    visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                  }`}
                >
                  <div className="glass-card-gold flex items-center gap-2.5 rounded-2xl px-4 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F5E09B] shadow-[0_0_12px_#F5E09B]" />
                    <div className={`leading-tight ${isRtl ? 'text-right' : 'text-left'}`}>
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
              aria-label="Stages"
              className="fixed top-1/2 left-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-4 md:flex lg:left-7"
            >
              {t.hero.stageLabels.map((label, idx) => {
                const isActive = idx === activeStageIndex;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => scrollToStage(STAGE_RANGES[idx].pStart + 0.04)}
                    className="group flex cursor-pointer items-center gap-3"
                  >
                    <span
                      className={`text-xs font-bold transition-colors ${
                        isActive
                          ? 'text-[#F5E09B]'
                          : 'text-[#D8CEF2]/55 group-hover:text-[#D8CEF2]'
                      }`}
                    >
                      {label}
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

          {/* STAGE 1 OVERLAY: Fluid Editorial Hero + 3 Real Numbers */}
          <div
            style={{
              opacity: heroIntroOpacity,
              pointerEvents: heroIntroOpacity > 0.15 ? 'auto' : 'none',
            }}
            className={`absolute inset-0 z-20 flex flex-col justify-between bg-gradient-to-t from-[#120826]/92 via-[#120826]/52 to-[#120826]/22 px-4 pt-20 pb-5 transition-opacity duration-200 sm:px-8 sm:pt-24 sm:pb-6 lg:px-14 ${
              isRtl
                ? 'sm:bg-gradient-to-l sm:from-[#120826]/86 sm:via-[#120826]/42 sm:to-transparent'
                : 'sm:bg-gradient-to-r sm:from-[#120826]/86 sm:via-[#120826]/42 sm:to-transparent'
            }`}
          >
            <div className="mx-auto flex w-full max-w-7xl flex-1 items-center">
              <div className={`w-full max-w-3xl ${isRtl ? 'text-right' : 'text-left'}`}>
                <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#120826]/80 px-3.5 py-1 text-[11px] font-bold text-[#F5E09B] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md sm:mb-4 sm:px-4 sm:py-1.5 sm:text-sm">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F5E09B] sm:h-4 sm:w-4" />
                  <span className="truncate sm:whitespace-normal">{t.hero.badge}</span>
                </div>

                <h1 className="font-hero leading-[1.3] font-extrabold text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.75)]">
                  <span className="block text-[clamp(1.6rem,6vw,3.05rem)]">{t.hero.line1}</span>
                  <span className="mt-0.5 block text-[clamp(1.42rem,5.3vw,2.75rem)] text-[#EFE9FA]/95">
                    {t.hero.line2}
                  </span>
                  <span className="text-gold-gradient mt-2 block text-[clamp(1.02rem,3.6vw,2.1rem)] font-black leading-[1.36] sm:whitespace-nowrap">
                    {t.hero.line3}
                  </span>
                </h1>

                <p className="mt-3 max-w-xl text-[clamp(0.86rem,2.3vw,1.1rem)] leading-relaxed text-[#EFE9FA]/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:mt-4">
                  {t.hero.subBefore}
                  <strong className="text-[#F5E09B]">{t.hero.subHighlight}</strong>
                  {t.hero.subAfter}
                  <strong className="text-white">DXN (SMIP)</strong>.
                </p>

                {/* Primary CTAs including Luxury Instant DXN Registration Button */}
                <div className="mt-4 flex w-full flex-col gap-2.5 sm:mt-6 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                  <a
                    href={BRAND_CONFIG.instantRegisterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-register-luxury inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <UserPlus className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span>{t.hero.ctaRegister}</span>
                    <ExternalLink className="h-3.5 w-3.5 opacity-85" />
                  </a>

                  <a
                    href="#apply"
                    className="btn-gold inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold sm:px-6 sm:py-3.5 sm:text-base"
                  >
                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span>{t.hero.ctaApply}</span>
                  </a>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-card inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-bold text-[#EFE9FA] transition-all hover:border-[#10B981]/50 hover:bg-[#10B981]/15 sm:min-h-[46px] sm:px-6 sm:py-3.5 sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4 text-[#10B981]" />
                    <span>{t.hero.ctaWhatsapp}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom 3 Real Numbers + Scroll / Skip Controls */}
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2.5 sm:flex-row sm:gap-4">
              <div className="glass-card-gold grid w-full max-w-2xl grid-cols-3 divide-x divide-[#D4AF37]/30 rounded-2xl py-2.5 text-center sm:py-3.5 rtl:divide-x-reverse">
                <div className="px-1.5 sm:px-4">
                  <div className="font-display text-lg font-black text-gold-gradient sm:text-3xl">
                    {t.hero.stat1Val}
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight font-medium text-[#EFE9FA]/85 sm:text-xs">
                    {t.hero.stat1Label}
                  </div>
                </div>
                <div className="px-1.5 sm:px-4">
                  <div className="font-display text-lg font-black text-gold-gradient sm:text-3xl">
                    {t.hero.stat2Val}
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight font-medium text-[#EFE9FA]/85 sm:text-xs">
                    {t.hero.stat2Label}
                  </div>
                </div>
                <div className="px-1.5 sm:px-4">
                  <div className="font-display text-lg font-black text-gold-gradient sm:text-3xl">
                    {t.hero.stat3Val}
                  </div>
                  <div className="mt-0.5 text-[10px] leading-tight font-medium text-[#EFE9FA]/85 sm:text-xs">
                    {t.hero.stat3Label}
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#120826]/75 px-3 py-1.5 text-[11px] font-bold text-[#F5E09B] backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs">
                  <span>{t.hero.scrollHint}</span>
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
                </div>

                <button
                  type="button"
                  onClick={skipScrollVideo}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-md transition-colors hover:border-[#F5E09B] hover:text-[#F5E09B] sm:px-4 sm:py-2 sm:text-xs"
                >
                  <span>{t.hero.skipVideo}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Marquee Bar */}
      <div className="relative z-10 w-full overflow-hidden border-y border-[#D8CEF2]/12 bg-[#170A32]/85 py-3 backdrop-blur-md sm:py-3.5">
        <div className="animate-marquee flex items-center gap-3 sm:gap-4">
          {[...t.hero.audiencePills, ...t.hero.audiencePills].map((pill, idx) => (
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
