import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div>
            <img
              src="/logo_full.svg"
              alt="Dr Ila's Ayurveda"
              className="h-24 w-auto object-contain mb-4"
              style={{ maxWidth: '300px' }}
            />
            <p className="text-muted-foreground text-sm leading-relaxed">
              50 years of trusted Ayurvedic healing. Restoring balance through ancient wisdom and modern care.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: "/about", label: "About Us" },
                { to: "/services", label: "Services" },
                { to: "/know-your-body", label: "Know Your Body" },
                { to: "/testimonials", label: "Testimonials" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-foreground mb-4">Resources</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: "/faq", label: "FAQ" },
                { to: "/blog", label: "Blog" },
                { to: "/portfolio", label: "Success Stories" },
                { to: "/dosha-quiz", label: "Dosha Quiz" },
              ].map((link) => (
                <Link key={link.to} to={link.to} className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-foreground mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-muted-foreground">
              <a href="tel:7016748704" className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                <Phone className="w-4 h-4 shrink-0 text-primary/50" /> +91 7016748704
              </a>
              <a href="mailto:drshree4u@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors duration-300">
                <Mail className="w-4 h-4 shrink-0 text-primary/50" /> drshree4u@gmail.com
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-primary/50" /> Gujarat, India
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-base font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a
                href="https://wa.me/917016748704"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors duration-300"
              >
                WhatsApp
              </a>
              <Link to="/privacy" className="hover:text-primary transition-colors duration-300">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-primary transition-colors duration-300">Terms of Service</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-6 text-center text-sm text-muted-foreground/50">
          © {new Date().getFullYear()} Dr Ila's Ayurveda. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
