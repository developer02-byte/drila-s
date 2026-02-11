import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-ayurveda.jpg";
import { useRef } from "react";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Parallax background */}
      <motion.div className="absolute inset-0" style={{ y: imgY }}>
        <img src={heroImage} alt="Ayurvedic herbs and golden mortar with turmeric and holy basil" className="w-full h-[120%] object-cover" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-radial-glow" />
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-primary/5 blur-[100px] animate-float" />
      <div className="absolute bottom-1/4 left-1/6 w-48 h-48 rounded-full bg-primary/8 blur-[80px] animate-float" style={{ animationDelay: "2s" }} />

      <motion.div className="container mx-auto px-4 relative z-10" style={{ y: textY, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 60 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-[2px] bg-primary mb-8 shadow-neon"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-foreground/60 text-xs font-body uppercase tracking-[0.4em] mb-6 font-semibold"
          >
            50 Years of Trusted Healing
          </motion.p>

          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[0.9] mb-8">
            Ancient{" "}
            <span className="text-gradient-gold">Wisdom</span>,{" "}
            <br className="hidden md:block" />
            <span className="italic font-medium">Modern</span> Healing
          </h1>

          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed mb-10 max-w-xl font-body font-light">
            Experience authentic Ayurvedic treatments for chronic, lifestyle, and metabolic disorders with Dr. Chirag & Dr. Urvi Goradia.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/contact">
              <Button size="lg" variant="hero" data-hover>
                Book Consultation
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" variant="hero-outline" data-hover>
                Explore Services
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      >
        <div className="w-6 h-11 rounded-full border border-foreground/20 flex justify-center pt-2">
          <div className="w-1 h-3 rounded-full bg-primary/60" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
