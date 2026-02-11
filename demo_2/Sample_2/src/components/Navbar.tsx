import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import logoImage from "../assets/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Know Your Body", path: "/know-your-body" },
  { name: "Know Your Dosha (Disease)", path: "/know-your-dosha" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === "/";
  // Force "scrolled" style (solid bg, dark text) on non-home pages
  const isDarkInfo = scrolled || !isHome;

  const textColor = isDarkInfo ? "text-foreground/80" : "text-white/90";
  const hoverColor = isDarkInfo ? "hover:bg-primary/10" : "hover:bg-white/10";
  const activeBg = isDarkInfo ? "bg-primary/15" : "bg-white/20";
  const activeText = isDarkInfo ? "text-primary" : "text-white";
  const topBarText = !isHome ? "text-foreground/80" : "text-white/80";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isDarkInfo
        ? "bg-white/98 backdrop-blur-lg shadow-elevated border-b border-border/30"
        : "bg-transparent"
        }`}
    >
      {/* Top bar - Hidden when scrolled, transparent when top */}
      <div className={`transition-all duration-300 overflow-hidden ${scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"}`}>
        <div className={`container-custom flex justify-between items-center py-1.5 text-xs ${scrolled ? "text-foreground/80" : topBarText}`}>
          <div className="hidden sm:flex items-center gap-4">
            <a href="tel:7016748704" className="flex items-center gap-1 hover:text-primary transition-colors font-medium">
              <Phone className="h-3 w-3" /> +91 7016748704
            </a>
            <a href="mailto:drshree4u@gmail.com" className="flex items-center gap-1 hover:text-primary transition-colors font-medium">
              <Mail className="h-3 w-3" /> drshree4u@gmail.com
            </a>
          </div>
          <div className="hidden sm:flex items-center gap-1 font-medium">
            <MapPin className="h-3 w-3" />
            <span>Satellite | Maninagar | Ashram Road, Ahmedabad</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-custom flex justify-between items-center py-3">
        <Link to="/" className="flex items-center group">
          <img
            src={logoImage}
            alt="Dr Ila's Ayurveda"
            className="h-16 w-auto object-contain transition-all duration-300 group-hover:scale-105 opacity-90 hover:opacity-100 rounded-lg"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${location.pathname === link.path
                ? `${activeText} ${activeBg} shadow-sm`
                : `${textColor} hover:text-primary ${hoverColor}`
                }`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href="https://wa.me/917016748704"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 px-6 py-2.5 rounded-full gradient-gold text-white text-sm font-semibold hover-lift shadow-md"
          >
            Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className={`lg:hidden p-2 rounded-md transition-colors ${textColor} ${hoverColor}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-border/30 shadow-xl"
          >
            <div className="container-custom py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-3 rounded-lg text-sm font-semibold transition-all ${location.pathname === link.path
                    ? "text-primary bg-primary/15"
                    : "text-foreground/80 hover:text-primary hover:bg-primary/10"
                    }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/917016748704"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-5 py-3 rounded-full gradient-gold text-white text-sm font-semibold text-center shadow-md"
              >
                Book Now on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
