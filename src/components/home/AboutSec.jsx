import { HeartPulse, ShieldCheck, PhoneCall, Clock3, Users, ArrowRight, Ambulance } from "lucide-react";
import { motion } from "framer-motion";

const AboutSection = () => {
  // Animation settings for the How It Works steps (unchanged)
  const stepVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
    }),
  };

  const howItWorks = [
    {
      icon: PhoneCall,
      title: "Call & Triage",
      desc: "Our trained coordinator assesses your need (emergency, planned visit, or support) the moment you call.",
      color: "text-lime-500", // Dynamic color class
    },
    {
      icon: Ambulance,
      title: "Coordinated Dispatch",
      desc: "We dispatch the right resource—doctor, ambulance, nurse, or equipment—from our verified network.",
      color: "text-blue-500", // Dynamic color class
    },
    {
      icon: Users,
      title: "Doorstep Support",
      desc: "The care team arrives quickly and provides the needed medical support directly in your home.",
      color: "text-teal-500", // Dynamic color class
    },
  ];

  return (
    <section 
        id="about" 
        // Original: bg-white. Adding custom class for override.
        className="bg-white py-20 about-section-bg"
    >
      <div className="mx-auto max-w-7xl px-4 lg:flex lg:items-start lg:gap-16">
        {/* Left: Story & Pillars */}
        <div className="flex-1 lg:max-w-xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-lime-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-lime-800 about-mission-tag">
            <span className="h-2 w-2 rounded-full bg-lime-600 animate-pulse about-mission-bullet" />
            Our Mission
          </p>

          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl about-main-title">
            Bringing <span className="text-lime-600">hospital‑grade care</span> to
            your home, one call at a time.
          </h2>

          <p className="mt-5 text-base text-slate-600 about-body-text">
            Health Helpline is a dedicated medical support line that connects you to
            trusted providers for doctors, ambulances, nurses, physiotherapists, and equipment without multiple phone calls or hospital queues.
          </p>

          <p className="mt-4 text-base text-slate-600 about-body-text">
            Whether it is an emergency, chronic condition management, or sensitive end‑of‑life support, our team ensures the right help reaches your doorstep quickly and safely.
          </p>

          {/* Pillars: Styled Cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
                {/* PILLAR 1: LIME */}
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} 
                    className="rounded-xl border border-slate-100 bg-slate-50 p-5 transition hover:bg-lime-50 hover:shadow-lg about-pill-card about-pill-lime"
                >
              <HeartPulse className="h-6 w-6 text-lime-700" />
              <h3 className="mt-3 text-base font-bold text-slate-900 about-pill-title">
                Accessible
              </h3>
              <p className="mt-1 text-sm text-slate-500 about-pill-desc">
                One helpline for consultations, transport, home care, and more.
              </p>
            </motion.div>
                {/* PILLAR 2: BLUE */}
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.1 }} 
                    className="rounded-xl border border-slate-100 bg-slate-50 p-5 transition hover:bg-blue-50 hover:shadow-lg about-pill-card about-pill-blue"
                >
              <ShieldCheck className="h-6 w-6 text-blue-700" />
              <h3 className="mt-3 text-base font-bold text-slate-900 about-pill-title">
                Safe & Verified
              </h3>
              <p className="mt-1 text-sm text-slate-500 about-pill-desc">
                Partner network of verified clinicians, paramedics, and vendors.
              </p>
            </motion.div>
                {/* PILLAR 3: TEAL */}
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: 0.2 }} 
                    className="rounded-xl border border-slate-100 bg-slate-50 p-5 transition hover:bg-teal-50 hover:shadow-lg about-pill-card about-pill-teal"
                >
              <Users className="h-6 w-6 text-teal-700" />
              <h3 className="mt-3 text-base font-bold text-slate-900 about-pill-title">
                Family-centric
              </h3>
              <p className="mt-1 text-sm text-slate-500 about-pill-desc">
                Designed to support patients and caregivers at every step.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right: Modern "How It Works" Flow */}
        <div className="mt-12 flex-1 lg:mt-0">
          <h3 className="text-2xl font-extrabold tracking-tight text-slate-900 about-main-title">
            How Health Helpline Works
          </h3>
          <p className="mt-2 mb-8 text-slate-500 about-desc-text">
            A simple three-step process connects you to coordinated care.
          </p>

          <div className="space-y-8">
            {howItWorks.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  custom={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={stepVariants}
                  className="relative flex items-start gap-4"
                >
                  {/* Line Separator */}
                  {index < howItWorks.length - 1 && (
                    <div className="absolute left-6 top-10 h-full w-px bg-slate-200 about-step-line" />
                  )}

                  {/* Step Number/Icon */}
                  <div className="flex flex-col items-center">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl border-4 border-white bg-slate-900 shadow-md ${step.color} about-step-icon-bg`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pt-0.5">
                    <h4 className="text-lg font-bold text-slate-900 about-step-title">
                      Step {index + 1}: {step.title}
                    </h4>
                    <p className="mt-1 text-sm text-slate-600 about-step-desc">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Call to Action Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} 
            whileInView={{ opacity: 1, scale: 1 }} 
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4 }}
            className="mt-10 rounded-2xl bg-slate-900 p-6 shadow-2xl about-cta-block"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-lime-400 about-cta-subtitle">Ready for support?</p>
                <p className="text-lg font-bold text-white about-cta-title">Call 24/7 for immediate help.</p>
              </div>
              <button className="flex items-center gap-2 rounded-full bg-lime-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-lime-600 shadow-md about-cta-button">
                <PhoneCall className="h-4 w-4" />
                Call Now
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;