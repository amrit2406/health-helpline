import { PhoneCall, ArrowRight } from "lucide-react";
import { motion } from "framer-motion"; // Importing motion for added style

const CTASection = () => {
  return (
    // Updated gradient to deep slate/blue transitioning to a brighter emerald/lime
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-lime-700 py-16">
      
      {/* Background accents (subtle glow for depth) */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute -left-1/4 top-1/2 h-80 w-80 rounded-full bg-lime-300/10 blur-[150px]" />
        <div className="absolute right-0 bottom-0 h-64 w-64 rounded-full bg-blue-300/10 blur-[150px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 px-4 text-center lg:flex-row lg:text-left">
        
        {/* Left: Headline and Description */}
        <div className="max-w-2xl">
          <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-lime-300/90">
            Need help right now?
          </p>
          {/* Increased headline size and impact */}
          <h2 className="mt-3 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            One urgent call connects you to{" "}
            <span className="text-lime-400">
              ambulance, verified doctors & home care.
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300">
            For chest pain, breathlessness, sudden weakness, high fever, or urgent
            home‑care needs, contact Health Helpline for fast triage and
            doorstep support. Avoid delay and get expert guidance within minutes.
          </p>
        </div>

        {/* Right: Call to Action Buttons */}
        <div className="flex flex-col items-center gap-4 lg:items-end">
          
          {/* Primary CTA Button - Highly prominent */}
          <motion.a
            href="tel:+91XXXXXXXXXX"
            // Use motion for a subtle hover/focus effect
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-8 py-4 text-lg font-extrabold text-slate-950 shadow-2xl shadow-lime-400/50 transition duration-300 hover:bg-lime-100"
          >
            <PhoneCall className="h-5 w-5 fill-slate-950" />
            Call Health Helpline 24/7
          </motion.a>

          {/* Secondary CTA Button - Styled to complement the dark background */}
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-lime-300/50 bg-transparent px-5 py-2.5 text-sm font-semibold text-lime-100 transition hover:bg-lime-700/50 hover:border-lime-400"
          >
            Request a non-urgent call back
            <ArrowRight className="h-4 w-4" />
          </a>

          {/* Disclaimer text */}
          <p className="mt-2 text-xs text-slate-400 lg:text-right max-w-xs">
            For immediate life‑threatening emergencies, you may also contact your
            local government emergency services (e.g., 108/112).
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;