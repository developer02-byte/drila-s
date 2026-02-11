import { Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Droplets, Leaf, Heart, Eye, Sparkles, Activity,
  ArrowRight, Users, Award, Clock, ShieldCheck
} from "lucide-react";
import heroImage from "@/assets/herbs-collection.jpg";
import herbsImage from "@/assets/herbs-collection.jpg";
import treatmentImage from "@/assets/treatments-bg.jpg";
import HerbScene from "@/components/HerbScene";
import ServiceCard from "@/components/ServiceCard";
import TestimonialSection from "@/components/TestimonialSection";

const heroHerbs = [
  { name: "Turmeric", color: "#d4a055", position: [-2, 0.5, 0] as [number, number, number], scale: 0.7 },
  { name: "Ashwagandha", color: "#8B6914", position: [2, -0.5, 0] as [number, number, number], scale: 0.6 },
  { name: "Neem", color: "#3a7d44", position: [0, 1.5, -1] as [number, number, number], scale: 0.5 },
];

const services = [
  { title: "Shirodhara", description: "Continuous pouring of warm medicated oil on the forehead. Deeply calming for stress, insomnia, and neurological conditions.", icon: Droplets, indications: ["Insomnia", "Anxiety", "Migraine"] },
  { title: "Panchakarma Detox", description: "Complete body detoxification through Vamana and Virechana. Removes deep-seated toxins and rejuvenates.", icon: Sparkles, indications: ["Detox", "Allergies", "Skin"] },
  { title: "Kati Basti", description: "Warm medicated oil pooled on the lower back to relieve chronic pain, disc problems, and sciatica.", icon: Heart, indications: ["Back Pain", "Sciatica", "Disc"] },
  { title: "Skin Care", description: "Specialized Ayurvedic facials for hyperpigmentation, acne, and extra hair growth using herbal formulations.", icon: Leaf, indications: ["Acne", "Pigmentation", "Glow"] },
  { title: "Netra Tarpana", description: "Eye rejuvenation therapy with medicated ghee. Strengthens vision and relieves eye strain.", icon: Eye, indications: ["Eye Strain", "Vision", "Dryness"] },
  { title: "Obesity Program", description: "Lose 8-10 kg in 28 days with our Medarog weight-loss program. Includes detox, diet, and specialized treatments.", icon: Activity, indications: ["Weight Loss", "PCOD", "Metabolism"] },
];

const stats = [
  { value: "50+", label: "Years of Expertise", icon: Award },
  { value: "10,000+", label: "Patients Healed", icon: Users },
  { value: "3", label: "Clinic Locations", icon: ShieldCheck },
  { value: "16+", label: "Specialized Treatments", icon: Clock },
];

export default function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Ayurvedic herbs and spices" className="w-full h-full object-cover" loading="eager" />
          <div className="absolute inset-0 gradient-hero" />
        </div>

        {/* 3D overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-40 hidden lg:block">
          <Suspense fallback={null}>
            <HerbScene herbs={heroHerbs} interactive={false} />
          </Suspense>
        </div>

        <div className="relative z-10 container-custom pt-32 pb-20">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gold font-medium text-sm uppercase tracking-[0.2em] mb-4"
            >
              50 Years of Holistic Healing
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
            >
              Ayurvedic Spa and{" "}
              <span className="text-gradient-gold">Wellness</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-primary-foreground/80 text-lg leading-relaxed mb-8 max-w-lg"
            >
              Experience authentic Ayurvedic treatments for skin disorders, chronic pain, obesity, and metabolic conditions. Rooted in tradition, powered by results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/services"
                className="px-8 py-3.5 rounded-full gradient-gold text-primary-foreground font-medium shadow-gold hover-lift flex items-center gap-2"
              >
                Explore Treatments <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-full border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-all"
              >
                Book Consultation
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-gold" />
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="relative -mt-16 z-20 container-custom px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card/95 backdrop-blur-md rounded-xl p-5 shadow-elevated border border-border/50 text-center"
            >
              <stat.icon className="h-6 w-6 text-primary mx-auto mb-2" />
              <p className="font-serif text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">About Us</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Healing Through the Wisdom of Ayurveda
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded over 50 years ago, Dr Ila's Ayurveda has been a beacon of holistic healthcare in Ahmedabad. Led by Dr. Chirag Goradia and Dr. Urvi Goradia, we combine ancient Ayurvedic wisdom with modern diagnostic approaches.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We specialize in treating chronic diseases including skin disorders, allergic conditions, joint pain, obesity, and metabolic disorders like PCOD/PCOS.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all"
            >
              Learn Our Story <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img src={herbsImage} alt="Ayurvedic herbs and natural ingredients" className="w-full h-80 object-cover" loading="lazy" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-xl overflow-hidden shadow-gold border-4 border-background">
              <img src={treatmentImage} alt="Ayurvedic treatment room" className="w-full h-full object-cover" loading="lazy" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-card/50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">Our Treatments</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Specialized Ayurvedic Therapies
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Authentic Panchakarma treatments and specialized therapies designed to heal the root cause of your condition.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} delay={i * 0.1} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full gradient-gold text-primary-foreground font-medium shadow-gold hover-lift"
            >
              View All Treatments <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSection />

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={treatmentImage} alt="Treatment room" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 gradient-hero" />
        </div>
        <div className="relative z-10 section-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Begin Your Healing Journey Today
            </h2>
            <p className="text-primary-foreground/80 mb-8 leading-relaxed">
              Whether you're dealing with chronic conditions or seeking preventive wellness, our experts are ready to create a personalized treatment plan for you.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/917016748704"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-full gradient-gold text-primary-foreground font-medium shadow-gold hover-lift"
              >
                WhatsApp Us Now
              </a>
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-full border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-all"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
