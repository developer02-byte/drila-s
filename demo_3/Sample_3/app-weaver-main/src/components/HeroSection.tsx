import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-ayurveda.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Ayurvedic herbs and healing ingredients in golden light"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      </div>

      {/* Content */}
      <div className="relative z-10 container-narrow mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-primary-foreground/80 text-sm sm:text-base font-medium tracking-widest uppercase mb-4 animate-fade-up">
            Ancient Wisdom, Modern Healing
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground leading-tight mb-6 animate-fade-up">
            Restore Balance.
            <br />
            <span className="text-secondary">Renew Life.</span>
          </h1>
          <p className="text-lg sm:text-xl text-primary-foreground/80 mb-8 leading-relaxed animate-fade-up-delay max-w-lg">
            Dr. Ila brings centuries of Ayurvedic knowledge to treat hair, skin, and wellness concerns naturally — from the root cause.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up-delay-2">
            <Link to="/contact">
              <Button variant="hero" size="lg" className="text-base">
                Book a Consultation
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="hero-outline" size="lg" className="text-base">
                Explore Treatments
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
