import React, { forwardRef } from 'react';

interface RealBottleStageProps {
  className?: string;
  capRef?: React.Ref<HTMLDivElement>;
  bodyRef?: React.Ref<HTMLDivElement>;
  isCapOpen?: boolean;
  showReflection?: boolean;
  alt?: string;
}

/**
 * Renders the actual supplied AQUAVIRA bottle PNG (`682x1024`) split into
 * two pixel-aligned layers (blue screw cap at 0..7.52% and sculpted clear
 * bottle body at 7.52%..100%) so the real cap can twist, lift, and separate
 * seamlessly without distorting the bottle artwork.
 */
export const RealBottleStage = forwardRef<HTMLDivElement, RealBottleStageProps>(
  (
    {
      className = 'w-52 sm:w-64',
      capRef,
      bodyRef,
      isCapOpen = false,
      showReflection = true,
      alt = 'AQUAVIRA bottled water packaging',
    },
    ref
  ) => {
    return (
      <div ref={ref} className={`relative select-none ${className}`}>
        <div className="relative w-full aspect-[682/1024]">
          {/* Bottle Body Layer (below cap seam at 7.52%) */}
          <div ref={bodyRef} className="absolute inset-0">
            <img
              src="/images/aquavira-bottle-real.png"
              alt={alt}
              draggable={false}
              className="w-full h-full object-contain"
              style={{ clipPath: 'inset(7.52% 0 0 0)' }}
            />
          </div>

          {/* Bottle Cap Layer (top 0..7.52%) */}
          <div
            ref={capRef}
            className={`absolute inset-0 transition-transform duration-500 ease-out ${
              isCapOpen ? '-translate-y-10 translate-x-4 rotate-[22deg]' : ''
            }`}
            style={{ transformOrigin: '50% 4%' }}
          >
            <img
              src="/images/aquavira-bottle-real.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="w-full h-full object-contain"
              style={{ clipPath: 'inset(0 0 92.48% 0)' }}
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
