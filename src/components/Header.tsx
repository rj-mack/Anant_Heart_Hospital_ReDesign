import { useState, useEffect } from "react";
import { Phone, Mail, MapPin, Heart, Menu, X, ArrowUpRight } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section for highlights
      const sections = [
        "home",
        "about",
        "services",
        "facilities",
        "doctors",
        "gallery",
        "contact",
      ];
      
      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About Us", href: "#about", id: "about" },
    { label: "Our Services", href: "#services", id: "services" },
    { label: "Facilities", href: "#facilities", id: "facilities" },
    { label: "Our Doctors", href: "#doctors", id: "doctors" },
    { label: "Gallery", href: "#gallery", id: "gallery" },
    { label: "Contact Us", href: "#contact", id: "contact" },
  ];

  return (
    <header className="w-full z-50 transition-all duration-300">
      {/* Top Bar Info (Hidden when scrolled or on mobile to preserve screen space) */}
      <div className={`bg-navy text-gray-200 transition-all duration-300 md:block hidden text-xs py-2 border-b border-navy-light ${isScrolled ? 'h-0 py-0 overflow-hidden opacity-0 border-none' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <a href="tel:+919111277737" className="flex items-center space-x-2.5 hover:text-red-400 font-medium transition-colors">
              <Phone size={13} className="text-primary-light" />
              <span>+91 91112 77737</span>
            </a>
            <span className="text-gray-500">|</span>
            <a href="tel:07554858520" className="flex items-center space-x-2.5 hover:text-red-400 transition-colors">
              <span>0755-4858520</span>
            </a>
            <span className="text-gray-500">|</span>
            <a href="mailto:info@anantheart.com" className="flex items-center space-x-2.5 hover:text-red-400 transition-colors">
              <Mail size={13} className="text-primary-light" />
              <span>info@anantheart.com</span>
            </a>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin size={13} className="text-primary-light" />
            <span className="text-gray-300 italic">MIG 37 Old MLA Quarters, Jawahar Chowk, Bhopal</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <nav className={`w-full transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-3 fixed top-0 left-0 border-b border-gray-100" : "bg-white/95 backdrop-blur-sm shadow-sm py-4 relative md:fixed md:top-8 md:max-w-[94%] md:left-1/2 md:-translate-x-1/2 md:rounded-2xl"}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          
          {/* Logo Brand */}
          <a href="#home" id="nav-brand-logo" className="flex items-center space-x-2.5 group">
            <span className="bg-red-50 text-primary p-2.5 rounded-xl border border-red-100 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:text-white">
              <Heart className="w-6 h-6 animate-heart-pulse text-primary group-hover:text-white" fill="currentColor" />
            </span>
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-bold tracking-tight text-navy font-serif transition-colors leading-tight">
                Anant <span className="text-primary">Heart Hospital</span>
              </span>
              <span className="text-[10px] tracking-wider text-gray-500 font-semibold uppercase -mt-0.5">
                Accredited NABH Pre-Accredited Care
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 xl:px-4 py-2 text-[14px] font-semibold tracking-wide rounded-lg transition-all duration-200 ${
                  activeSection === link.id
                    ? "text-primary bg-red-50/70 py-1.5"
                    : "text-navy-light hover:text-primary hover:bg-gray-50/80"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Nav Right CTA Action */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href="#appointment-section"
              className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-bold tracking-wide transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-red-500/10 hover:shadow-red-500/20 active:scale-[0.98]"
            >
              <span>Book Appointment</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="lg:hidden flex items-center space-x-3">
            <a
              href="tel:+919111277737"
              className="p-2.5 bg-red-50 text-primary rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all sm:hidden"
            >
              <Phone size={18} />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 text-navy hover:text-primary hover:bg-red-50 rounded-lg transition-colors border border-gray-100"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out absolute left-0 right-0 bg-white border-t border-gray-100 shadow-xl ${
            isMobileMenuOpen ? "max-h-[500px] opacity-100 py-6 px-6" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="flex flex-col space-y-2 mb-4">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-3 px-4 rounded-xl text-sm font-bold tracking-wide transition-all ${
                  activeSection === link.id
                    ? "bg-red-50 text-primary border-l-4 border-primary"
                    : "text-navy-light hover:bg-gray-50 hover:text-primary"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex flex-col space-y-3 pt-3 border-t border-gray-100">
            <a
              href="#appointment-section"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3.5 bg-primary text-white font-bold tracking-wide rounded-xl text-center shadow-md shadow-red-500/10 flex items-center justify-center space-x-1"
            >
              <span>Book An Appointment</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              href="tel:+919111277737"
              className="w-full py-3.5 bg-navy text-white font-bold tracking-wide rounded-xl text-center flex items-center justify-center space-x-2"
            >
              <Phone size={14} className="text-primary-light animate-pulse" />
              <span>24/7 Red Line: +91 9111277737</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
