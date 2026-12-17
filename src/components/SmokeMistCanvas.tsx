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

function createSmokeSprite(rgb: string): HTMLCanvasElement {
  const size = 128;
  const offscreen = document.createElement('canvas');
  offscreen.width = size;
  offscreen.height = size;
  const octx = offscreen.getContext('2d');
  if (octx) {
    const half = size / 2;
    const grad = octx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(${rgb}, 1)`);
    grad.addColorStop(0.45, `rgba(${rgb}, 0.55)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    octx.fillStyle = grad;
    octx.fillRect(0, 0, size, size);
  }
  return offscreen;
}

/**
 * High-FPS volumetric mist & cool water-vapor smoke canvas using pre-rendered
 * offscreen sprites and automatic IntersectionObserver pause when offscreen.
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
    let isMobile = width < 768;
    let dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      isMobile = width < 768;
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sprites = {
      white: createSmokeSprite('255, 255, 255'),
      ice: createSmokeSprite('185, 238, 255'),
      warm: createSmokeSprite('255, 248, 232'),
    };

    const puffCount = isMobile ? 12 : 28;
    const tints: Array<'white' | 'ice' | 'warm'> = ['white', 'ice', 'white', 'warm'];

    const puffs: SmokePuff[] = Array.from({ length: puffCount }, (_, idx) => ({
      x: Math.random() * width,
      y: height * (0.04 + Math.random() * 0.94),
      vx: (Math.random() - 0.35) * 0.36,
      vy: -(0.18 + Math.random() * 0.32),
      radius: (isMobile ? 105 : 175) + Math.random() * 170,
      baseAlpha: 0.15 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      tint: tints[idx % tints.length],
    }));

    const sparkleCount = isMobile ? 12 : 34;
    const sparkles: UpperSparkle[] = Array.from({ length: sparkleCount }, () => ({
      x: Math.random() * width,
      y: height * (0.06 + Math.random() * 0.65),
      r: 1.5 + Math.random() * 3,
      vy: -(0.28 + Math.random() * 0.42),
      phase: Math.random() * Math.PI * 2,
      alpha: 0.3 + Math.random() * 0.45,
    }));

    let rafId = 0;
    let t = 0;
    let isVisible = true;

    const draw = () => {
      if (!isVisible) return;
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

        ctx.globalAlpha = p.baseAlpha;
        ctx.drawImage(
          sprites[p.tint],
          p.x - p.radius,
          p.y - p.radius,
          p.radius * 2,
          p.radius * 2
        );
      }
      ctx.globalAlpha = 1;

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
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha * twinkle * 0.7})`;
        ctx.fill();
      }

      if (!reducedMotion) {
        t += 0.016;
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const nowVisible = entries.some((e) => e.isIntersecting);
        if (nowVisible && !isVisible) {
          isVisible = true;
          rafId = window.requestAnimationFrame(draw);
        } else if (!nowVisible) {
          isVisible = false;
          if (rafId) window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    draw();
    window.addEventListener('resize', resize);

    return () => {
      observer.disconnect();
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
