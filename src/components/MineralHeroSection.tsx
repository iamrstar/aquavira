import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Droplets, ShieldCheck, Sparkles } from 'lucide-react';
import { RealBottleStage } from './RealBottleStage';

gsap.registerPlugin(ScrollTrigger);

interface MineralHeroSectionProps {
  onOpenVerification: () => void;
}

const HEADLINE_TEXT = 'Engineered with Minerals. Built for Every Sip.';
const SUB_PHRASES = [
  'Packaged drinking water enriched with balanced minerals for crisp, smooth refreshment.',
  'Ozonised, hygienically packed, and crafted by Shree Balaji Beverage Industries (SBS).',
  'Designed in Dhanbad, Jharkhand in 250 ml, 500 ml, and 1000 ml bottles.',
];

/**
 * Second Hero Section revealed immediately as the visitor scrolls past the Dhanbad stage:
 * Features a scroll-driven bottle emergence animation paired with typewriter editorial copy.
 */
export const MineralHeroSection: React.FC<MineralHeroSectionProps> = ({
  onOpenVerification,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bottleRevealRef = useRef<HTMLDivElement | null>(null);
  const rippleRingRef = useRef<HTMLDivElement | null>(null);

  const [inView, setInView] = useState(false);
  const [typedTitle, setTypedTitle] = useState('');
  const [titleDone, setTitleDone] = useState(false);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typedSub, setTypedSub] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Scroll-scrubbed bottle emergence ("bottle comes out") + visibility trigger for typewriter
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setInView(true);
      setTypedTitle(HEADLINE_TEXT);
      setTitleDone(true);
      setTypedSub(SUB_PHRASES[0]);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bottleRevealRef.current,
        { y: 110, scale: 0.68, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: 'top 25%',
            scrub: 0.7,
            onEnter: () => setInView(true),
          },
        }
      );

      gsap.fromTo(
        rippleRingRef.current,
        { scale: 0.55, opacity: 0 },
        {
          scale: 1.15,
          opacity: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'top 22%',
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    // Fallback observer in case user jumps via anchor link
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  // Typewriter for main headline once in view
  useEffect(() => {
    if (!inView || titleDone) return;
    if (typedTitle.length >= HEADLINE_TEXT.length) {
      setTitleDone(true);
      return;
    }

    const timer = window.setTimeout(() => {
      setTypedTitle(HEADLINE_TEXT.slice(0, typedTitle.length + 1));
    }, 34);

    return () => window.clearTimeout(timer);
  }, [inView, typedTitle, titleDone]);

  // Continuous cycling typewriter for supporting mineral & engineering statements
  useEffect(() => {
    if (!titleDone) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const currentPhrase = SUB_PHRASES[phraseIdx];

    if (!isDeleting && typedSub === currentPhrase) {
      const pause = window.setTimeout(() => setIsDeleting(true), 2200);
      return () => window.clearTimeout(pause);
    }

    if (isDeleting && typedSub === '') {
      setIsDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % SUB_PHRASES.length);
      return;
    }

    const speed = isDeleting ? 16 : 26;
    const timer = window.setTimeout(() => {
      setTypedSub((prev) =>
        isDeleting
          ? currentPhrase.slice(0, prev.length - 1)
          : currentPhrase.slice(0, prev.length + 1)
      );
    }, speed);

    return () => window.clearTimeout(timer);
  }, [titleDone, typedSub, isDeleting, phraseIdx]);

  return (
    <section
      id="discover"
      ref={sectionRef}
      className="relative py-14 sm:py-20 md:py-28 flex items-center overflow-hidden border-b border-white/70"
    >
      {/* Subtle radial aquatic glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-aquavira-cyan/14 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-14 items-center">
          {/* Left / Top: Scroll-Emerging Actual Bottle Portal */}
          <div className="md:col-span-5 lg:col-span-5 relative flex flex-col items-center justify-center order-1">
            <div className="relative flex items-center justify-center py-4 sm:py-6">
              {/* Expanding Water Portal Rings */}
              <div
                ref={rippleRingRef}
                className="pointer-events-none absolute h-56 w-56 sm:h-80 sm:w-80 rounded-full border border-aquavira-cyan/35 bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,rgba(190,239,255,0.45)_52%,rgba(24,180,232,0.08)_78%,transparent_100%)] shadow-[0_0_70px_rgba(24,180,232,0.2)]"
              />
              <div className="pointer-events-none absolute h-44 w-44 sm:h-64 sm:w-64 rounded-full border border-white/90 animate-ripple-expand" />

              {/* Bottle Emerging Upward on Scroll */}
              <div ref={bottleRevealRef} className="relative z-10">
                <div className="animate-float-slow">
                  <RealBottleStage
                    alt="AQUAVIRA bottle engineered with minerals"
                    className="w-24 sm:w-28 md:w-28 lg:w-36"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right / Bottom: Typewriter Story & Mineral Engineering Highlights */}
          <div className="md:col-span-7 lg:col-span-7 space-y-5 sm:space-y-6 order-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-aquavira-cyan/35 bg-white/75 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-aquavira-navy shadow-sm">
              <Droplets className="w-3.5 h-3.5 text-aquavira-cyan" />
              <span>Packaged Drinking Water • With Minerals</span>
            </div>

            {/* Typewriter Primary Headline */}
            <h2 className="font-editorial text-[1.95rem] sm:text-4xl md:text-5xl lg:text-[3.4rem] font-semibold text-aquavira-deep leading-[1.1] min-h-[4.4rem] sm:min-h-[6.2rem]">
              <span>{typedTitle || '\u00A0'}</span>
              {!titleDone && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.88em] align-middle ml-1 bg-aquavira-cyan animate-pulse"
                />
              )}
            </h2>

            {/* Cycling Typewriter Description (stable mobile min-height prevents layout jump) */}
            <div className="min-h-[5.75rem] sm:min-h-[4.25rem] flex items-center justify-center md:justify-start rounded-2xl border border-white/85 bg-white/60 backdrop-blur-lg px-4 sm:px-5 py-3.5 sm:py-4 shadow-sm">
              <p className="text-sm sm:text-lg text-aquavira-navy font-medium leading-relaxed">
                <span>{typedSub}</span>
                {titleDone && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-[1.05em] align-middle ml-1 bg-aquavira-cyan animate-pulse"
                  />
                )}
              </p>
            </div>

            {/* Frosted Glass Feature Trio */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3.5 pt-1 text-left">
              <div className="rounded-2xl border border-white/85 bg-white/65 backdrop-blur-lg p-3.5 sm:p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-aquavira-navy">
                  <Sparkles className="w-4 h-4 text-aquavira-cyan shrink-0" />
                  <span>With Minerals</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Balanced mineral enrichment for a clean, refreshing taste.
                </p>
              </div>

              <div className="rounded-2xl border border-white/85 bg-white/65 backdrop-blur-lg p-3.5 sm:p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-aquavira-navy">
                  <ShieldCheck className="w-4 h-4 text-aquavira-cyan shrink-0" />
                  <span>Ozonised Seal</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Hygienically processed and sealed under FSSAI standards.
                </p>
              </div>

              <div className="rounded-2xl border border-white/85 bg-white/65 backdrop-blur-lg p-3.5 sm:p-4 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-aquavira-navy">
                  <Droplets className="w-4 h-4 text-aquavira-cyan shrink-0" />
                  <span>3 Formats</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Crafted in 250 ml, 500 ml, and 1000 ml bottles.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-1 grid grid-cols-1 sm:flex sm:flex-wrap items-center justify-center md:justify-start gap-2.5 sm:gap-3.5">
              <a
                href="#collection"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-aquavira-navy px-6 py-3.5 sm:py-3 text-xs sm:text-sm font-bold text-white shadow-lg shadow-aquavira-navy/25 hover:bg-aquavira-royal transition"
              >
                <span>Explore Bottle Sizes</span>
                <ArrowDown className="w-4 h-4 text-aquavira-ice" />
              </a>
              <button
                type="button"
                onClick={onOpenVerification}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-aquavira-navy/20 bg-white/80 backdrop-blur-md px-6 py-3.5 sm:py-3 text-xs sm:text-sm font-bold text-aquavira-navy hover:bg-white transition"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Product Verification</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
