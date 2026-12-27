import { useEffect, useRef } from 'react';

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  gold: boolean;
  alpha: number;
}

export function ConstellationBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Respect reduced motion preference for accessibility and battery life
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const isMobile = window.innerWidth < 768;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodeCount = isMobile ? 16 : Math.min(44, Math.max(24, Math.floor(width / 38)));
    const maxDist = isMobile ? 115 : 155;

    const nodes: StarNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (isMobile ? 0.16 : 0.22),
      vy: (Math.random() - 0.5) * (isMobile ? 0.16 : 0.22),
      radius: Math.random() * 1.8 + 0.85,
      gold: Math.random() > 0.3,
      alpha: Math.random() * 0.5 + 0.25,
    }));

    const handleResize = () => {
      if (window.innerWidth === width && Math.abs(window.innerHeight - height) < 120) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let frameSkip = 0;
    const draw = () => {
      // On mobile, throttle background stars to 30fps so 100% of GPU stays dedicated to the 60fps scroll video
      frameSkip += 1;
      if (isMobile && frameSkip % 2 === 1) {
        animId = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.gold && b.gold
                ? `rgba(212, 175, 55, ${lineAlpha})`
                : `rgba(216, 206, 242, ${lineAlpha * 0.72})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        ctx.fillStyle = a.gold
          ? `rgba(245, 224, 155, ${a.alpha})`
          : `rgba(216, 206, 242, ${a.alpha * 0.8})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-65"
    />
  );
}
