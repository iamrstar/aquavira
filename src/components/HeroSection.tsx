import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Play, Sparkles } from 'lucide-react';
import { RealBottleStage } from './RealBottleStage';
import { SmokeMistCanvas } from './SmokeMistCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onReplayIntro: () => void;
}

/**
 * Sticky Dhanbad + Floating AQUAVIRA Bottle + Volumetric Smoke Curtain:
 * Stays pinned behind as the visitor scrolls, creating a smooth reveal where
 * the main translucent crystal-water website glides up over Dhanbad & the bottle.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayIntro }) => {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const bgImageRef = useRef<HTMLImageElement | null>(null);
  const bottleRef = useRef<HTMLDivElement | null>(null);
  const smokeWrapRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(bgImageRef.current, {
        scale: 1.1,
        yPercent: 4,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(bottleRef.current, {
        yPercent: -16,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(smokeWrapRef.current, {
        opacity: 0.95,
        scale: 1.12,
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
        opacity: 0.25,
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
  }, []);

  return (
    <section id="top" ref={wrapperRef} className="relative h-[112vh] sm:h-[124vh]">
      {/* Sticky Full-Screen Scene Behind the Rising Website */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between pt-[4.25rem] pb-4 sm:pt-24 sm:pb-12">
        {/* Layer 1: Final Dhanbad Cityscape, Dam & Coal Mines Backdrop */}
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#CBEBFF] via-[#E8F7FF] to-[#030624]">
          {/* On portrait phones, anchor the 16:9 panorama in the lower 58% with a feathered sky blend so mines, dam & headframes aren't over-zoomed or stretched */}
          <div
            className="absolute inset-x-0 -bottom-3 h-[60svh] sm:inset-0 sm:h-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, black 34%, black 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 18%, black 34%, black 100%)',
            }}
          >
            <img
              ref={bgImageRef}
              src="/images/final-backdrop-3.jpg"
              alt="Dhanbad open-pit coal mines, spillway dam, headframes, and sunlit valley"
              className="h-full w-full object-cover object-[50%_55%] sm:object-bottom"
            />
          </div>

          {/* Deeper upper aquatic-ice sky band + shimmering sunlight rays */}
          <div className="absolute inset-x-0 top-0 h-[44%] bg-gradient-to-b from-[#CBEBFF]/95 via-[#E8F7FF]/60 to-transparent" />
          <div className="absolute -top-24 left-[12%] h-[60%] w-28 sm:w-44 bg-gradient-to-b from-white/75 via-aquavira-ice/30 to-transparent blur-xl animate-shimmer-ray" />
          <div className="absolute -top-20 right-[14%] h-[55%] w-24 sm:w-36 bg-gradient-to-b from-white/65 via-aquavira-ice/25 to-transparent blur-xl animate-shimmer-ray" />
          {/* Deeper bottom midnight-navy vignette for rich contrast */}
          <div className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-t from-[#030624]/95 via-[#0A1156]/50 to-transparent" />
        </div>

        {/* Layer 2: Drifting Volumetric Smoke & Vapor Effect */}
        <div ref={smokeWrapRef} className="pointer-events-none absolute inset-0 z-10 opacity-80">
          <SmokeMistCanvas />
        </div>

        {/* Layer 3: Editorial Headline Above + Commanding Bottle + Bottom Action Dock */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col items-center justify-between text-center">
          {/* Top Editorial Headline */}
          <div ref={copyRef} className="space-y-1.5 sm:space-y-3 pt-1 sm:pt-3 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/85 bg-white/80 backdrop-blur-md px-3.5 py-1 text-[9.5px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.26em] text-aquavira-navy shadow-sm">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-aquavira-cyan" />
              <span>Dhanbad, Jharkhand • India</span>
            </div>

            <h1 className="font-editorial text-[2.15rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-tight text-aquavira-deep leading-[1.02] drop-shadow-[0_2px_18px_rgba(255,255,255,0.95)]">
              PURE REFRESHMENT.{' '}
              <span className="text-aquavira-navy block sm:inline">ELEVATED.</span>
            </h1>

            <p className="text-[13px] sm:text-base md:text-lg text-aquavira-deep/90 font-medium max-w-xs sm:max-w-xl mx-auto">
              Discover the refreshing experience of <strong className="text-aquavira-navy">AQUAVIRA</strong>.
            </p>
          </div>

          {/* Center Commanding Actual AQUAVIRA Bottle Above Dhanbad */}
          <div ref={bottleRef} className="relative my-auto pt-2 flex flex-col items-center justify-center">
            {/* Upper ripple ring & soft radial halo behind bottle */}
            <div className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 h-52 w-52 sm:h-72 sm:w-72 rounded-full border border-white/65 animate-ripple-expand" />
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 sm:h-[26rem] sm:w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.72)_0%,rgba(190,239,255,0.36)_45%,transparent_72%)]" />

            <div className="relative animate-float-slow">
              <RealBottleStage
                alt="AQUAVIRA bottle floating above Dhanbad"
                showReflection={true}
                className="w-44 sm:w-52 md:w-56 lg:w-64"
              />
              {/* Soft valley mist wisp blending the lower base gently into Dhanbad haze */}
              <div className="pointer-events-none absolute -bottom-2 inset-x-[-18%] h-14 sm:h-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.52)_0%,rgba(220,245,255,0.22)_50%,transparent_75%)] blur-md" />
            </div>
          </div>

          {/* Bottom Action & Scroll-to-Open Dock */}
          <div className="w-full max-w-sm sm:max-w-none mx-auto space-y-2.5 sm:space-y-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:pb-5">
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
              <a
                href="#collection"
                className="inline-flex items-center justify-center rounded-full bg-aquavira-navy px-4 py-3 sm:px-7 sm:py-3 text-xs sm:text-sm font-bold tracking-wide text-white shadow-lg shadow-black/35 hover:bg-aquavira-royal transition"
              >
                Explore Collection
              </a>
              <a
                href="#discover"
                className="inline-flex items-center justify-center rounded-full border border-white bg-white/95 px-4 py-3 sm:px-6 sm:py-3 text-xs sm:text-sm font-bold tracking-wide text-aquavira-navy shadow-lg hover:bg-white transition"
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
