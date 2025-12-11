import {
  HeartHandshake,
  PhoneCall,
  Home,
  ShieldCheck,
  Clock3,
  Activity,
  Ambulance,
} from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  {
    icon: PhoneCall,
    title: "One Helpline for Every Need",
    desc: "Doctor visits, ambulance, oxygen, medicines, lab tests, home nurses and funeral support arranged through a single trusted number.",
    accent: "text-blue-600 bg-blue-50/70",
  },
  {
    icon: Clock3,
    title: "24/7 Rapid Response",
    desc: "Round‑the‑clock coordination so you are not alone during late‑night emergencies or sudden health issues. Time is critical.",
    accent: "text-red-600 bg-red-50/70", // Highlighted feature
    isFeatured: true,
  },
  {
    icon: Home,
    title: "Hospital‑Grade Care at Home",
    desc: "Treatment, monitoring and rehabilitation in the comfort of home, reducing hospital visits and readmissions.",
    accent: "text-teal-600 bg-teal-50/70",
  },
  {
    icon: ShieldCheck,
    title: "Safe & Verified Network",
    desc: "Partner doctors, nurses, paramedics and vendors are screened to meet strict safety and quality standards.",
    accent: "text-lime-600 bg-lime-50/70",
  },
  {
    icon: HeartHandshake,
    title: "Family‑Centric Support",
    desc: "Clear updates, guidance and emotional support so families can focus on their loved one instead of logistics.",
    accent: "text-purple-600 bg-purple-50/70",
  },
  {
    icon: Activity,
    title: "Coordinated Continuity of Care",
    desc: "From first call to recovery or end‑of‑life care, the team tracks follow‑ups, reports and visits for seamless care.",
    accent: "text-orange-600 bg-orange-50/70",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

const WhyChooseUs = () => {
  return (
    <section 
        id="why-us" 
        // Original: bg-slate-50. Adding custom class.
        className="bg-slate-50 py-24 relative overflow-hidden why-us-section-bg"
    >
      
      {/* Visual Accent Layer: Background shape/glow */}
      <div className="absolute inset-0 z-0 opacity-10 why-us-bg-accent">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
            {/* SVG fill="#e7f0e2ff" (a light lime/off-white) is targeted via CSS */}
            <path fill="#e7f0e2ff" fillOpacity="0.8" d="M0,192L60,192C120,192,240,192,360,192C480,192,600,192,720,208C840,224,960,256,1080,240C1200,224,1320,160,1380,128L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path>
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 relative z-10">
        
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="inline-flex items-center justify-center rounded-full bg-lime-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-lime-800 ring-2 ring-lime-200 why-us-tag">
            Our Commitment
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl why-us-main-title">
            When every minute matters,
            <span className="block text-lime-600 why-us-main-accent-text">every detail of care does too.</span>
          </h2>
          <p className="mt-4 text-base text-slate-500 why-us-desc-text">
            Health Helpline combines 24/7 emergency response with coordinated home care,
            ensuring patients receive verified help immediately, right at their doorstep.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            
            const isFeatured = reason.isFeatured;
            
            // CUSTOM CLASSES INJECTED INTO TEMPLATE LITERALS
            const cardClass = isFeatured
              ? "col-span-1 lg:col-span-2 lg:row-span-2 p-8 bg-slate-900 text-white shadow-2xl shadow-red-500/30 ring-4 ring-red-500 transition hover:-translate-y-3 why-us-featured-card"
              : "p-6 bg-white shadow-xl shadow-slate-900/5 ring-1 ring-slate-100 transition hover:-translate-y-2 hover:shadow-2xl hover:ring-lime-300 why-us-regular-card";

            const iconContainerClass = isFeatured
              ? "h-14 w-14 rounded-full bg-red-600 text-white shadow-lg flex-shrink-0 why-us-featured-icon-bg"
              : `h-12 w-12 rounded-xl ${reason.accent} flex-shrink-0 why-us-regular-icon-bg`;

            const titleColor = isFeatured ? 'text-white' : 'text-slate-900';
            const descColor = isFeatured ? 'text-slate-300' : 'text-slate-600';


            return (
              <motion.div
                key={reason.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
                className={`group relative overflow-hidden rounded-3xl ${cardClass} flex flex-col`}
              >
                {/* Visual Treatment for Featured Card */}
                {isFeatured && (
                    <div className="absolute right-0 top-0 h-24 w-24 bg-red-600/10 rounded-bl-full pointer-events-none why-us-featured-accent-corner" />
                )}

                <div className={`mb-4 flex ${isFeatured ? 'items-start gap-4' : 'items-center justify-start gap-4'}`}>
                  {/* Icon/Visual Block */}
                  <div className={`flex items-center justify-center ${iconContainerClass}`}>
                    <Icon className="h-6 w-6 why-us-icon" />
                  </div>
                  
                  {isFeatured && (
                    <div className="flex-1">
                        <p className="text-xl font-extrabold text-red-400 why-us-featured-subtitle">EMERGENCY FIRST</p>
                        <p className="text-sm font-light text-slate-400 why-us-featured-tagline">Guaranteed 24-hour availability</p>
                    </div>
                  )}
                </div>

                <h3 className={`mt-2 text-xl font-bold ${titleColor} ${isFeatured ? 'text-3xl mt-4' : ''} why-us-card-title`}>
                  {reason.title}
                </h3>
                <p className={`mt-3 ${isFeatured ? 'text-lg' : 'text-sm'} ${descColor} flex-1 why-us-card-desc`}>
                  {reason.desc}
                </p>
                
                {isFeatured && (
                    <button className="mt-6 self-start inline-flex items-center gap-2 rounded-full bg-red-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 why-us-featured-button">
                        Immediate Help
                        <Ambulance className="h-4 w-4" />
                    </button>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;