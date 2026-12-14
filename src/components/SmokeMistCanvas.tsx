import React, { useEffect, useRef } from 'react';

interface SmokeMistCanvasProps {
  className?: string;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  tint: 'white' | 'ice' | 'warm';
}

interface UpperSparkle {
  x: number;
  y: number;
  r: number;
  vy: number;
  phase: number;
  alpha: number;
}

/**
 * Soft drifting volumetric mist & cool water-vapor smoke canvas
 * plus upper-sky rising aquatic mist droplets around the floating AQUAVIRA bottle.
 */
export const SmokeMistCanvas: React.FC<SmokeMistCanvasProps> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const puffCount = width < 768 ? 22 : 34;
    const tints: Array<'white' | 'ice' | 'warm'> = ['white', 'ice', 'white', 'warm'];

    const puffs: SmokePuff[] = Array.from({ length: puffCount }, (_, idx) => ({
      x: Math.random() * width,
      y: height * (0.04 + Math.random() * 0.94),
      vx: (Math.random() - 0.35) * 0.38,
      vy: -(0.18 + Math.random() * 0.34),
      radius: (width < 768 ? 115 : 175) + Math.random() * 195,
      baseAlpha: 0.16 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
      tint: tints[idx % tints.length],
    }));

    const sparkleCount = width < 768 ? 24 : 38;
    const sparkles: UpperSparkle[] = Array.from({ length: sparkleCount }, () => ({
      x: Math.random() * width,
      y: height * (0.06 + Math.random() * 0.65),
      r: 1.5 + Math.random() * 3.5,
      vy: -(0.28 + Math.random() * 0.45),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.3 + Math.random() * 0.48,
    }));

    let rafId = 0;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of puffs) {
        if (!reducedMotion) {
          p.x += p.vx + Math.sin(t * 0.4 + p.phase) * 0.24;
          p.y += p.vy;
          if (p.y < -p.radius) {
            p.y = height + p.radius * 0.6;
            p.x = Math.random() * width;
          }
          if (p.x > width + p.radius) p.x = -p.radius;
          if (p.x < -p.radius) p.x = width + p.radius;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        const rgb =
          p.tint === 'ice'
            ? '185, 238, 255'
            : p.tint === 'warm'
            ? '255, 248, 232'
            : '255, 255, 255';

        grad.addColorStop(0, `rgba(${rgb}, ${p.baseAlpha})`);
        grad.addColorStop(0.45, `rgba(${rgb}, ${p.baseAlpha * 0.55})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate upper-sky shimmering mist droplets
      for (const s of sparkles) {
        if (!reducedMotion) {
          s.y += s.vy;
          s.x += Math.sin(t * 0.9 + s.phase) * 0.2;
          if (s.y < height * 0.04) {
            s.y = height * 0.72;
            s.x = Math.random() * width;
          }
        }

        const twinkle = 0.65 + 0.35 * Math.sin(t * 1.8 + s.phase);
        ctx.save();
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * twinkle * 0.7})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(24, 180, 232, ${s.alpha * twinkle * 0.65})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.restore();
      }

      if (!reducedMotion) {
        t += 0.016;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();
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
      className={`pointer-events-none h-full w-full ${className}`}
    />
  );
};
