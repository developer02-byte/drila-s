import { useState } from "react";
import { motion } from "framer-motion";
import {
  Droplets, Sparkles, Heart, Eye, Leaf, Activity,
  Brain, Shield, Flame, Hand, Baby, Sun, Ear, Waves
} from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import treatmentImage from "@/assets/treatments-bg.jpg";

const treatments = [
  // Hair Care
  { title: "Shirodhara", description: "Continuous stream of warm medicated oil poured on the forehead. Deeply therapeutic for stress-related disorders, insomnia, anxiety, and neurological conditions.", icon: Droplets, indications: ["Insomnia", "Anxiety", "Migraine", "Hair Loss"], category: "hair" },
  { title: "Shiro Basti", description: "Medicated oil retained on the head using a leather cap. Excellent for hair loss, premature greying, and scalp conditions.", icon: Brain, indications: ["Alopecia", "Greying", "Scalp Issues"], category: "hair" },

  // Skin Care
  { title: "Ayurvedic Facials", description: "Herbal facial treatments for hyperpigmented skin, acne marks, and natural glow. Uses pure Ayurvedic formulations for lasting results.", icon: Sun, indications: ["Pigmentation", "Acne", "Glow"], category: "skin" },

  // Panchakarma
  { title: "Vamana", description: "Therapeutic emesis for eliminating Kapha-related toxins. Primary treatment for chronic allergies, asthma, and skin conditions.", icon: Sparkles, indications: ["Allergies", "Asthma", "Skin Disorders"], category: "panchakarma" },
  { title: "Virechana", description: "Therapeutic purgation for Pitta disorders. Cleanses the liver, blood, and GI tract. Effective for chronic skin diseases and digestive issues.", icon: Flame, indications: ["Liver Detox", "Skin", "Digestion"], category: "panchakarma" },

  // Basti Therapies
  { title: "Hridaya Basti", description: "Warm medicated oil pooled over the heart region. Strengthens cardiac function and relieves emotional stress.", icon: Heart, indications: ["Heart Health", "Stress", "Chest Pain"], category: "basti" },
  { title: "Kati Basti", description: "Medicated oil retained on the lower back for chronic lumbar pain, disc problems, sciatica, and degenerative spinal conditions.", icon: Shield, indications: ["Back Pain", "Sciatica", "Disc"], category: "basti" },
  { title: "Janu Basti", description: "Warm oil therapy applied to the knee joints. Highly effective for osteoarthritis, knee pain, and joint degeneration.", icon: Activity, indications: ["Knee Pain", "Arthritis", "Stiffness"], category: "basti" },

  // Body Therapies
  { title: "Abhyanga", description: "Traditional full-body warm oil massage. Nourishes tissues, improves circulation, and promotes deep relaxation and detoxification.", icon: Hand, indications: ["Relaxation", "Circulation", "Detox"], category: "body" },
  { title: "Body Spa & Anti-Cellulite", description: "Specialized body treatments combining herbal scrubs, wraps, and massage. Targets cellulite, tones skin, and promotes lymphatic drainage.", icon: Waves, indications: ["Cellulite", "Toning", "Relaxation"], category: "body" },
  { title: "Shastikashali Pinda Sweda", description: "Nourishing sudation with bolus of cooked medicated rice in milk. Excellent for muscular dystrophy, neurological conditions, and emaciation.", icon: Leaf, indications: ["Muscular", "Neurological", "Nourishing"], category: "body" },
  { title: "Pizhichil", description: "Royal Ayurvedic treatment where warm medicated oil is continuously poured and massaged over the body. Ultimate rejuvenation therapy.", icon: Droplets, indications: ["Rejuvenation", "Paralysis", "Aging"], category: "body" },

  // Specialized
  { title: "Netra Tarpana", description: "Eye rejuvenation with medicated ghee retained around the eyes. Strengthens vision, relieves strain, and treats dry eyes.", icon: Eye, indications: ["Eye Strain", "Vision", "Dryness"], category: "specialized" },
  { title: "Karna Puran", description: "Ear therapy with warm medicated oil. Helps with tinnitus, ear infections, and improves hearing clarity.", icon: Ear, indications: ["Tinnitus", "Ear Health", "Hearing"], category: "specialized" },
  { title: "Infertility Clinic", description: "Specialized Ayurvedic approach to male and female infertility. Combines Panchakarma with Rasayana therapies for reproductive health.", icon: Baby, indications: ["PCOD/PCOS", "Fertility", "Hormonal"], category: "specialized" },
  { title: "Medarog Weight Loss", description: "Comprehensive 28-day program: lose 8-10 kg and 4-7 inches. Includes detox, specialized treatments, diet planning, and lifestyle management.", icon: Activity, indications: ["Obesity", "Weight Loss", "Metabolism"], category: "specialized" },
];

const categories = [
  { id: "all", name: "All Treatments" },
  { id: "hair", name: "Hair Care" },
  { id: "skin", name: "Skin Care" },
  { id: "panchakarma", name: "Panchakarma" },
  { id: "basti", name: "Basti Therapies" },
  { id: "body", name: "Body Therapies" },
  { id: "specialized", name: "Specialized" },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? treatments
    : treatments.filter((t) => t.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={treatmentImage} alt="Ayurvedic treatment room" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 gradient-hero" />
        </div>
        <div className="relative z-10 container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="text-gold font-medium text-sm uppercase tracking-wider mb-2">Our Services</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary-foreground mb-4">
              Specialized Ayurvedic Treatments
            </h1>
            <p className="text-primary-foreground/80 text-lg leading-relaxed">
              From Shirodhara to Panchakarma, our comprehensive range of 16+ therapies address chronic diseases, skin disorders, joint pain, obesity, and metabolic conditions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? "gradient-gold text-primary-foreground shadow-gold"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service, i) => (
              <ServiceCard key={service.title} {...service} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
