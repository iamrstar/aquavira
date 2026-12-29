import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Play } from 'lucide-react';
import { RealBottleStage } from './RealBottleStage';
import { SmokeMistCanvas } from './SmokeMistCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onReplayIntro: () => void;
}

type HeroSceneId = 'ice-portal' | 'dam-scenic' | 'city-calm';

interface HeroScene {
  id: HeroSceneId;
  label: string;
  subtitle: string;
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  showFloatingBottle: boolean;
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'ice-portal',
    label: 'Ice & Dam Bottle',
    subtitle: 'Crystal Aqua & Glacial Calm in Every Bottle',
    desktopSrc: '/images/hero-ice-portal.jpg?v=2',
    mobileSrc: '/images/hero-ice-portal-mobile.jpg',
    alt: 'Crystal-clear AQUAVIRA bottle enclosing Himalayan ice peaks, cascading dam, and aqua water',
    showFloatingBottle: false,
  },
  {
    id: 'dam-scenic',
    label: 'Himalayan Dam',
    subtitle: 'Crisp Glacial Cascades & Fresh Mountain Mist',
    desktopSrc: '/images/hero-dam-scenic.jpg',
    mobileSrc: '/images/hero-dam-scenic-mobile.jpg',
    alt: 'Snow-capped peaks, white arch dam spillways, green pines, and icy aqua river',
    showFloatingBottle: true,
  },
  {
    id: 'city-calm',
    label: 'City Escape',
    subtitle: 'Calm Nature Inside Every AQUAVIRA Bottle',
    desktopSrc: '/images/aquavira-peace-hero.jpg?v=2',
    mobileSrc: '/images/aquavira-peace-hero-mobile.jpg',
    alt: 'Giant crystal-clear AQUAVIRA bottle enclosing lush emerald forest and flowing river above city traffic',
    showFloatingBottle: false,
  },
];

