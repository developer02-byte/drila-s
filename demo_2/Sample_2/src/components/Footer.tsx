import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import logoImage from "../assets/logo.png";

const clinics = [
  { name: "Satellite", phone: "7621001047", address: "Satellite, Ahmedabad" },
  { name: "Maninagar", phone: "9377164014", address: "Maninagar, Ahmedabad" },
  { name: "Ashram Road", phone: "079-26576896", address: "Ashram Road, Ahmedabad" },
];

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Know Your Body", path: "/know-your-body" },
  { name: "Know Your Dosha (Disease)", path: "/know-your-dosha" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="gradient-dark text-primary-foreground/90">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <img
                src={logoImage}
                alt="Dr Ila's Ayurveda"
                className="h-16 w-auto object-contain mb-3 bg-white/90 p-2 rounded-lg"
              />
              <p className="text-sm opacity-70">50 Years of Holistic Healing</p>
            </div>
            <p className="text-sm text-primary-foreground/70 leading-relaxed">
              Trusted Ayurvedic healthcare for chronic diseases, skin disorders, obesity, and metabolic conditions. Experience the wisdom of 5000-year-old healing traditions.
            </p>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/60">
              <Clock className="h-4 w-4 flex-shrink-0" />
              <span>Mon-Sat: 9:00 AM - 7:00 PM</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-primary-foreground">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-primary-foreground/60 hover:text-gold transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinics */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-primary-foreground">Our Clinics</h3>
            <div className="space-y-4">
              {clinics.map((clinic) => (
                <div key={clinic.name} className="space-y-1">
                  <p className="text-sm font-medium text-gold">{clinic.name}</p>
                  <a href={`tel:${clinic.phone}`} className="flex items-center gap-1.5 text-xs text-primary-foreground/60 hover:text-primary-foreground/90 transition-colors">
                    <Phone className="h-3 w-3" /> {clinic.phone}
                  </a>
                  <div className="flex items-center gap-1.5 text-xs text-primary-foreground/60">
                    <MapPin className="h-3 w-3 flex-shrink-0" /> {clinic.address}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-primary-foreground">Get in Touch</h3>
            <div className="space-y-3">
              <a href="mailto:drshree4u@gmail.com" className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                <Mail className="h-4 w-4" /> drshree4u@gmail.com
              </a>
              <a href="tel:7016748704" className="flex items-center gap-2 text-sm text-primary-foreground/60 hover:text-gold transition-colors">
                <Phone className="h-4 w-4" /> +91 7016748704
              </a>
              <a
                href="https://wa.me/917016748704"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex mt-2 px-5 py-2.5 rounded-full gradient-gold text-primary-foreground text-sm font-medium hover-lift"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-primary-foreground/40">
          <p>&copy; {new Date().getFullYear()} Dr Ila's Ayurveda. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-primary-foreground/70 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-foreground/70 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
