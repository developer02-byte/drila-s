import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, hsl(var(--accent) / 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, hsl(var(--herb) / 0.3) 0%, transparent 50%)"
        }} />
      </div>
      <div className="relative z-10 container-narrow mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-primary-foreground mb-4">
          Begin Your Healing Journey
        </h2>
        <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8 text-lg">
          Schedule a consultation with our doctors and discover the transformative power of Ayurveda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button variant="hero" size="lg" className="text-base">
              Book Consultation
            </Button>
          </Link>
          <a href="tel:+917016748704">
            <Button variant="hero-outline" size="lg" className="text-base">
              <Phone className="w-4 h-4 mr-2" />
              Call Now
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