/**
 * Sticky Multi-Concept Hero Stage (Desktop 16:9 + Mobile 9:16):
 * Features custom glacial ice, mountain dam, and world-inside-the-bottle backdrops
 * behind the rising translucent crystal-water website curtain.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayIntro }) => {
  const [sceneId, setSceneId] = useState<HeroSceneId>('ice-portal');
  const activeScene = HERO_SCENES.find((s) => s.id === sceneId) ?? HERO_SCENES[0];

  const wrapperRef = useRef<HTMLElement | null>(null);
  const bgStageRef = useRef<HTMLDivElement | null>(null);
  const bottleRef = useRef<HTMLDivElement | null>(null);
  const smokeWrapRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(bgStageRef.current, {
        scale: 1.07,
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      if (bottleRef.current) {
        gsap.to(bottleRef.current, {
          yPercent: -14,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      gsap.to(smokeWrapRef.current, {
        opacity: 0.75,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(copyRef.current, {
        yPercent: -18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, [sceneId]);

  return (
    <section id="top" ref={wrapperRef} className="relative h-[112vh] sm:h-[124vh]">
      {/* Sticky Full-Screen Scene Behind the Rising Website */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[4.25rem] pb-3 sm:pt-20 sm:pb-6">
        {/* Layer 1: Responsive Desktop (16:9) & Mobile (9:16) Hero Backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <div ref={bgStageRef} className="h-full w-full">
            <picture key={activeScene.id} className="block h-full w-full">
              <source media="(min-width: 768px)" srcSet={activeScene.desktopSrc} />
              <img
                src={activeScene.mobileSrc}
                alt={activeScene.alt}
                className="h-full w-full object-cover object-center"
              />
            </picture>
          </div>
          {/* Soft upper sky sheen for headline legibility */}
          <div className="absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-[#EAF5FB]/65 via-[#F4FAFD]/20 to-transparent" />
          {/* Gentle bottom scrim so CTA controls stay legible */}
          <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#04182B]/85 via-[#072642]/38 to-transparent" />
        </div>

        {/* Layer 2: Subtle Drifting Vapor Mist */}
        <div ref={smokeWrapRef} className="pointer-events-none absolute inset-0 z-10 opacity-45">
          <SmokeMistCanvas />
        </div>

        {/* Layer 3: Editorial Headline + Center Stage + Bottom Action & Backdrop Selector */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col items-center justify-between text-center">
          {/* Top Minimal Slogan */}
          <div
            ref={copyRef}
            className={`space-y-1 sm:space-y-2 max-w-3xl mx-auto ${
              activeScene.showFloatingBottle
                ? 'pt-0.5 sm:pt-2'
                : 'pt-0.5 sm:pt-2 md:pt-8 lg:pt-[clamp(2rem,5.5svh,4rem)]'
            }`}
          >
            <h1 className="font-editorial text-[1.75rem] sm:text-3xl md:text-[2.6rem] lg:text-[3.1rem] font-semibold tracking-[0.04em] sm:tracking-[0.08em] uppercase text-aquavira-deep leading-[1.06] drop-shadow-[0_2px_18px_rgba(255,255,255,0.92)]">
              Pure Refreshment.{' '}
              <span className="text-aquavira-navy block sm:inline">Elevated.</span>
            </h1>
            <p className="text-[11px] sm:text-sm font-semibold tracking-[0.16em] uppercase text-aquavira-navy/85 drop-shadow-[0_1px_10px_rgba(255,255,255,0.9)]">
              {activeScene.subtitle}
            </p>
          </div>

          {/* Centerpiece: Floating Real Bottle on Scenic Backdrop, or Open Window for Portal Artworks */}
          {activeScene.showFloatingBottle ? (
            <div ref={bottleRef} className="relative my-auto flex flex-col items-center justify-center">
              <div className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-60 w-60 sm:h-80 sm:w-80 rounded-full border border-white/65 animate-ripple-expand" />
              <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 sm:h-[28rem] sm:w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.68)_0%,rgba(126,224,255,0.32)_45%,transparent_72%)]" />
              <div className="relative animate-float-slow">
                <RealBottleStage
                  alt="AQUAVIRA bottle above snow peaks, dam spillway, and aqua glacial river"
                  showReflection={true}
                  className="w-[clamp(8.5rem,21svh,11.5rem)] sm:w-[clamp(10rem,22svh,13.5rem)] lg:w-[clamp(11.5rem,23.5svh,16.5rem)]"
                />
              </div>
            </div>
          ) : (
            <div className="flex-1" aria-hidden="true" />
          )}

          {/* Bottom Action, Backdrop Switcher & Scroll-to-Open Dock */}
          <div className="w-full max-w-md sm:max-w-none mx-auto space-y-2 sm:space-y-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-5">
            {/* Compact Backdrop Concept Switcher */}
            <div
              className="inline-flex items-center gap-1 rounded-full bg-black/30 border border-white/25 backdrop-blur-md p-1 shadow-sm"
              role="group"
              aria-label="Hero backdrop concept"
            >
              {HERO_SCENES.map((scene) => {
                const isActive = scene.id === activeScene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneId(scene.id)}
                    className={`rounded-full px-2.5 sm:px-3.5 py-1 text-[10px] sm:text-xs font-bold transition ${
                      isActive
                        ? 'bg-white text-aquavira-navy shadow-sm'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {scene.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex sm:flex-wrap items-center justify-center gap-3.5">
              <a
                href="#collection"
                className="inline-flex items-center justify-center rounded-full bg-aquavira-navy px-7 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-black/35 hover:bg-aquavira-royal transition"
              >
                Explore Collection
              </a>
              <a
                href="#discover"
                className="inline-flex items-center justify-center rounded-full border border-white bg-white/95 px-6 py-3 text-sm font-bold tracking-wide text-aquavira-navy shadow-lg hover:bg-white transition"
              >
                Discover AQUAVIRA
              </a>
              <button
                type="button"
                onClick={onReplayIntro}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/80 bg-white/85 backdrop-blur-md px-4 py-2.5 sm:py-3 text-xs font-bold text-aquavira-navy shadow-md hover:bg-white transition"
              >
                <Play className="w-3.5 h-3.5 fill-current text-aquavira-cyan" />
                Splash Intro
              </button>
            </div>

            <a
              href="#discover"
              className="inline-flex items-center gap-2 rounded-full bg-white/20 border border-white/35 backdrop-blur-md px-4 py-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.2em] uppercase text-white shadow-sm hover:bg-aquavira-navy transition"
            >
              <span className="sm:hidden">Swipe Up to Open Website</span>
              <span className="hidden sm:inline">Scroll to Open Website</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce text-aquavira-ice" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
