import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Send,
  CheckCircle2,
  Building2,
  Calculator,
  ExternalLink,
} from 'lucide-react';
import { BRAND, ENQUIRY_TYPES, TARGET_PARTNERS, buildWhatsAppEnquiryUrl } from '../data/brand';

export const EnquiryAndContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [emailSentViaApi, setEmailSentViaApi] = useState(false);

  // Event & Bulk Hydration Estimator state
  const [guestCount, setGuestCount] = useState(250);
  const [estVolume, setEstVolume] = useState<'250 ml' | '500 ml' | '1000 ml'>('250 ml');

  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    enquiryType: ENQUIRY_TYPES[0] as string,
    message: '',
  });

  const multiplier = estVolume === '250 ml' ? 2 : estVolume === '500 ml' ? 1.5 : 1;
  const estimatedBottles = Math.ceil(guestCount * multiplier);

  const handleApplyEstimate = () => {
    setFormData((prev) => ({
      ...prev,
      enquiryType: 'Bulk Order Enquiry',
      message: `Estimated requirement for ~${guestCount} guests: approx. ${estimatedBottles} bottles of AQUAVIRA (${estVolume}). Please share bulk pricing & delivery timeline.`,
    }));
    setSubmitted(false);
    const msgEl = document.getElementById('eq-message');
    msgEl?.focus();
  };

  const handleQuickSelectType = (type: string) => {
    setFormData((prev) => ({ ...prev, enquiryType: type }));
    setSubmitted(false);
  };

  const composeWhatsAppText = () =>
    `Hello AQUAVIRA Team,\n` +
    `Enquiry Type: ${formData.enquiryType}\n` +
    `Name: ${formData.name || 'Not provided'}\n` +
    `Business: ${formData.businessName || 'Not provided'}\n` +
    `Phone: ${formData.phone || 'Not provided'}\n` +
    `Email: ${formData.email || 'Not provided'}\n` +
    `Message: ${formData.message || 'Interested in AQUAVIRA supply in Dhanbad, Jharkhand.'}`;

  const composeMailtoUrl = () => {
    const subject = `AQUAVIRA ${formData.enquiryType} — ${formData.businessName || formData.name || 'New Enquiry'}`;
    return `mailto:${BRAND.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeWhatsAppText())}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailSentViaApi(false);

    if (BRAND.formEndpoint) {
      setSubmitting(true);
      try {
        const visitorEmail = formData.email.trim();
        const subject = `AQUAVIRA ${formData.enquiryType} — ${formData.businessName || formData.name || 'New Enquiry'}`;
        const payload = {
          _subject: subject,
          _template: 'table',
          ...(visitorEmail ? { email: visitorEmail, _replyto: visitorEmail } : {}),
          name: formData.name,
          businessName: formData.businessName || 'Not provided',
          phone: formData.phone,
          customerEmail: visitorEmail || 'Not provided',
          enquiryType: formData.enquiryType,
          message: formData.message,
        };
        const res = await fetch(BRAND.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => null);
        const delivered = res.ok && data?.success !== 'false' && data?.success !== false;
        setEmailSentViaApi(delivered);
      } catch {
        setEmailSentViaApi(false);
      } finally {
        setSubmitting(false);
      }
    }
    setSubmitted(true);
  };

  return (
    <section
      id="enquiries"
      className="py-16 sm:py-20 md:py-28 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Distribution & Business Enquiries Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-aquavira-cyan">
            Distribution & Business Enquiries
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-semibold text-aquavira-deep">
            Launching Across Dhanbad, Jharkhand.
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Partner with AQUAVIRA for retail distribution, hospitality supply, corporate hydration, or
            bulk event orders.
          </p>

          {/* Target Partner Chips */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            {TARGET_PARTNERS.map((partner) => (
              <span
                key={partner}
                className="rounded-full bg-white border border-aquavira-cyan/25 px-3.5 py-1 text-xs font-semibold text-aquavira-navy shadow-sm"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Enquiry Category Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
          {[
            'Become a Distributor',
            'Retailer Enquiry',
            'Bulk Order Enquiry',
            'General Contact',
          ].map((label) => {
            const active = formData.enquiryType === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => handleQuickSelectType(label)}
                className={`rounded-2xl px-4 py-3.5 text-xs sm:text-sm font-bold transition border text-center ${active
                    ? 'bg-aquavira-navy text-white border-aquavira-navy shadow-lg shadow-aquavira-navy/20'
                    : 'bg-white text-aquavira-navy border-slate-200 hover:border-aquavira-cyan'
                  }`}
              >
                {label === 'General Contact' ? 'Contact Us' : label}
              </button>
            );
          })}
        </div>

        {/* Event & Bulk Hydration Estimator */}
        <div className="max-w-4xl mx-auto rounded-3xl border border-white/85 bg-white/65 backdrop-blur-xl p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 md:max-w-sm">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-aquavira-cyan">
                <Calculator className="w-4 h-4" />
                <span>Event &amp; Bulk Estimator</span>
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-aquavira-deep">
                Planning an Event in Dhanbad?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Slide your expected guest count and pick a bottle size for a quick serving estimate.
              </p>
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs sm:text-sm font-bold text-aquavira-navy">
                <span>Guests / Attendees: {guestCount}</span>
                <div className="grid grid-cols-3 sm:flex gap-1.5">
                  {(['250 ml', '500 ml', '1000 ml'] as const).map((vol) => (
                    <button
                      key={vol}
                      type="button"
                      onClick={() => setEstVolume(vol)}
                      className={`rounded-full px-3 py-1 text-xs font-bold border transition ${estVolume === vol
                          ? 'bg-aquavira-navy text-white border-aquavira-navy'
                          : 'bg-white text-aquavira-navy border-slate-200'
                        }`}
                    >
                      {vol}
                    </button>
                  ))}
                </div>
              </div>

              <input
                type="range"
                min={50}
                max={2000}
                step={25}
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                aria-label="Guest count"
                className="w-full accent-aquavira-navy cursor-pointer"
              />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="text-sm text-slate-700">
                  Estimated Need:{' '}
                  <strong className="text-aquavira-navy text-base">
                    ~{estimatedBottles} bottles
                  </strong>{' '}
                  <span className="text-xs text-slate-500">({estVolume})</span>
                </div>
                <button
                  type="button"
                  onClick={handleApplyEstimate}
                  className="rounded-full bg-aquavira-mist border border-aquavira-cyan/40 px-4 py-2 text-xs font-bold text-aquavira-navy hover:bg-aquavira-navy hover:text-white transition"
                >
                  Apply Estimate to Form
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Split Container: Enquiry Form + Contact Section */}
        <div
          id="contact"
          className="rounded-[2.2rem] bg-white/70 backdrop-blur-xl border border-white/85 shadow-[0_28px_75px_rgba(24,180,232,0.14)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Contact Details Panel */}
          <div className="lg:col-span-5 bg-gradient-to-br from-aquavira-deep via-aquavira-navy to-[#122D8A] text-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-aquavira-ice">
                Contact AQUAVIRA
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
                Let&apos;s Grow Together in Jharkhand.
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Reach out directly for dealership inquiries, store stocking, hospitality partnerships,
                or bulk orders in Dhanbad and nearby regions.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-aquavira-ice shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">{BRAND.manufacturer}</div>
                  <div className="text-slate-300">{BRAND.address}</div>
                  <a
                    href={BRAND.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-1 text-xs font-semibold text-aquavira-ice hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-aquavira-ice shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Customer Care</div>
                  <a
                    href={`tel:${BRAND.phoneDisplay.replace(/[^+\d]/g, '')}`}
                    className="text-slate-200 hover:text-aquavira-ice transition"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle className="w-5 h-5 text-aquavira-ice shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">WhatsApp</div>
                  <a
                    href={buildWhatsAppEnquiryUrl(composeWhatsAppText())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-aquavira-ice hover:underline"
                  >
                    Chat on {BRAND.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-aquavira-ice shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Email</div>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-slate-200 hover:text-aquavira-ice break-all transition"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="w-5 h-5 text-aquavira-ice shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">Instagram</div>
                  <div className="text-slate-300">{BRAND.instagramHandle}</div>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/15 flex items-center gap-2 text-xs text-slate-300">
              <Building2 className="w-4 h-4 text-aquavira-ice shrink-0" />
              <span>FSSAI Licensed Manufacturing Unit — Reg. No. {BRAND.fssaiRegNo}</span>
            </div>
          </div>

          {/* Functional Business Enquiry Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="h-14 w-14 rounded-full bg-aquavira-mist flex items-center justify-center text-aquavira-cyan">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-editorial text-3xl font-semibold text-aquavira-navy">
                  {emailSentViaApi ? 'Enquiry Sent!' : 'Enquiry Prepared'}
                </h3>
                <p className="max-w-md text-sm sm:text-base text-slate-600">
                  Thank you, <strong>{formData.name || 'Partner'}</strong>.{' '}
                  {emailSentViaApi
                    ? `Your ${formData.enquiryType} has been emailed directly to ${BRAND.email}.`
                    : `Click "Send via Email" or "Send on WhatsApp" below to deliver your ${formData.enquiryType} to ${BRAND.email}.`}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppEnquiryUrl(composeWhatsAppText())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-aquavira-navy px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-aquavira-royal transition"
                  >
                    <MessageCircle className="w-4 h-4 text-aquavira-ice" />
                    Send on WhatsApp
                  </a>
                  <a
                    href={composeMailtoUrl()}
                    className="inline-flex items-center gap-2 rounded-full border border-aquavira-navy/25 bg-aquavira-mist/60 px-5 py-3 text-sm font-bold text-aquavira-navy hover:bg-aquavira-mist transition"
                  >
                    <Mail className="w-4 h-4 text-aquavira-cyan" />
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
                  >
                    Edit Form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="eq-name"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="eq-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 md:py-2.5 text-base md:text-sm focus:border-aquavira-cyan focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="eq-business"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Business Name
                    </label>
                    <input
                      id="eq-business"
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="Shop, hotel, company, or agency"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 md:py-2.5 text-base md:text-sm focus:border-aquavira-cyan focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="eq-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="eq-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 md:py-2.5 text-base md:text-sm focus:border-aquavira-cyan focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="eq-email"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="eq-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 md:py-2.5 text-base md:text-sm focus:border-aquavira-cyan focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="eq-type"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                  >
                    Enquiry Type *
                  </label>
                  <select
                    id="eq-type"
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 md:py-2.5 text-base md:text-sm bg-white focus:border-aquavira-cyan focus:outline-none"
                  >
                    {ENQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="eq-message"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                  >
                    Message *
                  </label>
                  <textarea
                    id="eq-message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your location, preferred bottle sizes (250 ml / 500 ml / 1000 ml), or partnership details..."
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 md:py-2.5 text-base md:text-sm focus:border-aquavira-cyan focus:outline-none"
                  />
                </div>

                <div className="pt-2 space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-aquavira-navy px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-aquavira-navy/20 hover:bg-aquavira-royal transition disabled:opacity-60"
                    >
                      <Send className="w-4 h-4 text-aquavira-ice" />
                      {submitting ? 'Sending to Email...' : 'Submit Enquiry'}
                    </button>
                    <a
                      href={buildWhatsAppEnquiryUrl(composeWhatsAppText())}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-aquavira-navy/20 px-6 py-3.5 text-sm font-bold text-aquavira-navy hover:bg-aquavira-mist transition"
                    >
                      <MessageCircle className="w-4 h-4 text-aquavira-cyan" />
                      WhatsApp Enquiry
                    </a>
                  </div>
                  <p className="text-[11px] text-slate-500 text-center sm:text-left">
                    Enquiries are sent directly to{' '}
                    <span className="font-semibold text-aquavira-navy">{BRAND.email}</span>.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
