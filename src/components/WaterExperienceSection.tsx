import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js WebGL Transparent Crystal-Water Ripple Surface.
 * Gently responds to cursor/touch movement with bright sunlit caustics.
 */
export const WaterExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || window.innerWidth < 768) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(width, height) },
    };

    const material = new THREE.ShaderMaterial({
      transparent: true,
      uniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uPointer;
        uniform vec2 uResolution;
        varying vec2 vUv;

        void main() {
          vec2 st = vUv;
          float aspect = uResolution.x / max(1.0, uResolution.y);
          vec2 p = vec2(st.x * aspect, st.y);
          vec2 ptr = vec2(uPointer.x * aspect, 1.0 - uPointer.y);

          float wave1 = sin(p.x * 4.5 + uTime * 0.7) * cos(p.y * 3.8 - uTime * 0.55);
          float wave2 = sin((p.x + p.y) * 6.2 - uTime * 0.9);
          float dist = length(p - ptr);
          float pointerRipple = sin(dist * 18.0 - uTime * 3.0) * exp(-dist * 2.8);

          float caustic = smoothstep(0.18, 0.95, 0.5 + 0.26 * wave1 + 0.22 * wave2 + 0.34 * pointerRipple);

          // Sunlit transparent water palette
          vec3 pureIce = vec3(0.94, 0.99, 1.0);
          vec3 clearAqua = vec3(0.81, 0.95, 1.0);
          vec3 skyCyan = vec3(0.50, 0.86, 0.99);
          vec3 gleamWhite = vec3(1.0, 1.0, 1.0);

          vec3 color = mix(pureIce, clearAqua, st.y);
          color = mix(color, skyCyan, caustic * 0.42);
          color += gleamWhite * pow(caustic, 3.2) * 0.28;

          gl_FragColor = vec4(color, 0.65);
        }
      `,
    });

    const plane = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(plane);

    let rafId = 0;
    let isVisible = false;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) return;
      rafId = window.requestAnimationFrame(animate);
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uPointer.value.lerp(
        new THREE.Vector2(pointerRef.current.x, pointerRef.current.y),
        0.08
      );
      renderer?.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible && !isVisible) {
          isVisible = true;
          animate();
        } else if (!visible) {
          isVisible = false;
          window.cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!renderer || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      uniforms.uResolution.value.set(w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
      plane.geometry.dispose();
      material.dispose();
      renderer?.dispose();
      if (renderer?.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: (e.clientX - rect.left) / Math.max(1, rect.width),
      y: (e.clientY - rect.top) / Math.max(1, rect.height),
    };
  };

  return (
    <section
      id="water-experience"
      onPointerMove={handlePointerMove}
      className="relative py-16 sm:py-24 md:py-32 overflow-hidden bg-gradient-to-b from-[#EDF9FF] via-[#DCF3FE] to-[#EFFAFF] md:bg-none md:bg-white/30 md:backdrop-blur-[2px] border-y border-aquavira-cyan/15 text-aquavira-deep"
    >
      {/* Interactive Three.js WebGL Crystal Water Surface */}
      <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-5 mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-aquavira-cyan">
            The Element of Aquavira
          </p>
          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-semibold text-aquavira-deep leading-tight">
            Fluid Motion. Crystal Clarity.
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Move across the surface to ripple the light—inspired by the calm transparency and bright
            reflection at the heart of AQUAVIRA.
          </p>
        </div>

        {/* Translucent Water-Glass Trio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
          {[
            {
              title: 'Clarity',
              body: 'Transparent bottle presentation engineered to showcase clean, luminous brilliance in every light.',
            },
            {
              title: 'Balance',
              body: 'Refined proportions tailored for moments large and small—from 250 ml convenience to 1000 ml dining.',
            },
            {
              title: 'Presence',
              body: 'A deep-navy medallion and fluid aesthetic built to stand apart on retail shelves and tables alike.',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-white/80 bg-white/55 backdrop-blur-xl p-7 sm:p-8 shadow-[0_20px_50px_rgba(24,180,232,0.10)] hover:bg-white/75 transition"
            >
              <div className="h-1 w-10 rounded-full bg-aquavira-cyan mb-5" />
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-aquavira-navy">
                {card.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
