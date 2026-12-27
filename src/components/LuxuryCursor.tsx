import { useEffect, useRef, useState } from 'react';

/**
 * Awwwards-grade Luxury Golden Sparkle Cursor (inspired by the 4-point golden stars
 * in Coach Khadeja Ibrahim's logo) with a smooth-trailing luminous ring.
 * Activates exclusively on fine-pointer desktop/laptop devices (zero impact on touch/mobile).
 */
export function LuxuryCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHoveringInteractive = false;
    let isPressed = false;
    let isVisible = false;
    let rafId = 0;

    const interactiveSelector =
      'a, button, select, input[type="range"], [role="button"], label';
    const textInputSelector = 'input[type="text"], input[type="email"], textarea';

    const updateClasses = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;

      dot.style.opacity = isVisible ? '1' : '0';
      ring.style.opacity = isVisible ? '1' : '0';

      ring.dataset.hover = isHoveringInteractive ? 'true' : 'false';
      ring.dataset.pressed = isPressed ? 'true' : 'false';
      dot.dataset.hover = isHoveringInteractive ? 'true' : 'false';
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        ringX = mouseX;
        ringY = mouseY;
        isVisible = true;
      }

      const target = e.target as HTMLElement | null;
      const overText = Boolean(target?.closest(textInputSelector));
      if (overText) {
        document.body.classList.remove('custom-cursor-active');
        isVisible = false;
      } else {
        document.body.classList.add('custom-cursor-active');
        isVisible = true;
        isHoveringInteractive = Boolean(target?.closest(interactiveSelector));
      }
      updateClasses();
    };

    const onMouseDown = () => {
      isPressed = true;
      updateClasses();
    };

    const onMouseUp = () => {
      isPressed = false;
      updateClasses();
    };

    const onMouseLeave = () => {
      isVisible = false;
      updateClasses();
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Smooth-trailing luminous golden ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="luxury-cursor-ring pointer-events-none fixed top-0 left-0 z-[120] opacity-0"
      />

      {/* Instant 4-point Golden Sparkle Star (matched to Coach Khadeja's logo) */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="luxury-cursor-star pointer-events-none fixed top-0 left-0 z-[121] opacity-0"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <defs>
            <linearGradient id="cursorStarGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF7D6" />
              <stop offset="50%" stopColor="#F5E09B" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
          </defs>
          <path
            d="M12 1.5L14.4 9.6L22.5 12L14.4 14.4L12 22.5L9.6 14.4L1.5 12L9.6 9.6L12 1.5Z"
            fill="url(#cursorStarGold)"
          />
        </svg>
      </div>
    </>
  );
}
