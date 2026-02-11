import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";
import servicesImage from "@/assets/services-herbs.jpg";
import { Leaf, Heart, Brain, Sun, Droplets, Shield, Flame, Wind } from "lucide-react";

const services = [
  { icon: Heart, title: "Panchakarma Therapy", desc: "Five-step deep detoxification and rejuvenation program including Vamana, Virechana, Basti, Nasya, and Raktamokshana.", category: "Detox" },
  { icon: Brain, title: "Neurological Disorders", desc: "Natural treatment for migraine, paralysis, sciatica, and other nervous system conditions using specialized oils and therapies.", category: "Neuro" },
  { icon: Leaf, title: "Joint & Spine Care", desc: "Ayurvedic management of arthritis, spondylosis, disc problems, and chronic joint pain through Kati Basti and herbal therapies.", category: "Ortho" },
  { icon: Sun, title: "Lifestyle Disorders", desc: "Holistic approach to diabetes, hypertension, obesity, and thyroid disorders with diet, herbs, and lifestyle changes.", category: "Metabolic" },
  { icon: Droplets, title: "Skin & Hair Care", desc: "Treatment for psoriasis, eczema, acne, hair fall, and premature greying using blood purification and herbal applications.", category: "Derma" },
  { icon: Shield, title: "Immunity Enhancement", desc: "Rasayana therapies and herbal supplements to strengthen natural immunity and prevent recurrent infections.", category: "Wellness" },
  { icon: Flame, title: "Digestive Health", desc: "Management of IBS, acidity, constipation, and liver disorders through Agni-enhancing treatments.", category: "Gastro" },
  { icon: Wind, title: "Respiratory Care", desc: "Natural remedies for asthma, bronchitis, sinusitis, and allergic conditions using Nasya and herbal steam therapy.", category: "Respiratory" },
];

const Services = () => {
  return (
    <Layout>
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={servicesImage} alt="Ayurvedic herbs and spices on rustic wooden surface" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="absolute inset-0 bg-radial-glow" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="w-12 h-[2px] bg-primary mx-auto mb-6 shadow-neon" />
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-foreground mb-5">Our <span className="text-gradient-gold">Services</span></h1>
            <p className="text-foreground/60 text-lg max-w-xl mx-auto font-body font-light">
              Comprehensive Ayurvedic treatments rooted in ancient wisdom, tailored for modern health challenges.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-28 bg-section relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="group glass rounded-2xl p-8 hover-lift hover-glow shine flex gap-6"
                data-hover
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all duration-500 group-hover:shadow-neon">
                  <s.icon className="w-7 h-7 text-primary transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-primary/50 font-semibold font-body">{s.category}</span>
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed font-light">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default Services;
