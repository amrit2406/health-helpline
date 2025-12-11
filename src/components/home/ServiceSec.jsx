import {
  Stethoscope,
  Ambulance,
  HeartPulse,
  Pill,
  Syringe,
  Activity,
  Users,
  Hospital,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const services = [
  {
    icon: Stethoscope,
    tag: "Planned Care",
    tagColor: "bg-lime-50 text-lime-800",
    title: "Doctor Consultation",
    desc: "Experienced doctors for home visits and video consultations.",
    points: ["General & specialist consults", "Post-discharge review"],
    img: "https://t3.ftcdn.net/jpg/01/17/34/04/360_F_117340441_iQ20JYUt4Gwz7mYbDMtM0yEe0bm4l41K.jpg",
  },
  {
    icon: Ambulance,
    tag: "Emergency",
    tagColor: "bg-red-50 text-red-700",
    title: "Ambulance & First Aid",
    desc: "Rapid ambulance dispatch and trained responders.",
    points: ["Basic & ICU ambulances", "Paramedic support"],
    img: "https://media.istockphoto.com/id/181142412/photo/paramedics-and-doctor-outside-ambulance.jpg?s=612x612&w=0&k=20&c=umYJLYxqnQ6yfxlE1IpqXTl01hQfnW6QWVoFR8QkfGY=",
  },
  {
    icon: HeartPulse,
    tag: "Home Care",
    tagColor: "bg-blue-50 text-blue-800",
    title: "Nursing & Patient Attendants",
    desc: "Skilled nurses and trained caretakers for home care.",
    points: ["IV, injections, wound dressings", "Elder & post-surgery care"],
    img: "https://media.istockphoto.com/id/1719538017/photo/home-care-healthcare-professional-hugging-senior-patient.jpg?s=612x612&w=0&k=20&c=DTQwVD1DTH0CMQ78aox8-cVKg8Nl-wCkSwY-S072M4E=",
  },
  {
    icon: Pill,
    tag: "Doorstep",
    tagColor: "bg-lime-50 text-lime-800",
    title: "Medicines & Lab at Home",
    desc: "Fast medicine delivery & sample collection.",
    points: ["Prescription pick-up", "Reports on WhatsApp / email"],
    img: "https://media.istockphoto.com/id/2036497686/photo/science-teamwork-and-scientist-with-tablet-in-laboratory-for-communication-pharmaceutical.jpg?s=612x612&w=0&k=20&c=V9vDr01bgjKfSf18ykBwl_2_KQvP0ZMSlyhQ9OhXDaQ=",
  },
  {
    icon: Activity,
    tag: "Recovery",
    tagColor: "bg-blue-50 text-blue-800",
    title: "Physiotherapy at Home",
    desc: "Personalized physio sessions at home.",
    points: ["Neuro & ortho rehab", "Back, knee & stroke care"],
    img: "https://media.istockphoto.com/id/1396861229/photo/patient-having-his-hand-massaged-with-a-spiky-massage-ball.jpg?s=612x612&w=0&k=20&c=fz13o685VHT_W6AQTLUKO43nhDJEQklUaKzhuS6ffAM=",
  },
  {
    icon: Hospital,
    tag: "Critical Support",
    tagColor: "bg-slate-900 text-slate-50",
    title: "Oxygen & Equipment",
    desc: "Oxygen, BiPAP, monitors & more.",
    points: ["Same-day delivery*", "Usage training at home"],
    img: "https://media.istockphoto.com/id/1131194018/photo/close-up-of-medical-oxygen-flow-meter-shows-low-oxygen-or-an-nearly-empty-tank.jpg?s=612x612&w=0&k=20&c=NnCjzvcb04FaRJcPH6KHmNAVW0o0xw1o1ZXO0GCDR8Q=",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: "easeOut" },
  }),
};

const ServicesSection = () => {
  const navigate = useNavigate();

  return (
    <section 
      id="services"
      // Use inline style ONLY for the properties we defined in index.css
      // If the original used Tailwind gradients, we must define a CSS class for it
      className="py-16 bg-gradient-to-br from-slate-50 to-slate-100" 
      style={{ 
          // Overriding the default Tailwind background with variables for DARK MODE change
          backgroundColor: "var(--section-bg-start)", // New variable needed
          backgroundImage: "var(--section-bg-gradient)", // New variable needed
          transition: "background-color 0.5s, background-image 0.5s" 
      }}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl service-main-title"> {/* <--- NEW CLASS ADDED HERE */}
            End-to-End Medical Support
            <span className="block text-lime-700">At Your Doorstep</span>
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.article
                key={service.title}
                custom={index}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={cardVariants}
                // ALL ORIGINAL LIGHT MODE TAILWIND CLASSES RESTORED
                className={`group rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl ring-1 ring-slate-100 hover:ring-lime-300 transition-all duration-300 transform hover:-translate-y-1 service-card service-card-container`}
              >
                {/* Image Banner */}
                <div className="h-52 w-full overflow-hidden relative">
                  <img 
                    src={service.img} 
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>

                <div className="p-6">
                  {/* Tag + Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 text-xs rounded-full font-semibold ${service.tagColor}`}>
                      {service.tag}
                    </span>
                    <div className="h-12 w-12 flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-lime-200 rounded-2xl shadow-md service-icon-bg">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>

                  {/* Title & Desc */}
                  <h3 className="text-xl font-bold text-slate-900 mb-2 service-title">{service.title}</h3>
                  <p className="text-slate-600 mb-4 service-desc service-card-description">{service.desc}</p>

                  {/* Points */}
                  <ul className="mb-6 space-y-2 text-slate-600 service-points">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2 service-card-description">
                        <span className="mt-1.5 h-2 w-2 rounded-full bg-lime-500 flex-shrink-0 service-bullet" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button 
                    onClick={() => navigate('/booking', { state: { service: service.title } })}
                    className="w-full py-3 px-4 bg-gradient-to-r from-lime-500 to-lime-600 hover:from-lime-600 hover:to-lime-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2 group service-cta"
                  >
                    <span>Book Now</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
