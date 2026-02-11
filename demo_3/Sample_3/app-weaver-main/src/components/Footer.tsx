import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-earth text-earth-foreground">
      <div className="container-narrow mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <img src={logo} alt="Dr. Ila's Ayurveda" className="h-14 w-auto mb-4 brightness-0 invert" />
            <p className="text-earth-foreground/70 text-sm leading-relaxed">
              Healing through the ancient wisdom of Ayurveda. Specializing in hair care, skin care, obesity management, and holistic wellness treatments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { label: "About Us", path: "/about" },
                { label: "Our Services", path: "/services" },
                { label: "Testimonials", path: "/testimonials" },
                { label: "Contact Us", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-sm text-earth-foreground/70 hover:text-earth-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Get in Touch</h4>
            <div className="flex flex-col gap-3 text-sm text-earth-foreground/70">
              <a href="tel:+917016748704" className="flex items-center gap-2 hover:text-earth-foreground transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>+91 70167 48704</span>
              </a>
              <a href="mailto:drshree4u@gmail.com" className="flex items-center gap-2 hover:text-earth-foreground transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                <span>drshree4u@gmail.com</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Ayurveda Wellness Center, Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-earth-foreground/20 mt-12 pt-8 text-center text-sm text-earth-foreground/50">
          <p>&copy; {new Date().getFullYear()} Dr. Ila's Ayurveda. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
