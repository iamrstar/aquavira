import React, { useEffect, useRef } from 'react';

/**
 * Fixed full-viewport transparent water caustic & micro-bubble ambient canvas.
 * Sits behind all sections so translucent glass cards reveal flowing water light beneath.
 */
export const WaterBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const bubbles = Array.from({ length: width < 768 ? 22 : 38 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2 + Math.random() * 8,
      speedY: 0.22 + Math.random() * 0.45,
      drift: Math.random() * Math.PI * 2,
      alpha: 0.14 + Math.random() * 0.24,
    }));

    const ribbons = Array.from({ length: 5 }, (_, idx) => ({
      phase: idx * 1.35,
      amp: 26 + idx * 12,
      yBase: 0.18 + idx * 0.17,
      speed: 0.35 + idx * 0.08,
    }));

    let t = 0;
    let rafId = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Crystal-clear sunlit water base wash
      const baseGrad = ctx.createLinearGradient(0, 0, width * 0.35, height);
      baseGrad.addColorStop(0, '#F5FCFF');
      baseGrad.addColorStop(0.5, '#E7F7FE');
      baseGrad.addColorStop(1, '#F2FBFF');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Translucent flowing water caustic bands
      for (const r of ribbons) {
        ctx.beginPath();
        const yCenter = height * r.yBase;
        ctx.moveTo(0, yCenter);
        for (let x = 0; x <= width; x += 48) {
          const y =
            yCenter +
            Math.sin(x * 0.0045 + t * r.speed + r.phase) * r.amp +
            Math.cos(x * 0.0022 - t * 0.4 + r.phase) * (r.amp * 0.5);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const waveGrad = ctx.createLinearGradient(0, yCenter - r.amp, 0, yCenter + 220);
        waveGrad.addColorStop(0, 'rgba(24, 180, 232, 0.065)');
        waveGrad.addColorStop(0.35, 'rgba(126, 224, 255, 0.045)');
        waveGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = waveGrad;
        ctx.fill();
      }

      // Delicate rising transparent water bubbles
      for (const b of bubbles) {
        if (!reducedMotion) {
          b.y -= b.speedY;
          b.drift += 0.015;
          b.x += Math.sin(b.drift) * 0.25;
          if (b.y < -20) {
            b.y = height + 20;
            b.x = Math.random() * width;
          }
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(24, 180, 232, ${b.alpha})`;
        ctx.lineWidth = 1;
        ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * 0.9})`;
        ctx.fill();
        ctx.stroke();

        // Tiny glint inside each bubble
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, Math.max(0.8, b.r * 0.24), 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.fill();
        ctx.restore();
      }

      if (!reducedMotion && width >= 768) {
        t += 0.016;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
};
