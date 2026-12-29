import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, ArrowUpRight, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { BrandWordmark } from './AquaviraLogo';

interface NavbarProps {
  onReplayIntro: () => void;
  onOpenVerification: () => void;
  onNavigateHomeSection: (hash: string) => void;
  activePage: 'home' | 'verification';
  soundEnabled: boolean;
  onToggleSound: () => void;
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Our Story', href: '#story' },
  { label: 'Aquavira', href: '#water-experience' },
  { label: 'Enquiries', href: '#enquiries' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onReplayIntro,
  onOpenVerification,
  onNavigateHomeSection,
  activePage,
  soundEnabled,
  onToggleSound,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (activePage !== 'home') {
      e.preventDefault();
      onNavigateHomeSection(href);
    }
    setMobileOpen(false);
  };

  const isTransparentHeroTop = !scrolled && activePage === 'home';

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isTransparentHeroTop
          ? 'bg-gradient-to-b from-white/55 via-white/20 to-transparent backdrop-blur-[2px] border-b border-transparent'
          : 'bg-white/80 backdrop-blur-xl shadow-[0_8px_32px_rgba(24,180,232,0.10)] border-b border-white/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4 whitespace-nowrap">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="focus:outline-none shrink-0"
        >
          <BrandWordmark />
        </a>

        {/* Tablet & Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 shrink-0" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="whitespace-nowrap text-[13px] xl:text-sm font-semibold text-aquavira-navy/80 hover:text-aquavira-cyan transition-colors"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenVerification}
            className={`whitespace-nowrap inline-flex items-center gap-1.5 text-[13px] xl:text-sm font-bold transition-colors ${
              activePage === 'verification'
                ? 'text-emerald-700'
                : 'text-aquavira-navy/80 hover:text-aquavira-cyan'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Verify</span>
          </button>
        </nav>

        {/* Tablet/Desktop Actions */}
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-aquavira-navy/15 bg-white/70 text-aquavira-navy hover:border-aquavira-cyan hover:bg-aquavira-mist transition"
            aria-label={soundEnabled ? 'Mute water sound effects' : 'Enable water sound effects'}
            title={soundEnabled ? 'Water SFX On' : 'Water SFX Muted'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-aquavira-cyan" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-full border border-aquavira-navy/15 bg-aquavira-mist/70 px-3 xl:px-3.5 py-2 text-xs font-semibold text-aquavira-navy hover:border-aquavira-cyan hover:bg-aquavira-mist transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-aquavira-cyan shrink-0" />
            <span>Replay Intro</span>
          </button>

          <a
            href="#enquiries"
            onClick={(e) => handleLinkClick(e, '#enquiries')}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 rounded-full bg-aquavira-navy px-4 xl:px-5 py-2.5 text-xs font-bold tracking-wide text-white shadow-md shadow-aquavira-navy/20 hover:bg-aquavira-royal transition"
          >
            <span>Partner With Us</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-aquavira-ice shrink-0" />
          </a>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <div className="flex lg:hidden items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleSound}
            className="p-2 rounded-full border border-aquavira-navy/15 bg-white/75 text-aquavira-navy"
            aria-label={soundEnabled ? 'Mute water sound effects' : 'Enable water sound effects'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-aquavira-cyan" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
          </button>
          <button
            type="button"
            onClick={onOpenVerification}
            className="md:hidden inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-[11px] font-bold text-emerald-700"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Verify
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-xl text-aquavira-navy hover:bg-aquavira-mist transition"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-aquavira-cyan/15 shadow-xl"
          >
            <div className="px-5 py-5 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="block py-2 text-base font-semibold text-aquavira-navy hover:text-aquavira-cyan transition"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenVerification();
                }}
                className="w-full text-left py-2 text-base font-bold text-emerald-700 flex items-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Product Verification &amp; Full Story
              </button>
              <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-aquavira-navy/20 px-4 py-2.5 text-sm font-semibold text-aquavira-navy"
                >
                  <Sparkles className="w-4 h-4 text-aquavira-cyan" />
                  Replay Bottle Intro
                </button>
                <a
                  href="#enquiries"
                  onClick={(e) => handleLinkClick(e, '#enquiries')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-aquavira-navy px-4 py-2.5 text-sm font-bold text-white"
                >
                  Business Enquiries
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
