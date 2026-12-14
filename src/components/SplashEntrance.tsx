import React, { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import { ArrowRight, Droplets, Volume2, VolumeX } from 'lucide-react';
import { RealBottleStage } from './RealBottleStage';
import { playBottlePopSound } from '../utils/waterSound';

interface SplashEntranceProps {
  onComplete: () => void;
  soundEnabled?: boolean;
  onToggleSound?: () => void;
}

/**
 * 4-Scene Cinematic AQUAVIRA Opening on a Transparent Crystal-Water Backdrop:
 * 1) Initial Appearance: Actual AQUAVIRA bottle centered in sunlit clear-water atmosphere.
 * 2) Bottle Cap Opening (GSAP): Camera pushes in while the actual cap rotates, lifts & separates.
 * 3) Water Explosion (Three.js WebGL): Transparent refractive 3D water droplets & mist burst outward.
 * 4) Seamless Transition: Translucent liquid wave sweeps across screen to reveal homepage.
 */
export const SplashEntrance: React.FC<SplashEntranceProps> = ({
  onComplete,
  soundEnabled = false,
  onToggleSound,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const bottleStageRef = useRef<HTMLDivElement | null>(null);
  const capRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const neckBurstRef = useRef<HTMLDivElement | null>(null);
  const liquidWaveRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const threeContainerRef = useRef<HTMLDivElement | null>(null);

  const [phaseLabel, setPhaseLabel] = useState<'ready' | 'opening' | 'splashing'>('ready');
  const triggeredRef = useRef(false);
  const completedRef = useRef(false);
  const explosionActiveRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem('aquavira_intro_seen', '1');
    } catch {
      // Ignore storage failures in restricted contexts
    }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishIntro();
    }
  }, [finishIntro]);

  // Three.js WebGL Transparent Refractive Water Droplets
  useEffect(() => {
    const container = threeContainerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.z = 12;

    const isMobile = width < 768;
    const count = isMobile ? 360 : 620;

    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spread = Math.random() * 0.45;
      positions[i * 3] = Math.cos(angle) * spread;
      positions[i * 3 + 1] = 2.6 + (Math.random() - 0.5) * 0.35;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.4;

      const radialSpeed = 0.06 + Math.random() * 0.24;
      velocities[i * 3] = Math.cos(angle) * radialSpeed;
      velocities[i * 3 + 1] = 0.08 + Math.random() * 0.26;
      velocities[i * 3 + 2] = 0.04 + Math.random() * 0.22;

      sizes[i] = (isMobile ? 18 : 24) + Math.random() * 44;
      seeds[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uOpacity: { value: 0.0 },
        uPixelRatio: { value: dpr },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aSeed;
        varying float vSeed;
        uniform float uPixelRatio;
        void main() {
          vSeed = aSeed;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio * (10.0 / max(1.0, -mvPosition.z));
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vSeed;
        uniform float uOpacity;
        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float dist = length(uv);
          if (dist > 0.5) discard;

          // Clear water droplet: translucent pale center, cool refraction rim, white specular gleam
          float body = smoothstep(0.5, 0.14, dist);
          float rim = smoothstep(0.26, 0.46, dist) * (1.0 - smoothstep(0.45, 0.5, dist));
          float gleam = smoothstep(0.16, 0.02, length(uv - vec2(-0.15, 0.15)));

          vec3 clearFill = mix(vec3(0.76, 0.95, 1.0), vec3(0.45, 0.85, 0.98), vSeed);
          vec3 rimRefraction = vec3(0.06, 0.52, 0.86);
          vec3 col = clearFill * body + rimRefraction * rim * 0.85 + vec3(1.0) * gleam * 1.1;

          float alpha = (body * 0.28 + rim * 0.72 + gleam * 0.85) * uOpacity;
          gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.92));
        }
      `,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    let rafId = 0;
    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      if (explosionActiveRef.current) {
        material.uniforms.uOpacity.value = Math.min(1.0, material.uniforms.uOpacity.value + 0.1);
        const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < count; i++) {
          const ix = i * 3;
          positions[ix] += velocities[ix];
          positions[ix + 1] += velocities[ix + 1];
          positions[ix + 2] += velocities[ix + 2];
          velocities[ix + 1] -= 0.0042;
          velocities[ix] *= 0.992;
        }
        posAttr.needsUpdate = true;
      }
      renderer?.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
      geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const playOpeningSequence = useCallback(() => {
    if (triggeredRef.current) return;
    triggeredRef.current = true;
    setPhaseLabel('opening');

    const tl = gsap.timeline({
      onComplete: finishIntro,
    });

    tl.to(
      bottleStageRef.current,
      {
        scale: 1.12,
        y: 12,
        duration: 0.72,
        ease: 'power2.inOut',
      },
      0
    )
      .to(
        capRef.current,
        {
          rotation: -10,
          y: -8,
          duration: 0.24,
          ease: 'power1.inOut',
        },
        0.15
      )
      .to(
        capRef.current,
        {
          y: -96,
          x: 28,
          rotation: 26,
          scale: 1.06,
          opacity: 0.92,
          duration: 0.55,
          ease: 'back.out(1.4)',
        },
        0.38
      )
      .add(() => {
        setPhaseLabel('splashing');
        explosionActiveRef.current = true;
        playBottlePopSound(soundEnabledRef.current);
      }, 0.52)
      .fromTo(
        neckBurstRef.current,
        { scale: 0.2, opacity: 0 },
        { scale: 1.9, opacity: 0.95, duration: 0.55, ease: 'power3.out' },
        0.52
      )
      .to(
        neckBurstRef.current,
        { opacity: 0, scale: 2.9, duration: 0.6, ease: 'power2.out' },
        1.05
      )
      .to(
        titleRef.current,
        { opacity: 0, y: -12, duration: 0.35, ease: 'power2.in' },
        0.85
      )
      .fromTo(
        liquidWaveRef.current,
        { scale: 0.05, opacity: 0 },
        { scale: 9, opacity: 0.95, duration: 0.95, ease: 'power3.inOut' },
        1.05
      )
      .to(
        overlayRef.current,
        {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
        },
        1.78
      );
  }, [finishIntro]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bottleStageRef.current,
        { y: 36, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.95, ease: 'power3.out' }
      );
      gsap.fromTo(
        titleRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, delay: 0.25, ease: 'power2.out' }
      );
    });

    const autoTimer = window.setTimeout(() => {
      playOpeningSequence();
    }, 1150);

    return () => {
      window.clearTimeout(autoTimer);
      ctx.revert();
    };
  }, [playOpeningSequence]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5FCFF]/95 via-[#E2F6FE]/90 to-[#CBEFFF]/90 backdrop-blur-2xl text-aquavira-deep"
      role="dialog"
      aria-label="AQUAVIRA Cinematic Introduction"
    >
      {/* Sunlit Transparent Water Caustic Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-[110px]" />
        <div className="absolute -bottom-24 left-1/2 h-[320px] w-[680px] -translate-x-1/2 rounded-full bg-aquavira-cyan/25 blur-[110px]" />
      </div>

      {/* Top Brand Bar + Sound & Skip Intro */}
      <div className="absolute top-5 inset-x-5 z-40 flex items-center justify-between max-w-6xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-aquavira-navy">
          <Droplets className="w-4 h-4 text-aquavira-cyan" />
          <span>SBS AQUAVIRA</span>
        </div>
        <div className="flex items-center gap-2">
          {onToggleSound && (
            <button
              type="button"
              onClick={onToggleSound}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-aquavira-navy/20 bg-white/75 text-aquavira-navy backdrop-blur-md shadow-sm transition hover:bg-white"
              aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
              title={soundEnabled ? 'Sound On' : 'Enable Sound'}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-aquavira-cyan" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={finishIntro}
            className="inline-flex items-center gap-1.5 rounded-full border border-aquavira-navy/20 bg-white/75 px-4 py-1.5 text-xs font-semibold tracking-wide text-aquavira-navy backdrop-blur-md shadow-sm transition hover:bg-aquavira-navy hover:text-white focus:outline-none focus:ring-2 focus:ring-aquavira-cyan"
          >
            Skip Intro
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Three.js WebGL Refractive Water Droplets */}
      <div ref={threeContainerRef} className="pointer-events-none absolute inset-0 z-30" />

      {/* Translucent Crystal Water Transition Wave */}
      <div
        ref={liquidWaveRef}
        className="pointer-events-none absolute z-35 h-56 w-56 rounded-full opacity-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.92)_0%,rgba(196,241,255,0.72)_45%,rgba(24,180,232,0.38)_75%,transparent_100%)] backdrop-blur-md"
      />

      {/* Centered Actual AQUAVIRA Bottle */}
      <div className="relative z-20 flex flex-col items-center px-6">
        <button
          type="button"
          onClick={playOpeningSequence}
          className="group relative cursor-pointer focus:outline-none"
          aria-label="Open AQUAVIRA bottle cap"
        >
          <div
            ref={neckBurstRef}
            className="pointer-events-none absolute top-[5%] left-1/2 -translate-x-1/2 h-28 w-28 rounded-full opacity-0 bg-[radial-gradient(circle,rgba(255,255,255,0.98)_0%,rgba(126,224,255,0.75)_45%,transparent_72%)] blur-[1px]"
          />

          <RealBottleStage
            ref={bottleStageRef}
            capRef={capRef}
            bodyRef={bodyRef}
            alt="AQUAVIRA Water Bottle"
            className="w-40 sm:w-48 md:w-56 mx-auto"
          />
        </button>

        <div ref={titleRef} className="mt-5 text-center space-y-1.5">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-aquavira-cyan">
            {phaseLabel === 'ready'
              ? 'Tap Bottle or Wait to Uncap'
              : phaseLabel === 'opening'
                ? 'Opening Seal...'
                : 'Pure Refreshment. Elevated.'}
          </p>
          <p className="font-editorial text-2xl sm:text-3xl font-semibold text-aquavira-navy tracking-wide">
            AQUAVIRA
          </p>
        </div>
      </div>
    </div>
  );
};
