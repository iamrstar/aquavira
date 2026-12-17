import React, { useEffect, useRef } from 'react';
import { playWaterDropSound } from '../utils/waterSound';

interface InteractiveWaterPointerProps {
  soundEnabled?: boolean;
}

interface HoverBubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  wobblePhase: number;
}

interface SplashDroplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  gravity: number;
}

interface SplashRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  lineWidth: number;
}

/**
 * Global non-blocking (`pointer-events-none`) water interaction layer:
 * - Desktop (`pointer: fine`): hover trails buoyant water bubbles; click bursts droplets + ripples.
 * - Mobile / iPhone (`pointer: coarse` or `< 768px`): zero splash on scroll/drag; ONLY shows
 *   a small, clean single water-ripple effect when tapping an actual button or link (`click`).
 */
export const InteractiveWaterPointer: React.FC<InteractiveWaterPointerProps> = ({
  soundEnabled = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobileMode = width < 768 || isCoarsePointer;
    let dpr = isMobileMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobileMode = width < 768 || isCoarsePointer;
      dpr = isMobileMode ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const bubbles: HoverBubble[] = [];
    const droplets: SplashDroplet[] = [];
    const ripples: SplashRipple[] = [];

    let rafId = 0;
    let isRunning = false;
    let lastX = -999;
    let lastY = -999;
    let lastSpawnTime = 0;

    const startLoop = () => {
      if (isRunning) return;
      isRunning = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Expanding Water Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.2 + 1.0;
        r.alpha *= 0.87;

        if (r.alpha < 0.03 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(24, 180, 232, ${r.alpha})`;
        ctx.lineWidth = r.lineWidth;
        ctx.stroke();
      }

      // 2. Buoyant Water Bubbles (desktop hover only)
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.life += 1;
        b.wobblePhase += 0.14;
        b.x += b.vx + Math.sin(b.wobblePhase) * 0.4;
        b.y += b.vy;

        const progress = b.life / b.maxLife;
        const currentAlpha = b.alpha * (1 - progress);

        if (progress >= 1 || currentAlpha <= 0.03) {
          bubbles.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 248, 255, ${currentAlpha * 0.35})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(24, 180, 232, ${currentAlpha * 0.8})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 3. Water Splash Droplets (desktop clicks)
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vy += d.gravity;
        d.vx *= 0.97;
        d.alpha *= 0.93;

        if (d.alpha <= 0.04 || d.y > height + 20) {
          droplets.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(126, 224, 255, ${d.alpha * 0.65})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(10, 118, 204, ${d.alpha * 0.6})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      if (bubbles.length > 0 || droplets.length > 0 || ripples.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isMobileMode || e.pointerType !== 'mouse') return;

      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist < 14 && now - lastSpawnTime < 45) return;

      lastX = e.clientX;
      lastY = e.clientY;
      lastSpawnTime = now;

      if (bubbles.length > 60) bubbles.shift();
      bubbles.push({
        x: e.clientX + (Math.random() - 0.5) * 12,
        y: e.clientY + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.75 + Math.random() * 1.05),
        radius: 2.5 + Math.random() * 4.5,
        alpha: 0.72,
        life: 0,
        maxLife: 34 + Math.floor(Math.random() * 18),
        wobblePhase: Math.random() * Math.PI * 2,
      });

      startLoop();
    };

    // Desktop click splash anywhere
    const handlePointerDown = (e: PointerEvent) => {
      if (isMobileMode || e.pointerType !== 'mouse') return;

      const cx = e.clientX;
      const cy = e.clientY;
      playWaterDropSound(soundEnabledRef.current);

      if (ripples.length > 4) ripples.shift();
      ripples.push(
        { x: cx, y: cy, radius: 4, maxRadius: 66, alpha: 0.72, lineWidth: 2 },
        { x: cx, y: cy, radius: 1, maxRadius: 42, alpha: 0.55, lineWidth: 1.4 }
      );

      for (let i = 0; i < 18; i++) {
        if (droplets.length > 72) droplets.shift();
        const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.35;
        const speed = 2.2 + Math.random() * 4.8;
        droplets.push({
          x: cx + Math.cos(angle) * 3,
          y: cy + Math.sin(angle) * 3,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          radius: 1.8 + Math.random() * 3.2,
          alpha: 0.85,
          gravity: 0.24,
        });
      }

      startLoop();
    };

    // Mobile / iPhone: ONLY trigger a small clean ripple when genuinely tapping a button/link
    const handleClick = (e: MouseEvent) => {
      if (!isMobileMode) return;
      const target = e.target as HTMLElement | null;
      const control = target?.closest('a, button, [role="button"]') as HTMLElement | null;
      if (!control) return;

      let cx = e.clientX;
      let cy = e.clientY;
      if (!cx && !cy) {
        const rect = control.getBoundingClientRect();
        cx = rect.left + rect.width / 2;
        cy = rect.top + rect.height / 2;
      }

      playWaterDropSound(soundEnabledRef.current);

      if (ripples.length > 3) ripples.shift();
      ripples.push({
        x: cx,
        y: cy,
        radius: 5,
        maxRadius: 34,
        alpha: 0.72,
        lineWidth: 1.8,
      });

      startLoop();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('click', handleClick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
    />
  );
};
