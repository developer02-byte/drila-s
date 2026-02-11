import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-28 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-section" />
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/8 blur-[150px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="glass rounded-3xl p-12 md:p-16 text-center max-w-4xl mx-auto shadow-glass"
        >
          <div className="w-16 h-[2px] bg-primary mx-auto mb-8 shadow-neon" />
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Begin Your <span className="text-gradient-gold">Healing</span> Journey
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto mb-10 font-body font-light leading-relaxed">
            Take the first step towards holistic well-being. Consult with our experienced Ayurvedic physicians today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" variant="hero" data-hover>
                Schedule Appointment <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <a href="https://wa.me/917016748704" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="hero-outline" data-hover>
                Chat on WhatsApp
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
