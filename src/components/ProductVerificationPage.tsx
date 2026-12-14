import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Download,
  Droplets,
  FlaskConical,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  PackageCheck,
  Phone,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, BOTTLE_SKUS, buildWhatsAppEnquiryUrl } from '../data/brand';
import { RealBottleStage } from './RealBottleStage';

interface ProductVerificationPageProps {
  onBackHome: () => void;
}

export const ProductVerificationPage: React.FC<ProductVerificationPageProps> = ({ onBackHome }) => {
  const [selectedVolume, setSelectedVolume] = useState<'200ml' | '500ml' | '1l'>('1l');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  const verificationUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/verification`
      : 'https://aquavira.in/verification';

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(verificationUrl, {
      width: 320,
      margin: 2,
      color: {
        dark: '#0A1156',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [verificationUrl]);

  const activeSku = BOTTLE_SKUS.find((s) => s.id === selectedVolume) ?? BOTTLE_SKUS[2];

  return (
    <div className="pt-24 md:pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Breadcrumb */}
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-aquavira-navy/20 bg-white/75 backdrop-blur-md px-4 py-2 text-xs sm:text-sm font-bold text-aquavira-navy shadow-sm hover:bg-aquavira-navy hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to AQUAVIRA Home
          </button>
        </div>

        {/* Hero Verification Banner */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-[2.2rem] border border-white/85 bg-white/65 backdrop-blur-xl shadow-[0_28px_75px_rgba(24,180,232,0.14)] p-6 sm:p-10 lg:p-12 overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-emerald-700">
                <BadgeCheck className="w-4 h-4 text-emerald-600" />
                <span>AQUAVIRA – Product Verification Page</span>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm">
                  <CheckCircle2 className="w-5 h-5" />
                </span>
                <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-aquavira-deep leading-tight">
                  VERIFIED “AQUAVIRA” PRODUCT
                </h1>
              </div>

              <p className="text-lg sm:text-xl font-semibold text-aquavira-navy">
                Thank you for choosing AQUAVIRA – Packaged Drinking Water.
              </p>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                This bottle has been verified as a genuine <strong>AQUAVIRA</strong> product, developed
                and marketed with a commitment to purity, safety, and national quality standards.
              </p>

              {/* Verified Pack Size Selector */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mr-1">
                  Pack Format:
                </span>
                {BOTTLE_SKUS.map((sku) => (
                  <button
                    key={sku.id}
                    type="button"
                    onClick={() => setSelectedVolume(sku.id)}
                    className={`rounded-full px-3.5 py-1 text-xs font-bold transition border ${
                      selectedVolume === sku.id
                        ? 'bg-aquavira-navy text-white border-aquavira-navy'
                        : 'bg-white/80 text-aquavira-navy border-slate-200 hover:border-aquavira-cyan'
                    }`}
                  >
                    {sku.volume}
                  </button>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`tel:${BRAND.phoneDisplay.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full bg-aquavira-navy px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-aquavira-royal transition"
                >
                  <Phone className="w-4 h-4 text-aquavira-ice" />
                  Customer Care: {BRAND.phoneDisplay}
                </a>
                <a
                  href={buildWhatsAppEnquiryUrl(
                    `Hello AQUAVIRA! I verified my ${activeSku.volume} bottle and have a query.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-aquavira-navy/20 bg-white/80 px-5 py-2.5 text-xs sm:text-sm font-bold text-aquavira-navy hover:bg-aquavira-mist transition"
                >
                  <MessageCircle className="w-4 h-4 text-aquavira-cyan" />
                  WhatsApp Support
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="rounded-3xl bg-gradient-to-b from-white/75 to-aquavira-mist/55 border border-white/80 px-8 py-6 flex flex-col items-center shadow-inner">
                <div
                  className="transition-transform duration-300"
                  style={{ transform: `scale(${activeSku.heightScale})`, transformOrigin: 'bottom center' }}
                >
                  <RealBottleStage
                    alt={`Verified AQUAVIRA ${activeSku.volume} Packaged Drinking Water Bottle`}
                    className="w-36 sm:w-40"
                  />
                </div>
                <span className="mt-2 text-xs font-extrabold uppercase tracking-widest text-aquavira-navy">
                  {activeSku.volume} • Verified
                </span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Structured Verification Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Information */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl border border-white/85 bg-white/65 backdrop-blur-xl p-7 sm:p-8 shadow-sm space-y-5"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-aquavira-navy text-aquavira-ice">
                <Building2 className="w-5 h-5" />
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-aquavira-deep">
                Product Information
              </h2>
            </div>

            <dl className="space-y-3.5 text-sm sm:text-base">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-slate-200/70 pb-2.5">
                <dt className="font-bold text-slate-500 uppercase text-xs tracking-wider">Brand</dt>
                <dd className="font-extrabold text-aquavira-navy">{BRAND.name}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1 border-b border-slate-200/70 pb-2.5">
                <dt className="font-bold text-slate-500 uppercase text-xs tracking-wider">Product Type</dt>
                <dd className="font-semibold text-aquavira-deep">{BRAND.productType}</dd>
              </div>
              <div className="border-b border-slate-200/70 pb-2.5 space-y-1">
                <dt className="font-bold text-slate-500 uppercase text-xs tracking-wider">
                  Manufactured &amp; Marketed By
                </dt>
                <dd className="font-extrabold text-aquavira-navy">{BRAND.manufacturer}</dd>
              </div>
              <div className="border-b border-slate-200/70 pb-2.5 space-y-1">
                <dt className="font-bold text-slate-500 uppercase text-xs tracking-wider flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-aquavira-cyan" /> Address
                </dt>
                <dd className="text-slate-700 font-medium">
                  {BRAND.address}{' '}
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block ml-1 text-xs font-bold text-aquavira-cyan hover:underline"
                  >
                    (View on Map)
                  </a>
                </dd>
              </div>
              <div className="border-b border-slate-200/70 pb-2.5 space-y-1">
                <dt className="font-bold text-slate-500 uppercase text-xs tracking-wider flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-aquavira-cyan" /> Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-semibold text-aquavira-navy hover:text-aquavira-cyan break-all transition"
                  >
                    {BRAND.email}
                  </a>
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="font-bold text-slate-500 uppercase text-xs tracking-wider flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-aquavira-cyan" /> Customer Care No.
                </dt>
                <dd>
                  <a
                    href={`tel:${BRAND.phoneDisplay.replace(/[^+\d]/g, '')}`}
                    className="font-bold text-aquavira-navy hover:text-aquavira-cyan transition"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
          </motion.section>

          {/* Quality, Compliance & Traceability */}
          <div className="space-y-6 flex flex-col justify-between">
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="rounded-3xl border border-white/85 bg-white/65 backdrop-blur-xl p-7 sm:p-8 shadow-sm space-y-5"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-aquavira-navy text-aquavira-ice">
                  <FlaskConical className="w-5 h-5" />
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-aquavira-deep">
                  Quality &amp; Compliance
                </h2>
              </div>

              <ul className="space-y-3.5">
                <li className="flex items-start gap-3 rounded-2xl bg-emerald-50/80 border border-emerald-200/80 p-4">
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-sm sm:text-base font-semibold text-aquavira-deep">
                    FSSAI Licensed Manufacturing Unit —{' '}
                    <span className="font-extrabold text-aquavira-navy">
                      REG. NO. : {BRAND.fssaiRegNo}
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 rounded-2xl bg-aquavira-mist/70 border border-aquavira-cyan/25 p-4">
                  <CheckCircle2 className="w-5 h-5 text-aquavira-cyan shrink-0 mt-0.5" />
                  <div className="text-sm sm:text-base font-semibold text-aquavira-deep">
                    Hygienically processed and packed
                  </div>
                </li>
              </ul>
            </motion.section>

            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="rounded-3xl border border-white/85 bg-white/65 backdrop-blur-xl p-7 sm:p-8 shadow-sm space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-aquavira-navy text-aquavira-ice">
                  <PackageCheck className="w-5 h-5" />
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-aquavira-deep">
                  Traceability
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Batch Number, Manufacturing Date, and Best Before details are printed on the bottle.
              </p>
            </motion.section>
          </div>
        </div>

        {/* QR Label Print & Official Label Artwork Showcase */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-3xl border border-white/85 bg-white/65 backdrop-blur-xl p-7 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-center gap-5 text-center">
            <div className="rounded-2xl bg-white p-4 shadow-md border border-aquavira-cyan/20">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="AQUAVIRA Product Verification QR Code"
                  className="w-40 h-40 object-contain"
                />
              ) : (
                <div className="w-40 h-40 flex items-center justify-center text-aquavira-navy">
                  <QrCode className="w-12 h-12 animate-pulse" />
                </div>
              )}
            </div>
            <div className="space-y-2.5">
              <h3 className="font-editorial text-2xl font-semibold text-aquavira-deep">
                Label Verification QR Code
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xs mx-auto">
                Scan or download this high-contrast QR code to link bottles directly to this verification page.
              </p>
              {qrDataUrl && (
                <a
                  href={qrDataUrl}
                  download="aquavira-verification-qr.png"
                  className="inline-flex items-center gap-2 rounded-full bg-aquavira-navy px-5 py-2.5 text-xs font-bold text-white shadow-md hover:bg-aquavira-royal transition"
                >
                  <Download className="w-3.5 h-3.5 text-aquavira-ice" />
                  Download QR PNG
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-aquavira-cyan">
              Official Packaging Wrap Reference
            </div>
            <div className="rounded-2xl overflow-hidden bg-white p-2 border border-slate-200/80 shadow-inner">
              <img
                src="/images/label-wrap.jpg"
                alt="SBS AQUAVIRA official bottle label wrap"
                loading="lazy"
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </motion.section>

        {/* Full Brand Story & National Commitment */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="rounded-[2.2rem] bg-gradient-to-br from-aquavira-deep via-aquavira-navy to-[#122D8A] text-white p-8 sm:p-10 lg:p-12 shadow-2xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-aquavira-ice">
            <Globe2 className="w-4 h-4" />
            <span>Brand Story &amp; Commitment</span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight">
            From Dhanbad, Jharkhand to Every Table Across India.
          </h2>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl">
            <strong className="text-white">AQUAVIRA</strong> is a national brand initiative of{' '}
            <strong className="text-aquavira-ice">SHREE BALAJI BEVERAGE INDUSTRIES (SBS)</strong>,
            focused on delivering safe and reliable drinking water across India through transparency
            and trust.
          </p>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
            Starting from Govondpur Block in Dhanbad, Jharkhand, our mission combines disciplined
            packaging design across 200 ml, 500 ml, and 1 L formats with clear product accountability—so
            every bottle you open carries verifiable manufacturer details and direct customer care access.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15">
            <div className="inline-flex items-center gap-2 font-editorial text-2xl font-medium text-aquavira-ice">
              <Droplets className="w-5 h-5" />
              <span>Stay hydrated. Choose AQUAVIRA.</span>
            </div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-bold text-aquavira-navy hover:bg-aquavira-ice transition"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Main Showcase
            </button>
          </div>
        </motion.section>
      </div>
    </div>
  );
};
