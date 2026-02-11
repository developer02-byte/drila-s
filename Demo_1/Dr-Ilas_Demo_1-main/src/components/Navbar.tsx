import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/know-your-body", label: "Know Your Body" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/portfolio", label: "Success Stories" },
  { to: "/dosha-quiz", label: "Dosha Quiz" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Filter out Home and Contact for desktop view as they are redundant (Logo -> Home, Button -> Contact)
  const desktopNavLinks = navLinks.filter(
    link => link.label !== "Contact"
  );

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white ${scrolled
        ? "shadow-md"
        : ""
        }`}
    >
      <div className="container mx-auto flex items-center justify-between h-20 px-4 py-3">
        <Link to="/" className="flex items-center shrink-0" data-hover>
          <img
            src={`${import.meta.env.BASE_URL}logo_full.svg`}
            alt="Dr Ila's Ayurveda"
            className="h-20 w-auto object-contain"
            style={{ maxWidth: '280px' }}
          />
        </Link>

        {/* Desktop Navigation - Hidden on lg and below, visible on xl */}
        <nav className="hidden xl:flex items-center gap-1">
          {desktopNavLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${location.pathname === link.to
                ? "text-primary"
                : "text-gray-600 hover:text-black"
                }`}
              data-hover
            >
              {link.label}
              {location.pathname === link.to && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute inset-0 bg-primary/10 rounded-lg border border-primary/20"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions - Visible on xl */}
        <div className="hidden xl:flex items-center gap-4">
          <a href="tel:7016748704" className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary transition-all duration-300" data-hover>
            <Phone className="w-4 h-4" />
            +91 7016748704
          </a>
          <Link to="/contact">
            <Button variant="hero" size="sm">Book Consultation</Button>
          </Link>
        </div>

        {/* Mobile/Tablet Menu Toggle - Visible below xl */}
        <div className="flex xl:hidden items-center gap-4">
          {/* Show simplified actions on smaller screens if needed, or just the menu toggle */}
          <Link to="/contact" className="hidden sm:block xl:hidden">
            <Button variant="hero" size="sm" className="h-9 px-4 text-xs">Book</Button>
          </Link>

          <button
            className="p-2 text-black"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-t border-gray-100 overflow-hidden shadow-lg"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`block px-4 py-3 text-sm font-medium rounded-lg transition-all ${location.pathname === link.to
                      ? "text-primary bg-primary/5"
                      : "text-gray-600 hover:text-black hover:bg-gray-50"
                      }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a href="tel:7016748704" className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-primary transition-all duration-300">
                  <Phone className="w-4 h-4" />
                  +91 7016748704
                </a>
                <Link to="/contact" onClick={() => setOpen(false)}>
                  <Button variant="hero" size="sm" className="w-full">Book Consultation</Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
