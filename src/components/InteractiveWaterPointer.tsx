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
 * - Mouse hover/move trails delicate buoyant water bubbles.
 * - Click/tap anywhere bursts concentric water ripples and refractive splash droplets.
 * Automatically idles its animation loop when no particles are active.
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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

      // 1. Expanding Water Ripples (on click)
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.14 + 1.1;
        r.alpha *= 0.92;

        if (r.alpha < 0.02 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(24, 180, 232, ${r.alpha})`;
        ctx.lineWidth = r.lineWidth;
        ctx.stroke();

        // Inner bright highlight rim
        if (r.radius > 4) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius - 1.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${r.alpha * 0.8})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 2. Buoyant Water Bubbles (on mouse hover/move)
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.life += 1;
        b.wobblePhase += 0.14;
        b.x += b.vx + Math.sin(b.wobblePhase) * 0.45;
        b.y += b.vy;
        b.vy *= 0.99;

        const progress = b.life / b.maxLife;
        const currentAlpha = b.alpha * (1 - progress);

        if (progress >= 1 || currentAlpha <= 0.02) {
          bubbles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(220, 248, 255, ${currentAlpha * 0.38})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(24, 180, 232, ${currentAlpha * 0.85})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Crisp specular bubble glint
        ctx.beginPath();
        ctx.arc(
          b.x - b.radius * 0.32,
          b.y - b.radius * 0.32,
          Math.max(0.9, b.radius * 0.28),
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha * 0.95})`;
        ctx.fill();
        ctx.restore();
      }

      // 3. Click Water Splash Droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i];
        d.x += d.vx;
        d.y += d.vy;
        d.vy += d.gravity;
        d.vx *= 0.975;
        d.alpha *= 0.955;

        if (d.alpha <= 0.03 || d.y > height + 30) {
          droplets.splice(i, 1);
          continue;
        }

        ctx.save();
        const angle = Math.atan2(d.vy, d.vx);
        const speed = Math.hypot(d.vx, d.vy);
        const stretch = Math.min(2.1, 1 + speed * 0.1);

        ctx.translate(d.x, d.y);
        ctx.rotate(angle);
        ctx.scale(stretch, 1);

        ctx.beginPath();
        ctx.arc(0, 0, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(145, 228, 255, ${d.alpha * 0.55})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(10, 118, 204, ${d.alpha * 0.65})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Specular droplet shine
        ctx.beginPath();
        ctx.arc(-d.radius * 0.25, -d.radius * 0.25, Math.max(0.8, d.radius * 0.3), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * 0.95})`;
        ctx.fill();
        ctx.restore();
      }

      if (bubbles.length > 0 || droplets.length > 0 || ripples.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        isRunning = false;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return; // Touch screens use tap splash
      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist < 12 && now - lastSpawnTime < 45) return;

      lastX = e.clientX;
      lastY = e.clientY;
      lastSpawnTime = now;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, [role="button"], input, select'));
      const spawnCount = isInteractive ? 2 : 1;

      for (let i = 0; i < spawnCount; i++) {
        if (bubbles.length > 90) bubbles.shift();
        bubbles.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -(0.75 + Math.random() * 1.15),
          radius: (isInteractive ? 3.5 : 2.5) + Math.random() * 5.5,
          alpha: 0.72 + Math.random() * 0.25,
          life: 0,
          maxLife: 38 + Math.floor(Math.random() * 24),
          wobblePhase: Math.random() * Math.PI * 2,
        });
      }

      startLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      const cx = e.clientX;
      const cy = e.clientY;
      playWaterDropSound(soundEnabledRef.current);

      // Two staggered concentric water ripples
      ripples.push(
        { x: cx, y: cy, radius: 4, maxRadius: 68, alpha: 0.78, lineWidth: 2.2 },
        { x: cx, y: cy, radius: 1, maxRadius: 42, alpha: 0.62, lineWidth: 1.5 }
      );

      // Burst of refractive splash droplets
      const dropletCount = width < 768 ? 16 : 24;
      for (let i = 0; i < dropletCount; i++) {
        if (droplets.length > 140) droplets.shift();
        const angle = (Math.PI * 2 * i) / dropletCount + (Math.random() - 0.5) * 0.35;
        const speed = 2.2 + Math.random() * 5.2;
        droplets.push({
          x: cx + Math.cos(angle) * 4,
          y: cy + Math.sin(angle) * 4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.6,
          radius: 1.8 + Math.random() * 3.8,
          alpha: 0.88 + Math.random() * 0.12,
          gravity: 0.22 + Math.random() * 0.1,
        });
      }

      // Bonus tiny micro-bubbles rising from splash point
      for (let i = 0; i < 5; i++) {
        bubbles.push({
          x: cx + (Math.random() - 0.5) * 26,
          y: cy + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -(1.0 + Math.random() * 1.4),
          radius: 2.5 + Math.random() * 4.5,
          alpha: 0.85,
          life: 0,
          maxLife: 40 + Math.floor(Math.random() * 20),
          wobblePhase: Math.random() * Math.PI * 2,
        });
      }

      startLoop();
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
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
