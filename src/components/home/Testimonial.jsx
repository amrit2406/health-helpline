import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Ramesh K.",
    role: "Son of cardiac patient",
    message:
      "We called Health Helpline at midnight when my father had chest pain. They arranged an ambulance, informed the hospital and helped us with follow‑up care at home.",
  },
  {
    name: "Lakshmi M.",
    role: "Post‑surgery patient",
    message:
      "The team coordinated nursing, physiotherapy and medicines to my doorstep, which made recovery at home smooth and stress‑free for my family.",
  },
  {
    name: "Imran S.",
    role: "Caregiver for elderly mother",
    message:
      "Instead of calling multiple numbers, one call to Health Helpline arranged a doctor visit, blood tests and an attendant for my mother.",
  },
  {
    name: "Priya & Arun",
    role: "Young parents",
    message:
      "Their quick guidance during our child’s fever and arranging a pediatrician visit at home avoided a late‑night rush to the hospital.",
  },
  {
    name: "Joseph D.",
    role: "Family member",
    message:
      "During a difficult end‑of‑life situation, they handled freezer box, transport and paperwork with compassion and respect.",
  },
];

const TestimonialsSection = () => {
  return (
    // Updated background to dark slate for high contrast
    <section id="testimonials" className="bg-black py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-14 text-center">
          <p className="inline-flex items-center justify-center rounded-full bg-lime-400/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-lime-400 ring-2 ring-lime-600/30">
            ⭐ Trust & Reliability
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Real Stories of Care at Home
          </h2>
          <p className="mt-3 text-base text-slate-400">
            Real experiences from families who used Health Helpline in emergencies,
            recovery, and long‑term home care.
          </p>
        </div>

        {/* Custom Swiper Styling Container */}
        <div className="relative">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            // Custom class for the Swiper container to apply custom pagination styles
            className="pb-16 testimonial-swiper"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index} className="h-auto">
                <article className="group relative h-full rounded-2xl bg-white p-7 shadow-2xl shadow-slate-800/50 transition duration-300 hover:shadow-lime-500/20">
                  
                  {/* Large, transparent quote icon for visual flair */}
                  <Quote className="absolute right-6 top-6 h-16 w-16 text-lime-500/10 transition group-hover:text-lime-500/30" />

                  <div className="mb-4 flex items-center justify-start gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime-500 text-white shadow-md">
                      <Quote className="h-5 w-5 fill-white" />
                    </div>
                    <span className="text-sm font-semibold text-slate-500">
                      Verified User
                    </span>
                  </div>

                  {/* Testimonial Message */}
                  <p className="text-base font-medium text-slate-800 italic">
                    {item.message}
                  </p>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-lg font-bold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-sm text-lime-700">
                      {item.role}
                    </p>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* This is a common technique to apply custom styles to Swiper's default elements 
        since they are often rendered outside the direct component structure. 
        In a full Tailwind project, this would be placed in a main CSS file.
      */}
      <style jsx global>{`
        .testimonial-swiper .swiper-pagination-bullet {
          background: #334155; /* slate-700 */
          opacity: 0.6;
          width: 8px;
          height: 8px;
          transition: all 0.3s ease;
        }
        .testimonial-swiper .swiper-pagination-bullet-active {
          background: #84cc16; /* lime-500 */
          opacity: 1;
          width: 24px;
          border-radius: 9999px; /* Pill shape */
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;