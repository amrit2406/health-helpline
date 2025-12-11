import AboutSection from "../components/home/AboutSec";
import ContactSection from "../components/home/ContactSec";
import CTASection from "../components/home/CtaSec";
import FAQSection from "../components/home/Faq";
import Hero from "../components/home/Hero";
import Services from "../components/home/ServiceSec";
import TestimonialsSection from "../components/home/Testimonial";
import WhyChooseUs from "../components/home/Why";



export const Home = () => {
  return (
    <main className="flex flex-col">
      <Hero />
      <Services />
      <AboutSection />
      <WhyChooseUs />
      <FAQSection />
      <TestimonialsSection />
      <ContactSection />
      <CTASection />
    </main>
  );
};