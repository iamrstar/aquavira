import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface StorySectionProps {
  onReadMore: () => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ onReadMore }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
      gsap.fromTo(
        textRef.current,
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          delay: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className="py-16 sm:py-20 md:py-28 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 lg:gap-16 items-center">
          {/* Editorial Water Visual */}
          <div ref={imageRef} className="md:col-span-6">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_28px_70px_rgba(10,17,86,0.12)] border border-slate-100">
              <img
                src="/images/story-origin.jpg"
                alt="Flowing crystal-clear water over natural river stones"
                loading="lazy"
                className="w-full h-[300px] sm:h-[380px] md:h-[400px] lg:h-[460px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-aquavira-deep/75 via-aquavira-deep/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-aquavira-ice">
                  Dhanbad, Jharkhand
                </p>
                <p className="font-editorial text-2xl sm:text-3xl font-medium mt-1">
                  A Modern Standard in Everyday Hydration
                </p>
              </div>
            </div>
          </div>

          {/* Editorial Brand Vision Copy */}
          <div ref={textRef} className="md:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-aquavira-cyan">
              Brand Story
            </p>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-aquavira-deep leading-[1.1]">
              Crafted with Purpose. <br />
              Rooted in Dhanbad.
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Brought to you by <strong className="text-aquavira-navy">SBS (Shree Balaji Beverage Industries)</strong>,{' '}
              <strong className="text-aquavira-navy">AQUAVIRA</strong> begins its journey in{' '}
              <strong className="text-aquavira-navy">Dhanbad, Jharkhand</strong> with a singular vision:
              to bring thoughtful design, dependable packaging quality, and refined presentation to
              everyday bottled water.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              From its distinctive deep-navy medallion to clean, contoured bottles in{' '}
              <strong className="text-aquavira-navy">250 ml</strong>,{' '}
              <strong className="text-aquavira-navy">500 ml</strong>, and{' '}
              <strong className="text-aquavira-navy">1000 ml</strong>, every detail of AQUAVIRA is shaped
              to inspire confidence—whether placed on a dining table, carried on the move, or served at
              milestone gatherings.
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/60 backdrop-blur-lg border border-white/85 p-5 shadow-sm">
                <div className="text-sm font-extrabold uppercase tracking-wider text-aquavira-navy">
                  Intentional Design
                </div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Clean contours, signature deep-navy identity, and cohesive proportions across every size.
                </p>
              </div>
              <div className="rounded-2xl bg-white/60 backdrop-blur-lg border border-white/85 p-5 shadow-sm">
                <div className="text-sm font-extrabold uppercase tracking-wider text-aquavira-navy">
                  Consistent Quality
                </div>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Built on a commitment to attentive care, sealed integrity, and reliable local supply.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onReadMore}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-aquavira-navy px-6 py-3.5 text-xs sm:text-sm font-bold tracking-wide text-white shadow-lg shadow-aquavira-navy/20 hover:bg-aquavira-royal transition"
              >
                <ShieldCheck className="w-4 h-4 text-aquavira-ice" />
                <span>Read More &amp; Product Verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
