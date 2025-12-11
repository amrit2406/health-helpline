import { useState, useEffect, useContext } from "react";
import { PhoneCall, Mail, MapPin, Menu, X } from "lucide-react";
import { Moon, Sun } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";   // ⭐ Added

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Why Us", href: "/why-us" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrolledShadow = scrolled
    ? "shadow-lg shadow-slate-100/50 border-slate-200"
    : "border-transparent";

  const handleLinkClick = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40">
      
      {/* ------- TOP BAR ------- */}
      <div
        className={`hidden md:block overflow-hidden transition-all duration-300 ease-in-out ${
          scrolled ? "max-h-0" : "max-h-[40px]"
        }`}
      >
        <div className="border-b border-slate-800 bg-slate-900 text-slate-200">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 h-[40px] py-2">
            
            {/* Contact Info */}
            <div className="flex items-center gap-6 text-xs">
              <a
                href="tel:+91XXXXXXXXXX"
                className="flex items-center gap-2 font-medium hover:text-lime-400 transition"
              >
                <PhoneCall className="h-3.5 w-3.5 text-lime-400" />
                <span className="font-bold text-white">+91-XXXXXXXXXX</span> (24/7 Helpline)
              </a>

              <a
                href="mailto:support@healthhelpline.in"
                className="flex items-center gap-2 hover:text-lime-400 transition"
              >
                <Mail className="h-3.5 w-3.5 text-slate-300" />
                <span>support@healthhelpline.in</span>
              </a>

              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-slate-300" />
                <span>Serving patients across your city</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-1.5">
              {[<FaFacebookF />, <FaInstagram />, <FaWhatsapp />].map(
                (icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-8 w-8 items-center justify-center rounded-full text-slate-200 transition hover:bg-lime-500 hover:text-white"
                  >
                    {icon}
                  </a>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ------- MAIN NAV ------- */}
      <nav
        className={`border-b transition-all duration-150 ${scrolledShadow} ${
          scrolled ? "bg-white/95 backdrop-blur" : "bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:py-4">
          
          {/* Logo */}
          <Link to="/#hero" className="flex items-center gap-2">
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Health <span className="text-lime-600">Helpline</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 lg:flex">
            <ul className="flex items-center gap-7 text-base font-semibold text-slate-700">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="group relative inline-flex items-center hover:text-lime-700 transition duration-150"
                  >
                    {link.label}
                    <span className="absolute -bottom-2 left-0 h-0.5 w-0 bg-lime-600 transition-all duration-300 group-hover:w-full" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Theme switch button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="flex items-center justify-center w-11 h-11 rounded-full bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-sm hover:ring-2 hover:ring-lime-400"
          >
            {theme === "light" ? (
              <Sun className="h-5 w-5 text-yellow-300" strokeWidth={1.5} />
            ) : (
              <Moon className="h-5 w-5 text-slate-200" strokeWidth={1.5} />
            )}
          </button>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <a
              href="tel:+91XXXXXXXXXX"
              className="inline-flex items-center rounded-full bg-lime-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-lime-600/30 transition hover:bg-lime-700"
            >
              <PhoneCall className="h-4 w-4 mr-2" />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="inline-flex items-center rounded-full border border-slate-200 bg-white p-3 text-slate-700 shadow-md lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* ------- MOBILE MENU ------- */}
        {open && (
          <div className="absolute w-full border-t border-slate-200 bg-white shadow-xl lg:hidden">
            <div className="mx-auto max-w-6xl px-4 py-4">
              
              <ul className="space-y-1 text-base font-semibold text-slate-800">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      onClick={handleLinkClick}
                      className="block rounded-xl px-4 py-2 hover:bg-lime-50 hover:text-lime-700 transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {/* Mobile CTA */}
              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="flex items-center justify-center gap-2 rounded-full bg-lime-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-lime-600/30 transition hover:bg-lime-700"
                  onClick={handleLinkClick}
                >
                  <PhoneCall className="h-4 w-4" />
                  24/7 Emergency Call Now
                </a>
                <a
                  href="mailto:support@healthhelpline.in"
                  className="flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100"
                  onClick={handleLinkClick}
                >
                  <Mail className="h-4 w-4" />
                  Email our support team
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
