import { useState } from "react";
import { ChevronDown, PhoneCall, ShieldCheck } from "lucide-react"; // Added icons for the sidebar
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What is Health Helpline and how does it work?",
    a: "Health Helpline is a 24/7 coordination center that connects you to doctors, ambulances, home nursing, physiotherapy, oxygen, medicines, lab tests and funeral support through a single number or web request, arranging the right service to reach your home.",
  },
  {
    q: "When should I call Health Helpline instead of 108 or 112?",
    a: "Use 108 or 112 for life‑threatening emergencies that need immediate government ambulance or multi‑agency support, and call Health Helpline when you need guided medical advice, private ambulance, home visits or follow‑up care after the emergency is stabilized.",
  },
  {
    q: "What issues can be treated at home?",
    a: "Stable patients needing chronic disease management, post‑surgery follow‑up, physiotherapy, wound care, injections, monitoring or elder care are usually suitable for home care, while unstable or critical cases are referred for hospital treatment.",
  },
  {
    q: "Are your doctors and nurses qualified?",
    a: "Care is delivered through a vetted network of licensed doctors, registered nurses, physiotherapists and trained attendants who follow safety protocols for home‑based treatment.",
  },
  {
    q: "Do you operate 24/7?",
    a: "Yes, the helpline is available round the clock for calls, ambulance coordination and urgent assistance, with home visits and planned services scheduled according to clinical priority and availability.",
  },
  {
    q: "How do you charge for services?",
    a: "Pricing depends on service type, duration, equipment and distance, and the team shares an estimate in advance and confirms your approval before booking any partner provider.",
  },
];

const FAQItem = ({ faq, index, openIndex, setOpenIndex }) => {
  const isOpen = openIndex === index;

  return (
    // CUSTOM CLASSES ADDED: faq-item-container, faq-item-open
    <div
      className={`rounded-xl border transition-all duration-300 faq-item-container ${
        isOpen
          ? "border-lime-500 bg-white shadow-xl shadow-lime-500/10 faq-item-open"
          : "border-slate-100 bg-white hover:border-lime-300"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpenIndex(isOpen ? null : index)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        {/* CUSTOM CLASSES ADDED: faq-question, faq-question-active */}
        <span
          className={`text-base font-semibold transition-colors duration-300 faq-question ${
            isOpen ? "text-lime-700 faq-question-active" : "text-slate-800"
          }`}
        >
          {faq.q}
        </span>
        {/* CUSTOM CLASSES ADDED: faq-chevron, faq-chevron-active */}
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300 faq-chevron ${
            isOpen ? "bg-lime-500 text-white shadow-md faq-chevron-active" : "bg-slate-100 text-slate-600 group-hover:bg-lime-100"
          }`}
        >
          <ChevronDown
            className={`h-5 w-5 transform transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ opacity: 0, height: 0, paddingBottom: 0, paddingTop: 0 }}
            animate={{ opacity: 1, height: "auto", paddingBottom: 20, paddingTop: 0 }}
            exit={{ opacity: 0, height: 0, paddingBottom: 0, paddingTop: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="px-5 overflow-hidden" 
          >
            {/* CUSTOM CLASSES ADDED: faq-answer-border, faq-answer-text */}
            <div className="border-t border-slate-100 pt-4 faq-answer-border">
              <p className="text-sm text-slate-600 faq-answer-text">
                {faq.a}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-white py-20 faq-section-bg">
      <div className="mx-auto max-w-7xl px-4">
        
        <div className="mb-12 text-center">
          <p className="inline-flex items-center justify-center rounded-full bg-lime-100 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-lime-800 ring-2 ring-lime-200 faq-tag">
            ❓ Common Queries
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl faq-main-title">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base text-slate-500 faq-main-desc">
            Find quick answers about how Health Helpline supports you with
            emergency response and home‑based medical care.
          </p>
        </div>

        {/* New: Two-Column Layout */}
        <div className="grid gap-12 lg:grid-cols-3">
          
          {/* Left Column: FAQ Accordions (2/3 width on large screens) */}
          <div className="space-y-4 lg:col-span-2">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.q}
                faq={faq}
                index={index}
                openIndex={openIndex}
                setOpenIndex={setOpenIndex}
              />
            ))}
          </div>

          {/* Right Column: Support / Call to Action (1/3 width on large screens) */}
          <div className="space-y-6 lg:col-span-1">
            
            {/* CTA Card 1: Emergency Support (Dark Background) */}
            <div className="rounded-xl bg-slate-900 p-6 text-white shadow-xl faq-cta-dark">
              <PhoneCall className="h-7 w-7 text-lime-400 faq-cta-icon-dark" />
              <h3 className="mt-3 text-xl font-bold faq-cta-title-dark">24/7 Emergency Helpline</h3>
              <p className="mt-2 text-sm text-slate-300 faq-cta-desc-dark">
                Need immediate coordination for an ambulance or doctor visit? Our lines are open around the clock.
              </p>
              <button className="mt-4 w-full rounded-full bg-lime-500 py-2.5 text-sm font-bold text-slate-900 transition hover:bg-lime-400 shadow-md faq-cta-button-dark">
                Call Now: XXXX-XXX-XXX
              </button>
            </div>

            {/* CTA Card 2: Verification Trust (Light Background) */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 shadow-lg faq-cta-light">
              <ShieldCheck className="h-7 w-7 text-blue-600 faq-cta-icon-light" />
              <h3 className="mt-3 text-xl font-bold text-slate-800 faq-cta-title-light">Verified Care Providers</h3>
              <p className="mt-2 text-sm text-slate-600 faq-cta-desc-light">
                We partner only with licensed medical professionals and vetted vendors to ensure safety and quality at home.
              </p>
              <a href="#" className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition faq-cta-link-light">
                Learn about our vetting process
                <ChevronDown className="h-4 w-4 rotate-[-90deg] ml-1" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default FAQSection;