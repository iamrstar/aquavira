import React from 'react';

interface MedallionProps {
  className?: string;
}

/**
 * Circular SBS AQUAVIRA brand emblem matching the supplied deep-navy medallion.
 */
export const AquaviraMedallion: React.FC<MedallionProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      viewBox="0 0 220 220"
      className={className}
      role="img"
      aria-label="SBS AQUAVIRA logo"
    >
      <defs>
        <radialGradient id="aquaviraDiscGrad" cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#17248F" />
          <stop offset="55%" stopColor="#0A1156" />
          <stop offset="100%" stopColor="#050830" />
        </radialGradient>
        <linearGradient id="sbsIceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E6FAFF" />
          <stop offset="45%" stopColor="#5CD3FF" />
          <stop offset="100%" stopColor="#1B8ED8" />
        </linearGradient>
      </defs>

      <circle cx="110" cy="110" r="106" fill="none" stroke="#7EE0FF" strokeOpacity="0.35" strokeWidth="2" />
      <circle cx="110" cy="110" r="101" fill="url(#aquaviraDiscGrad)" />

      <text
        x="110"
        y="76"
        textAnchor="middle"
        fill="url(#sbsIceGrad)"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="32"
        letterSpacing="3"
      >
        SBS
      </text>

      <text
        x="110"
        y="124"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="800"
        fontSize="31"
        letterSpacing="0.5"
      >
        AQUAVIRA
      </text>

      <text
        x="110"
        y="156"
        textAnchor="middle"
        fill="#7EE0FF"
        fontFamily="'Plus Jakarta Sans', sans-serif"
        fontWeight="600"
        fontSize="11.5"
        letterSpacing="1.6"
      >
        DHANBAD • INDIA
      </text>
    </svg>
  );
};

export const BrandWordmark: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <div className="flex items-center gap-2 sm:gap-2.5 select-none">
    <AquaviraMedallion className="w-8 h-8 sm:w-10 sm:h-10 shrink-0 drop-shadow-sm" />
    <div className="leading-tight">
      <div className={`text-sm sm:text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-aquavira-navy'}`}>
        AQUAVIRA
      </div>
      <div className={`text-[7.2px] sm:text-[8.5px] font-bold tracking-[0.05em] sm:tracking-[0.08em] uppercase whitespace-nowrap ${dark ? 'text-aquavira-ice' : 'text-aquavira-cyan'}`}>
        SHREE BALAJI BEVERAGE INDUSTRIES
      </div>
    </div>
  </div>
);
