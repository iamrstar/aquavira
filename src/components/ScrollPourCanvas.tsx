import React, { useEffect, useRef } from 'react';

interface PourDrop {
  offsetX: number;
  yRatio: number;
  speed: number;
  radius: number;
  alpha: number;
}

/**
 * Scroll-driven translucent crystal-water pour ribbon (desktop `>= 768px`).
 * Only renders while actively scrolling and auto-pauses when idle to save battery & GPU.
 */
export const ScrollPourCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const drops: PourDrop[] = Array.from({ length: 16 }, () => ({
      offsetX: (Math.random() - 0.5) * 30,
      yRatio: Math.random(),
      speed: 0.008 + Math.random() * 0.012,
      radius: 2 + Math.random() * 4,
      alpha: 0.35 + Math.random() * 0.45,
    }));

    let targetProgress = 0;
    let currentProgress = 0;
    let t = 0;
    let rafId = 0;
    let isRunning = false;
    let lastScrollTime = 0;

    const render = () => {
      currentProgress += (targetProgress - currentProgress) * 0.12;
      ctx.clearRect(0, 0, width, height);

      const visibility =
        currentProgress < 0.04
          ? currentProgress / 0.04
          : currentProgress > 0.78
          ? Math.max(0, 1 - (currentProgress - 0.78) / 0.22)
          : 1;

      if (visibility > 0.02) {
        const streamX = width * 0.26;
        const streamTop = height * 0.08;
        const streamLength = height * (0.28 + currentProgress * 0.58);
        const streamBottom = Math.min(height * 0.92, streamTop + streamLength);

        ctx.save();
        ctx.globalAlpha = visibility * 0.5;

        const ribbonGrad = ctx.createLinearGradient(streamX, streamTop, streamX, streamBottom);
        ribbonGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        ribbonGrad.addColorStop(0.25, 'rgba(126, 224, 255, 0.55)');
        ribbonGrad.addColorStop(0.75, 'rgba(24, 180, 232, 0.45)');
        ribbonGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.beginPath();
        const halfWidth = 14;
        for (let y = streamTop; y <= streamBottom; y += 16) {
          const sway = Math.sin(y * 0.022 - t * 3.2) * 9;
          const taper = Math.sin(((y - streamTop) / Math.max(1, streamBottom - streamTop)) * Math.PI);
          const x = streamX + sway - halfWidth * (0.4 + 0.6 * taper);
          if (y === streamTop) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let y = streamBottom; y >= streamTop; y -= 16) {
          const sway = Math.sin(y * 0.022 - t * 3.2) * 9;
          const taper = Math.sin(((y - streamTop) / Math.max(1, streamBottom - streamTop)) * Math.PI);
          const x = streamX + sway + halfWidth * (0.4 + 0.6 * taper);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = ribbonGrad;
        ctx.fill();

        for (const d of drops) {
          d.yRatio += d.speed;
          if (d.yRatio > 1) d.yRatio = 0;

          const py = streamTop + d.yRatio * (streamBottom - streamTop);
          const px = streamX + Math.sin(py * 0.022 - t * 3.2) * 9 + d.offsetX * 0.55;

          ctx.beginPath();
          ctx.arc(px, py, d.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * visibility})`;
          ctx.fill();
        }

        ctx.restore();
      }

      const recentlyScrolled = performance.now() - lastScrollTime < 650;
      const settled = Math.abs(targetProgress - currentProgress) < 0.002;
      if ((visibility > 0.02 || !settled) && (recentlyScrolled || !settled)) {
        t += 0.016;
        rafId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, width, height);
        isRunning = false;
      }
    };

    const updateScroll = () => {
      const y = window.scrollY;
      const maxRange = Math.max(1, height * 2.2);
      targetProgress = Math.min(1, Math.max(0, y / maxRange));
      lastScrollTime = performance.now();
      if (!isRunning && targetProgress > 0.01) {
        isRunning = true;
        rafId = window.requestAnimationFrame(render);
      }
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] hidden md:block h-full w-full"
    />
  );
};
