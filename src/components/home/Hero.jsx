import { PhoneCall, ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import hero from "../../assets/hh-hero.svg"; 
// Link and other unused imports removed for simplicity, 
// but you can keep them if they are used elsewhere in your actual file.

// --- 1. Animation variants defined outside the component (CORRECTION APPLIED HERE) ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

const Hero = () => {
  const primaryColor = "lime-700"; 
  
  // Custom functions to handle button hover styles using inline JS, 
  // referencing the CSS variables defined in your index.css
  const handleMouseEnter = (e, hoverVar, defaultVar) => {
    e.currentTarget.style.backgroundColor = `var(${hoverVar})`;
  };

  const handleMouseLeave = (e, defaultVar) => {
    e.currentTarget.style.backgroundColor = `var(${defaultVar})`;
  };
  

  return (
    <section 
      className="relative overflow-hidden"
      style={{ 
        backgroundColor: "var(--bg-color)", 
        color: "var(--text-color)", 
        transition: "background-color 0.5s, color 0.5s" 
      }} 
    > 
      {/* Background Gradient Shapes - Using CSS variables */}
      <div className="pointer-events-none absolute inset-0 z-10 ">
        <div 
          className="absolute -left-40 bottom-0 h-[18rem] w-[18rem] rounded-full" 
          style={{ backgroundColor: "var(--bg-lime-300-40)" }} 
        />
        <div 
          className="absolute -right-20 -top-10 h-[18rem] w-[18rem] rounded-full" 
          style={{ backgroundColor: "var(--bg-blue-300-30)" }} 
        />
      </div>

      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-18 lg:flex-row lg:items-center lg:justify-between">
        
        {/* Left Content - Staggered Motion Container */}
        <motion.div
          className="max-w-xl space-y-7"
          variants={containerVariants} // Now defined!
          initial="hidden"
          animate="visible"
        >
          {/* Logo & Tagline */}
          <motion.div className="space-y-2" variants={itemVariants}>
            <p 
              className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest text-${primaryColor}`}
              style={{ backgroundColor: "var(--bg-lime-100)" }} 
            >
              Health at your doorstep
            </p>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-5xl"
            variants={itemVariants}
          >
            Immediate, Trusted Health Care{" "}
            <span className={`text-${primaryColor}`}>
              Right At Your Doorstep
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p 
            className="text-lg" 
            variants={itemVariants}
            style={{ color: "var(--subtext-color)" }}
          >
            From emergency ambulance and verified doctor consultation to doorstep
            oxygen, lab tests, and compassionate end-of-life support—one trusted
            helpline coordinates it all.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4 pt-2"
            variants={itemVariants}
          >
            {/* Primary CTA Button (Lime) */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className={`inline-flex items-center gap-3 rounded-xl px-7 py-3 text-base font-semibold text-white shadow-lg shadow-lime-700/30 transition-all duration-300 ease-in-out hover:shadow-xl`}
              style={{ 
                backgroundColor: "var(--primary-btn-bg)",
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => handleMouseEnter(e, '--primary-btn-hover', '--primary-btn-bg')}
              onMouseLeave={(e) => handleMouseLeave(e, '--primary-btn-bg')}
            >
              <PhoneCall className="h-5 w-5" />
              Call Emergency Line 24/7
            </motion.button>
            
            {/* Secondary CTA Button (White/Blue Border) */}
            <motion.a
              href="/book" 
              whileHover={{ x: 5 }}
              whileTap={{ scale: 0.98 }}
              className={`inline-flex items-center gap-3 rounded-xl border-2 px-7 py-3 text-base font-semibold transition-all duration-300 ease-in-out`}
              style={{
                backgroundColor: "var(--bg-color)",
                borderColor: "var(--secondary-btn-border)",
                color: "var(--secondary-btn-text)",
                transition: 'background-color 0.3s'
              }}
              onMouseEnter={(e) => handleMouseEnter(e, '--secondary-btn-hover-bg', '--bg-color')}
              onMouseLeave={(e) => handleMouseLeave(e, '--bg-color')}
            >
              Book Service Online
              <ArrowRight className="h-5 w-5" />
            </motion.a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            className="grid grid-cols-1 gap-4 pt-4 text-sm sm:grid-cols-3"
            variants={itemVariants}
            style={{ color: "var(--subtext-color)" }}
          >
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className={`h-5 w-5 text-${primaryColor}`} />
              <span>24/7 Rapid Response</span>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className={`h-5 w-5 text-${primaryColor}`} />
              <span>Verified Medical Staff</span>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <CheckCircle2 className={`h-5 w-5 text-${primaryColor}`} />
              <span>City-Wide Service Area</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Section - Image Display */}
        <motion.aside
          initial={{ opacity: 0, scale: 0.9, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 50, delay: 0.4 }}
          className="w-full max-w-md lg:max-w-xl"
        >
          <img
            src={hero}
            alt="A compassionate nurse providing home care to an elderly patient, representing doorstep health services."
            className={`h-full w-full rounded-3xl object-contain `}
          />
        </motion.aside>
      </div>
    </section>
  );
};

export default Hero;