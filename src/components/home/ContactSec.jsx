import { PhoneCall, Mail, MapPin, Clock3, MessageSquare } from "lucide-react";

const ContactSection = () => {
  return (
    // CUSTOM CLASS ADDED: contact-section-bg
    <section id="contact" className="bg-white py-24 text-slate-900 relative overflow-hidden contact-section-bg">
      
      {/* Background radial gradient accent (adjusted for light mode) */}
      <div className="absolute inset-0 pointer-events-none contact-radial-accent">
        <div className="absolute top-0 right-1/2 translate-x-1/2 h-96 w-96 rounded-full bg-lime-500/10 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10 lg:flex lg:gap-16">
        
        {/* Left: contact info & primary CTA */}
        <div className="mb-14 flex-1 lg:mb-0 lg:max-w-[45%]">
          {/* CUSTOM CLASSES ADDED: contact-tag, contact-main-title, contact-main-desc */}
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-lime-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-lime-800 ring-2 ring-lime-200 contact-tag">
            Reach Us
          </p>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl contact-main-title">
            One call for{" "}
            <span className="text-lime-600 contact-accent-title">24/7 Coordinated Support</span>.
          </h2>
          <p className="mt-4 text-base text-slate-600 contact-main-desc">
            Reach us any time for emergencies, home visits, equipment,
            nursing, blood collection, and compassionate end‑of‑life support.
          </p>

          {/* HIGHLY VISUAL CTA BLOCK: PHONE NUMBER */}
          {/* CUSTOM CLASS ADDED: contact-phone-cta */}
          <a
            href="tel:+91-XXXXXXXXXX"
            className="mt-8 flex items-center gap-4 rounded-xl bg-lime-600 p-5 shadow-2xl shadow-lime-500/30 transition hover:bg-lime-500 contact-phone-cta"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-white contact-phone-icon-bg">
              <PhoneCall className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-lime-100 contact-phone-subtitle">
                  24/7 Emergency & Non-Emergency Helpline
                </p>
                <p className="mt-1 text-2xl font-extrabold text-white contact-phone-number">
                  +91-XXXXXXXXXX
                </p>
              </div>
            </a>
            <p className="mt-2 text-xs text-slate-500 contact-phone-note">
              *Tap to call immediately from your mobile. Save this number.
            </p>


          {/* Secondary Contact Details */}
          <div className="mt-8 space-y-5 text-sm">
            
            {/* Item 1: Clock (Lime accent) */}
            <div className="flex items-start gap-3 contact-detail-item">
              {/* CUSTOM CLASS ADDED: contact-icon-bg, contact-icon-accent-1 */}
              <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-lime-700 flex-shrink-0 contact-icon-bg contact-icon-accent-1">
                <Clock3 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 contact-detail-label">
                  Planned Service Hours
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 contact-detail-text">
                  Home visits & planned services: **8:00 AM – 9:00 PM**
                </p>
                <p className="text-xs text-slate-500 contact-detail-note">
                  (Helpline coordination is available 24/7)
                </p>
              </div>
            </div>

            {/* Item 2: Mail (Slate accent) */}
            <div className="flex items-start gap-3 contact-detail-item">
              {/* CUSTOM CLASS ADDED: contact-icon-bg, contact-icon-accent-2 */}
              <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 flex-shrink-0 contact-icon-bg contact-icon-accent-2">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 contact-detail-label">
                  General & Billing Email
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 contact-detail-text">
                  support@healthhelpline.in
                </p>
              </div>
            </div>
            
            {/* Item 3: MapPin (Slate accent) */}
            <div className="flex items-start gap-3 contact-detail-item">
              {/* CUSTOM CLASS ADDED: contact-icon-bg, contact-icon-accent-2 */}
              <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 flex-shrink-0 contact-icon-bg contact-icon-accent-2">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 contact-detail-label">
                  Service Area
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 contact-detail-text">
                  Serving patients across your city – update with exact
                  locations and coverage zones.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Modern Form Card */}
        <div className="flex-1 lg:max-w-[55%]">
          {/* CUSTOM CLASS ADDED: contact-form-card */}
          <div className="rounded-3xl bg-slate-50 p-8 shadow-2xl shadow-slate-200/50 ring-1 ring-slate-100 contact-form-card">
            <h3 className="text-2xl font-bold text-slate-900 contact-form-title">
              Request a Consultation or Call Back
            </h3>
            <p className="mt-1 text-sm text-slate-600 contact-form-desc">
              Share details below for non-urgent home services. For emergencies, please call the number on the left directly.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 space-y-5 text-sm"
            >
              {/* Name */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 contact-form-label">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  // CUSTOM CLASS ADDED: contact-form-input
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-lime-600/0 transition focus:border-lime-500 focus:ring-2 focus:ring-lime-500/40 placeholder:text-slate-400 contact-form-input"
                  placeholder="Enter your name"
                />
              </div>

              {/* Phone & Email Grid */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 contact-form-label">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-lime-600/0 transition focus:border-lime-500 focus:ring-2 focus:ring-lime-500/40 placeholder:text-slate-400 contact-form-input"
                    placeholder="+91-"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700 contact-form-label">
                    Email (optional)
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-lime-600/0 transition focus:border-lime-500 focus:ring-2 focus:ring-lime-500/40 placeholder:text-slate-400 contact-form-input"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* Service Select */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 contact-form-label">
                  Service you need
                </label>
                <select
                  // CUSTOM CLASS ADDED: contact-form-input (Note: select needs bg/text/border update too)
                  className="w-full rounded-xl appearance-none border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-lime-600/0 transition focus:border-lime-500 focus:ring-2 focus:ring-lime-500/40 contact-form-input"
                  defaultValue=""
                  required
                >
                  <option value="" disabled className="text-slate-400">
                    Select a service type
                  </option>
                  <option>Doctor consultation / Home visit</option>
                  <option>Ambulance / Emergency transfer</option>
                  <option>Home nursing / attendant</option>
                  <option>Physiotherapy / Rehabilitation</option>
                  <option>Oxygen / medical equipment</option>
                  <option>Last-rites support</option>
                  <option>Other / General inquiry</option>
                </select>
              </div>

              {/* Situation Description */}
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700 contact-form-label">
                  Briefly describe the situation
                </label>
                <textarea
                  rows={4}
                  // CUSTOM CLASS ADDED: contact-form-input
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-lime-600/0 transition focus:border-lime-500 focus:ring-2 focus:ring-lime-500/40 placeholder:text-slate-400 contact-form-input"
                  placeholder="Example: Elderly patient with fever and breathing difficulty, need doctor visit and oxygen support."
                />
              </div>

              {/* Submit Button (Color remains bright lime) */}
              <button
                type="submit"
                // CUSTOM CLASS ADDED: contact-form-submit-btn
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lime-600 px-4 py-3 text-sm font-extrabold text-white shadow-lg shadow-lime-500/30 transition hover:bg-lime-500 contact-form-submit-btn"
              >
                <MessageSquare className="h-5 w-5" />
                Submit Request & Get A Call Back
              </button>

              <p className="mt-2 text-[11px] text-slate-500 contact-form-note">
                By submitting, you agree to be contacted by phone, WhatsApp or email for coordination of services.
              </p>
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default ContactSection;