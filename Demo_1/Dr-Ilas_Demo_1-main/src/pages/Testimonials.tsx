import Layout from "@/components/Layout";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import { motion } from "framer-motion";

const Testimonials = () => {
  return (
    <Layout>
      <section className="py-28 bg-section text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="w-12 h-[2px] bg-primary mx-auto mb-6 shadow-neon" />
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-foreground mb-5">
              Patient <span className="text-gradient-gold">Testimonials</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto font-body font-light">
              Real stories from real patients who found healing through Ayurveda.
            </p>
          </motion.div>
        </div>
      </section>
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Testimonials;
