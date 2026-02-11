import { Suspense } from "react";
import { motion } from "framer-motion";
import { Leaf, Flame, Wind, Droplets, Info } from "lucide-react";
import HerbScene from "@/components/HerbScene";

const herbs = [
  {
    name: "Ashwagandha",
    color: "#8B6914",
    position: [-2.5, 0, 0] as [number, number, number],
    scale: 0.9,
    description: "The 'strength of the stallion'. Ashwagandha is a powerful adaptogen that reduces stress, boosts immunity, and improves vitality. Used for thousands of years in Ayurveda.",
    benefits: ["Stress Relief", "Immune Boost", "Energy", "Sleep"],
    dosha: "Vata & Kapha balancing",
  },
  {
    name: "Turmeric (Haridra)",
    color: "#d4a055",
    position: [0, 1, 0] as [number, number, number],
    scale: 1,
    description: "The golden healer. Turmeric is one of the most important herbs in Ayurveda, known for its anti-inflammatory, antioxidant, and wound-healing properties.",
    benefits: ["Anti-inflammatory", "Skin Health", "Digestion", "Detox"],
    dosha: "Tridosha balancing",
  },
  {
    name: "Tulsi (Holy Basil)",
    color: "#3a7d44",
    position: [2.5, 0, 0] as [number, number, number],
    scale: 0.85,
    description: "The 'Queen of Herbs'. Sacred in Indian tradition, Tulsi purifies the body and mind, strengthens respiratory health, and enhances immunity.",
    benefits: ["Respiratory", "Immunity", "Stress", "Purifying"],
    dosha: "Kapha & Vata balancing",
  },
  {
    name: "Neem",
    color: "#2d6a4f",
    position: [0, -1.2, 0.5] as [number, number, number],
    scale: 0.75,
    description: "Nature's pharmacy. Neem purifies the blood, treats skin conditions, and has powerful antibacterial properties. Essential for skin health in Ayurveda.",
    benefits: ["Blood Purifier", "Skin Care", "Antibacterial", "Dental"],
    dosha: "Pitta & Kapha balancing",
  },
];

const doshas = [
  {
    name: "Vata",
    element: "Air + Space",
    icon: Wind,
    color: "text-accent",
    bg: "bg-accent/10",
    traits: "Creative, quick-thinking, energetic. When imbalanced: anxiety, dry skin, insomnia.",
    bodyType: "Lean, light frame. Tends toward cold, dry conditions.",
  },
  {
    name: "Pitta",
    element: "Fire + Water",
    icon: Flame,
    color: "text-primary",
    bg: "bg-primary/10",
    traits: "Intelligent, focused, ambitious. When imbalanced: inflammation, acidity, irritability.",
    bodyType: "Medium, muscular build. Tends toward heat, inflammation.",
  },
  {
    name: "Kapha",
    element: "Earth + Water",
    icon: Droplets,
    color: "text-sage",
    bg: "bg-sage-light",
    traits: "Calm, nurturing, stable. When imbalanced: weight gain, congestion, lethargy.",
    bodyType: "Solid, sturdy frame. Tends toward heaviness, water retention.",
  },
];

export default function KnowYourBody() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 gradient-warm">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">Know Your Body</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Discover Your Ayurvedic Constitution
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              In Ayurveda, understanding your unique Prakriti (body constitution) is the first step to optimal health. Explore the three Doshas and learn about powerful healing herbs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 3D Herb Explorer */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Interactive Herb Explorer</h2>
            <p className="text-muted-foreground flex items-center justify-center gap-2">
              <Info className="h-4 w-4" /> Drag to rotate • Scroll to explore
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-border/50 shadow-elevated bg-earth/5">
            <div className="h-[400px] lg:h-[500px]">
              <Suspense fallback={
                <div className="h-full flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent" />
                </div>
              }>
                <HerbScene herbs={herbs} interactive={true} />
              </Suspense>
            </div>
          </div>

          {/* Herb info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {herbs.map((herb, i) => (
              <motion.div
                key={herb.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-5 shadow-card border border-border/50 hover-lift"
              >
                <div className="w-10 h-10 rounded-full mb-3 flex items-center justify-center" style={{ backgroundColor: herb.color + "20" }}>
                  <Leaf className="h-5 w-5" style={{ color: herb.color }} />
                </div>
                <h3 className="font-serif font-semibold text-foreground mb-2">{herb.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{herb.description}</p>
                <p className="text-xs text-primary font-medium mb-2">{herb.dosha}</p>
                <div className="flex flex-wrap gap-1">
                  {herb.benefits.map((b) => (
                    <span key={b} className="text-[10px] px-2 py-0.5 rounded-full bg-sage-light text-sage font-medium">
                      {b}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doshas */}
      <section className="section-padding bg-card/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">The Three Doshas</p>
            <h2 className="font-serif text-3xl font-bold text-foreground">Identify Your Constitution</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {doshas.map((dosha, i) => (
              <motion.div
                key={dosha.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-card rounded-2xl p-8 shadow-card border border-border/50 text-center hover-lift"
              >
                <div className={`w-16 h-16 rounded-full ${dosha.bg} flex items-center justify-center mx-auto mb-4`}>
                  <dosha.icon className={`h-8 w-8 ${dosha.color}`} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-1">{dosha.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{dosha.element}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{dosha.traits}</p>
                <p className="text-xs text-muted-foreground/70 italic">{dosha.bodyType}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://wa.me/917016748704?text=I%20would%20like%20to%20know%20my%20Dosha%20type"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full gradient-gold text-primary-foreground font-medium shadow-gold hover-lift"
            >
              Discover Your Dosha — Book a Consultation
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
