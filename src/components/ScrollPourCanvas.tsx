import React, { useEffect, useRef } from 'react';

interface PourDrop {
  offsetX: number;
  yRatio: number;
  speed: number;
  radius: number;
  alpha: number;
}

/**
 * Scroll-driven translucent crystal-water pour ribbon that flows cleanly down
 * the viewport while scrolling through the top hero & mineral emergence sections.
 */
export const ScrollPourCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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

    const drops: PourDrop[] = Array.from({ length: 18 }, () => ({
      offsetX: (Math.random() - 0.5) * 32,
      yRatio: Math.random(),
      speed: 0.008 + Math.random() * 0.012,
      radius: 2 + Math.random() * 4.5,
      alpha: 0.35 + Math.random() * 0.45,
    }));

    let targetProgress = 0;
    let currentProgress = 0;
    let t = 0;
    let rafId = 0;

    const updateScroll = () => {
      const y = window.scrollY;
      // Active primarily while scrolling between the Dhanbad stage (0) and Collection (~2.2 viewports)
      const maxRange = Math.max(1, height * 2.2);
      targetProgress = Math.min(1, Math.max(0, y / maxRange));
    };
    updateScroll();

    const render = () => {
      currentProgress += (targetProgress - currentProgress) * 0.1;
      ctx.clearRect(0, 0, width, height);

      // Stream visibility bell curve: fades in on scroll, fades out gently lower down
      const visibility =
        currentProgress < 0.04
          ? currentProgress / 0.04
          : currentProgress > 0.78
            ? Math.max(0, 1 - (currentProgress - 0.78) / 0.22)
            : 1;

      if (visibility > 0.02) {
        const streamX = width < 768 ? width * 0.5 : width * 0.26;
        const streamTop = height * 0.08;
        const streamLength = height * (0.28 + currentProgress * 0.58);
        const streamBottom = Math.min(height * 0.92, streamTop + streamLength);

        // Soft undulating crystal-water pour ribbon
        ctx.save();
        ctx.globalAlpha = visibility * 0.52;

        const ribbonGrad = ctx.createLinearGradient(streamX, streamTop, streamX, streamBottom);
        ribbonGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        ribbonGrad.addColorStop(0.25, 'rgba(126, 224, 255, 0.55)');
        ribbonGrad.addColorStop(0.75, 'rgba(24, 180, 232, 0.45)');
        ribbonGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.beginPath();
        const halfWidth = width < 768 ? 10 : 14;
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

        // Trailing droplets falling inside the pour stream
        for (const d of drops) {
          d.yRatio += d.speed;
          if (d.yRatio > 1) d.yRatio = 0;

          const py = streamTop + d.yRatio * (streamBottom - streamTop);
          const px = streamX + Math.sin(py * 0.022 - t * 3.2) * 9 + d.offsetX * 0.55;

          ctx.beginPath();
          ctx.arc(px, py, d.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * visibility})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(24, 180, 232, ${d.alpha * 0.65 * visibility})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        ctx.restore();
      }

      t += 0.016;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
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
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
};

