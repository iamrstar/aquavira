import React, { forwardRef } from 'react';
import { BottleSKU } from '../data/brand';

interface RealBottleStageProps {
  className?: string;
  capRef?: React.Ref<HTMLDivElement>;
  bodyRef?: React.Ref<HTMLDivElement>;
  isCapOpen?: boolean;
  showReflection?: boolean;
  alt?: string;
  variant?: BottleSKU['id'];
}

const BOTTLE_MEDIA: Record<
  BottleSKU['id'],
  { src: string; aspectClass: string; capSeamPct: number }
> = {
  '250ml': {
    src: '/images/aquavira-bottle-250ml.png',
    aspectClass: 'aspect-[814/1932]',
    capSeamPct: 7.65,
  },
  '500ml': {
    src: '/images/aquavira-bottle-real.png?v=2',
    aspectClass: 'aspect-[668/2000]',
    capSeamPct: 5.75,
  },
  '1000ml': {
    src: '/images/aquavira-bottle-real.png?v=2',
    aspectClass: 'aspect-[668/2000]',
    capSeamPct: 5.75,
  },
};

/**
 * Renders the actual supplied AQUAVIRA bottle PNG split into two pixel-aligned
 * layers (blue screw cap and sculpted clear bottle body) so the real cap can
 * twist, lift, and separate seamlessly without distorting the bottle artwork.
 */
export const RealBottleStage = forwardRef<HTMLDivElement, RealBottleStageProps>(
  (
    {
      className = 'w-28 sm:w-36',
      capRef,
      bodyRef,
      isCapOpen = false,
      showReflection = true,
      alt = 'AQUAVIRA bottled water packaging',
      variant = '1000ml',
    },
    ref
  ) => {
    const media = BOTTLE_MEDIA[variant] ?? BOTTLE_MEDIA['1000ml'];
    const capBottomClip = 100 - media.capSeamPct;

    return (
      <div ref={ref} className={`relative select-none ${className}`}>
        <div className={`relative w-full ${media.aspectClass}`}>
          {/* Bottle Body Layer (below cap seam) */}
          <div ref={bodyRef} className="absolute inset-0">
            <img
              src={media.src}
              alt={alt}
              draggable={false}
              className="w-full h-full object-contain"
              style={{ clipPath: `inset(${media.capSeamPct}% 0 0 0)` }}
            />
          </div>

          {/* Bottle Cap Layer (top cap above seam) */}
          <div
            ref={capRef}
            className={`absolute inset-0 transition-transform duration-500 ease-out ${
              isCapOpen ? '-translate-y-10 translate-x-4 rotate-[22deg]' : ''
            }`}
            style={{ transformOrigin: '50% 3%' }}
          >
            <img
              src={media.src}
              alt=""
              aria-hidden="true"
              draggable={false}
              className="w-full h-full object-contain"
              style={{ clipPath: `inset(0 0 ${capBottomClip}% 0)` }}
            />
          </div>
        </div>

        {/* Subtle Floor Contact Shadow & Glass Reflection */}
        {showReflection && (
          <div className="pointer-events-none relative -mt-3 mx-auto w-[68%]">
            <div className="h-4 rounded-full bg-aquavira-deep/30 blur-md" />
            <div className="mx-auto -mt-1 h-2 w-[62%] rounded-full bg-aquavira-cyan/25 blur-sm" />
          </div>
        )}
      </div>
    );
  }
);

RealBottleStage.displayName = 'RealBottleStage';
