import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";
import { Flame, Droplets, Wind } from "lucide-react";

const doshas = [
  {
    name: "Vata",
    element: "Air & Space",
    icon: Wind,
    gradient: "from-secondary to-secondary/50",
    traits: ["Creative & quick-thinking", "Light body frame", "Dry skin tendency", "Variable digestion", "Enthusiastic & energetic"],
    imbalance: "Anxiety, insomnia, dry skin, constipation, joint pain",
  },
  {
    name: "Pitta",
    element: "Fire & Water",
    icon: Flame,
    gradient: "from-destructive/80 to-destructive/40",
    traits: ["Sharp intellect", "Medium build", "Strong digestion", "Natural leaders", "Warm body temperature"],
    imbalance: "Inflammation, acidity, skin rashes, anger, excessive heat",
  },
  {
    name: "Kapha",
    element: "Earth & Water",
    icon: Droplets,
    gradient: "from-accent to-accent/50",
    traits: ["Calm & steady", "Strong build", "Smooth skin", "Excellent stamina", "Compassionate nature"],
    imbalance: "Weight gain, congestion, lethargy, diabetes, depression",
  },
];

const KnowYourBody = () => {
  return (
    <Layout>
      <section className="py-28 bg-section relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="w-12 h-[2px] bg-primary mx-auto mb-6 shadow-neon" />
            <p className="text-primary text-xs uppercase tracking-[0.3em] mb-4 font-body font-semibold">Ayurvedic Wisdom</p>
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-foreground mb-6">Know Your <span className="text-gradient-gold">Body</span></h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body font-light leading-relaxed">
              In Ayurveda, every individual has a unique constitution (Prakriti) determined by three doshas. Understanding your dominant dosha is the first step to personalized healing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-28 bg-section-alt relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {doshas.map((d, i) => (
              <motion.div
                key={d.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.15, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                className="glass rounded-2xl p-8 hover-lift group"
                data-hover
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${d.gradient} flex items-center justify-center mb-6 group-hover:shadow-glow transition-all duration-500`}>
                  <d.icon className="w-8 h-8 text-foreground" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-1">{d.name}</h3>
                <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-5">{d.element}</p>
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3 font-body font-semibold">Key Traits</h4>
                <ul className="space-y-2.5 mb-6">
                  {d.traits.map((t) => (
                    <li key={t} className="text-sm text-foreground/80 flex items-center gap-3 font-light">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-neon" />
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-border pt-5">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2 font-body font-semibold">When Imbalanced</h4>
                  <p className="text-sm text-muted-foreground font-light">{d.imbalance}</p>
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

export default KnowYourBody;
