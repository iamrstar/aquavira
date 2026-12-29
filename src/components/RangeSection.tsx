import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BOTTLE_SKUS, BottleSKU } from '../data/brand';
import { RealBottleStage } from './RealBottleStage';
import { playBottlePopSound } from '../utils/waterSound';

interface RangeSectionProps {
  soundEnabled?: boolean;
}

export const RangeSection: React.FC<RangeSectionProps> = ({ soundEnabled = false }) => {
  const [selectedSku, setSelectedSku] = useState<BottleSKU>(BOTTLE_SKUS[2]);
  const [capPoppedId, setCapPoppedId] = useState<string | null>(null);

  const handleCardSelect = (sku: BottleSKU) => {
    setSelectedSku(sku);
    setCapPoppedId((prev) => {
      const opening = prev !== sku.id;
      if (opening) playBottlePopSound(soundEnabled);
      return opening ? sku.id : null;
    });
  };

  const handleMobileSwitch = (sku: BottleSKU) => {
    setSelectedSku(sku);
    setCapPoppedId(null);
  };

  const isMobileOpen = capPoppedId === selectedSku.id;

  return (
    <section
      id="collection"
      className="py-14 sm:py-20 md:py-28 bg-white/35 backdrop-blur-[1px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-2.5 sm:space-y-3 mb-8 sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-aquavira-cyan">
            The Collection
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-aquavira-deep">
            Three Proportions. One Signature Identity.
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Available in <strong className="text-aquavira-navy">250 ml</strong>,{' '}
            <strong className="text-aquavira-navy">500 ml</strong>, and{' '}
            <strong className="text-aquavira-navy">1000 ml</strong> bottles. Tap any bottle to uncap.
          </p>
        </div>

        {/* Dedicated Mobile Experience (< md): Segmented Pill Bar + Focused Interactive Bottle Card */}
        <div className="md:hidden space-y-5">
          <div
            role="tablist"
            aria-label="Bottle volume selector"
            className="grid grid-cols-3 gap-1.5 rounded-2xl bg-white/75 backdrop-blur-lg p-1.5 border border-white/90 shadow-sm"
          >
            {BOTTLE_SKUS.map((sku) => {
              const active = selectedSku.id === sku.id;
              return (
                <button
                  key={sku.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleMobileSwitch(sku)}
                  className={`rounded-xl py-2.5 text-xs font-extrabold tracking-wide transition ${
                    active
                      ? 'bg-aquavira-navy text-white shadow-md'
                      : 'text-aquavira-navy/75 hover:bg-aquavira-mist/60'
                  }`}
                >
                  {sku.volume}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={selectedSku.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="rounded-[2rem] p-5 border border-aquavira-cyan/40 bg-white/75 backdrop-blur-xl shadow-[0_20px_50px_rgba(24,180,232,0.14)]"
            >
              <div
                onClick={() => handleCardSelect(selectedSku)}
                className="relative h-72 flex items-end justify-center pb-3 rounded-2xl bg-gradient-to-b from-white/70 via-aquavira-mist/40 to-aquavira-cyan/10 border border-white/80 overflow-hidden cursor-pointer"
              >
                <span className="absolute top-3 left-3 rounded-full bg-aquavira-navy px-3 py-1 text-[11px] font-extrabold text-white">
                  {selectedSku.volume}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardSelect(selectedSku);
                  }}
                  className="absolute top-3 right-3 rounded-full bg-white/90 border border-aquavira-cyan/30 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-aquavira-navy shadow-sm"
                >
                  {isMobileOpen ? 'Close Cap' : 'Tap to Uncap'}
                </button>

                <div
                  style={{
                    transform: `scale(${selectedSku.heightScale})`,
                    transformOrigin: 'bottom center',
                  }}
                >
                  <RealBottleStage
                    variant={selectedSku.id}
                    isCapOpen={isMobileOpen}
                    alt={`AQUAVIRA ${selectedSku.volume} bottle`}
                    className="w-20"
                  />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-aquavira-cyan">
                    {selectedSku.label}
                  </span>
                  <span className="text-base font-extrabold text-aquavira-navy">
                    {selectedSku.volume}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl font-semibold text-aquavira-deep leading-snug">
                  {selectedSku.headline}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">{selectedSku.summary}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedSku.occasions.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-aquavira-mist px-2.5 py-1 text-[11px] font-semibold text-aquavira-navy"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href="#enquiries"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-aquavira-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md"
                  >
                    <span>Enquire for {selectedSku.volume}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Tablet & Desktop 3-Column Proportional Showcase (md+) */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 items-end">
          {BOTTLE_SKUS.map((sku, idx) => {
            const isSelected = selectedSku.id === sku.id;
            const isOpen = capPoppedId === sku.id;
            return (
              <motion.article
                key={sku.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                onClick={() => handleCardSelect(sku)}
                className={`group cursor-pointer rounded-[2rem] p-6 lg:p-8 border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white/75 border-aquavira-cyan/70 shadow-[0_24px_60px_rgba(24,180,232,0.16)]'
                    : 'bg-white/50 border-white/80 hover:border-aquavira-cyan/60 hover:bg-white/70 hover:-translate-y-1.5 shadow-sm'
                }`}
              >
                <div className="relative h-72 lg:h-[22rem] flex items-end justify-center pb-3 rounded-2xl bg-gradient-to-b from-white/55 via-aquavira-mist/35 to-aquavira-cyan/10 border border-white/70 overflow-hidden">
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-aquavira-navy px-3 py-1 text-[11px] font-extrabold tracking-wide text-white">
                    {sku.volume}
                  </span>
                  <span className="absolute top-3.5 right-3.5 text-[10px] font-bold uppercase tracking-widest text-aquavira-cyan">
                    {isOpen ? 'Opened' : 'Tap Cap'}
                  </span>

                  <div
                    className="transition-transform duration-500 ease-out group-hover:-translate-y-2"
                    style={{ transform: `scale(${sku.heightScale})`, transformOrigin: 'bottom center' }}
                  >
                    <RealBottleStage
                      variant={sku.id}
                      isCapOpen={isOpen}
                      alt={`AQUAVIRA ${sku.volume} bottle`}
                      className="w-20 lg:w-24"
                    />
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-aquavira-cyan">
                      {sku.label}
                    </span>
                    <span className="text-lg font-extrabold text-aquavira-navy">{sku.volume}</span>
                  </div>

                  <h3 className="font-editorial text-2xl lg:text-[1.7rem] font-semibold text-aquavira-deep leading-snug">
                    {sku.headline}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">{sku.summary}</p>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {sku.occasions.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-aquavira-mist px-2.5 py-1 text-[11px] font-semibold text-aquavira-navy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3">
                    <a
                      href="#enquiries"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-aquavira-navy hover:text-aquavira-cyan transition"
                    >
                      <span>Enquire for {sku.volume}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
