import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Leaf, Heart, Brain, Sun, Droplets, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionHeading from "@/components/SectionHeading";

const services = [
  { icon: Heart, title: "Panchakarma", desc: "Deep detoxification therapy to restore balance and vitality." },
  { icon: Brain, title: "Neurological Care", desc: "Ayurvedic treatments for stress, anxiety, and neurological conditions." },
  { icon: Leaf, title: "Herbal Medicine", desc: "Customized herbal formulations for chronic disorders." },
  { icon: Sun, title: "Lifestyle Disorders", desc: "Holistic management of diabetes, obesity, and metabolic issues." },
  { icon: Droplets, title: "Skin & Hair", desc: "Natural remedies for eczema, psoriasis, and hair health." },
  { icon: Shield, title: "Immunity Boost", desc: "Strengthening your body's natural defense systems." },
];

const ServicesPreview = () => {
  return (
    <section className="py-28 bg-section relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading
          label="What We Offer"
          title="Our Healing Services"
          subtitle="Time-tested Ayurvedic treatments tailored to your unique constitution"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="group glass rounded-2xl p-8 hover-lift hover-glow shine"
              data-hover
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all duration-500 group-hover:shadow-neon">
                <s.icon className="w-7 h-7 text-primary transition-transform duration-500 group-hover:scale-110" />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14"
        >
          <Link to="/services">
            <Button variant="hero" size="lg" data-hover>View All Services</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesPreview;
