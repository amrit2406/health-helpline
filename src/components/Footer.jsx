import { PhoneCall, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    // Main background: Deep Slate
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-16">
        
        {/* Top grid with enhanced spacing */}
        <div className="grid gap-12 md:grid-cols-5 lg:gap-16">
          
          {/* Column 1: Brand & Mission (2 columns wide on MD) */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              {/* Assuming the logo source is available */}
              {/* <img
                src="/logo-health-helpline.png"
                alt="Health Helpline logo"
                className="h-10 w-auto"
              /> */}
              {/* Placeholder for styled text logo */}
              <span className="text-2xl font-extrabold tracking-tighter">
                Health <span className="text-lime-500">Helpline</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Your 24/7 coordination center for urgent medical needs at home: doctor consultations, ambulance, home nursing, oxygen, medicines, and compassionate last‑rites support.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-base font-bold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-lime-400 transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-lime-400 transition">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-lime-400 transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-lime-400 transition">
                  Patient Stories
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-lime-400 transition">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-base font-bold text-white">
              Emergency Contact
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-slate-400">
              {/* Helpline Highlight */}
              <li className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-5 w-5 text-lime-500 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">
                    24/7 Helpline
                  </p>
                  <a
                    href="tel:+91XXXXXXXXXX"
                    className="text-lg font-extrabold text-white hover:text-lime-400 transition"
                  >
                    +91-XXXXXXXXXX
                  </a>
                </div>
              </li>
              {/* Email */}
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-lime-500 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">
                    Email
                  </p>
                  <a
                    href="mailto:support@healthhelpline.in"
                    className="hover:text-lime-400 transition"
                  >
                    support@healthhelpline.in
                  </a>
                </div>
              </li>
              {/* Address */}
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-lime-500 flex-shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">
                    Address
                  </p>
                  <p className="text-sm">
                    [Update with Registered Office Location]
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Social & Newsletter */}
          <div>
            <h3 className="text-base font-bold text-white">
              Stay Connected
            </h3>
            
            <p className="mt-4 text-sm text-slate-400">
              Follow us for health tips and latest service updates.
            </p>

            {/* Social Icons */}
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-lg text-slate-300 transition hover:bg-lime-500 hover:text-slate-950 shadow-lg shadow-black/20"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-lg text-slate-300 transition hover:bg-lime-500 hover:text-slate-950 shadow-lg shadow-black/20"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-xl text-slate-300 transition hover:bg-lime-500 hover:text-slate-950 shadow-lg shadow-black/20"
              >
                <FaWhatsapp />
              </a>
            </div>

            {/* Newsletter Form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 space-y-2 text-xs"
            >
              <label className="block text-sm font-semibold text-white">
                Subscribe for updates:
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-lime-500 focus:ring-1 focus:ring-lime-500/50 placeholder:text-slate-500"
                  required
                />
                <button
                  type="submit"
                  className="rounded-lg bg-lime-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-md shadow-lime-500/40 hover:bg-lime-400 transition"
                >
                  Join
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom bar: Copyright and Policies */}
        <div className="mt-12 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Health Helpline. All rights reserved.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 sm:mt-0">
            <a href="#" className="hover:text-lime-400 transition">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-lime-400 transition">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-lime-400 transition">
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;