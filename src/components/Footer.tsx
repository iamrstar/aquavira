import React, { useState } from 'react';
import { X, Sparkles, Instagram, Globe, Mail } from 'lucide-react';
import { BrandWordmark } from './AquaviraLogo';
import { BRAND } from '../data/brand';

interface FooterProps {
  onReplayIntro: () => void;
  onOpenVerification: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro, onOpenVerification }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-aquavira-deep text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandWordmark dark />
            <p className="text-sm text-slate-300 leading-relaxed">
              {BRAND.tagline} A bottled water brand by {BRAND.manufacturer} (SBS), launching from {BRAND.location}.
            </p>
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-aquavira-ice hover:bg-white/10 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Replay Opening Splash
            </button>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-aquavira-ice mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><a href="#top" className="hover:text-white transition">Home</a></li>
              <li><a href="#collection" className="hover:text-white transition">The Collection</a></li>
              <li><a href="#story" className="hover:text-white transition">Brand Story</a></li>
              <li><a href="#water-experience" className="hover:text-white transition">Aquavira Experience</a></li>
              <li><a href="#enquiries" className="hover:text-white transition">Business Enquiries</a></li>
            </ul>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-aquavira-ice mb-4">
              Products
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><a href="#collection" className="hover:text-white transition">AQUAVIRA 250 ml</a></li>
              <li><a href="#collection" className="hover:text-white transition">AQUAVIRA 500 ml</a></li>
              <li><a href="#collection" className="hover:text-white transition">AQUAVIRA 1000 ml</a></li>
              <li>
                <button
                  type="button"
                  onClick={onOpenVerification}
                  className="hover:text-white transition text-aquavira-ice font-semibold"
                >
                  Product Verification
                </button>
              </li>
              <li><a href="#enquiries" className="hover:text-white transition">Become a Distributor</a></li>
              <li><a href="#enquiries" className="hover:text-white transition">Bulk Order Enquiry</a></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-aquavira-ice mb-4">
              Contact & Social
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>{BRAND.address}</li>
              <li>Customer Care: {BRAND.phoneDisplay}</li>
              <li className="break-all">Email: {BRAND.email}</li>
              <li>FSSAI Reg. No.: {BRAND.fssaiRegNo}</li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={BRAND.socialLinks.instagram}
                aria-label="AQUAVIRA Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-aquavira-ice hover:bg-white/15 transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                aria-label="AQUAVIRA Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-aquavira-ice hover:bg-white/15 transition"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="#top"
                aria-label="AQUAVIRA Website"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-aquavira-ice hover:bg-white/15 transition"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved. • {BRAND.location}</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-w-lg w-full rounded-3xl bg-white text-aquavira-deep p-6 sm:p-8 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-2xl font-semibold text-aquavira-navy">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
                aria-label="Close legal dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {legalModal === 'privacy'
                ? 'Enquiry details submitted on this website are used solely to respond to your distribution, retail, or bulk order request for AQUAVIRA in Dhanbad, Jharkhand.'
                : 'Product formats (250 ml, 500 ml, 1000 ml), availability, and commercial distribution terms in Dhanbad and Jharkhand are subject to confirmation by AQUAVIRA.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
};
