import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import CTASection from "@/components/CTASection";
import aboutImage from "@/assets/about-ayurveda.jpg";
import SectionHeading from "@/components/SectionHeading";

const About = () => {
  return (
    <Layout>
      <section className="py-28 bg-section relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[120px]" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="w-12 h-[2px] bg-primary mb-6 shadow-neon" />
              <p className="text-primary text-xs uppercase tracking-[0.3em] mb-4 font-body font-semibold">Our Story</p>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-8 leading-tight">
                Five Decades of <span className="text-gradient-gold">Ayurvedic</span> Excellence
              </h1>
              <div className="space-y-5 text-muted-foreground leading-relaxed font-light">
                <p>
                  Founded by Dr. Ila, our practice has been a beacon of Ayurvedic healing for over 50 years. 
                  Today, Dr. Chirag Goradia and Dr. Urvi Goradia continue this legacy with the same dedication 
                  to authentic Ayurvedic principles combined with modern diagnostic understanding.
                </p>
                <p>
                  We specialize in treating chronic, lifestyle, and metabolic disorders through personalized 
                  treatment plans that address the root cause of illness — not just the symptoms.
                </p>
                <p>
                  Our approach integrates traditional Panchakarma therapies, custom herbal formulations, 
                  dietary guidance, and lifestyle modifications to help patients achieve lasting health and balance.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-elevated glass p-2">
                <img src={aboutImage} alt="Ayurvedic treatment room with herbal oils and peaceful setting" className="w-full h-[500px] object-cover rounded-xl" />
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -left-6 glass rounded-2xl p-6 shadow-glass"
              >
                <p className="font-heading text-3xl font-bold text-gradient-gold">50+</p>
                <p className="text-sm text-muted-foreground">Years of Healing</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-28 bg-section-alt relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-primary/5 blur-[100px]" />

        <div className="container mx-auto px-4 relative z-10">
          <SectionHeading label="Our Team" title="Our Physicians" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {[
              { name: "Dr. Chirag Goradia", role: "Senior Ayurvedic Physician", desc: "Expert in Panchakarma and chronic disease management with decades of clinical experience." },
              { name: "Dr. Urvi Goradia", role: "Ayurvedic Physician", desc: "Specializes in women's health, skin disorders, and pediatric Ayurvedic care." },
            ].map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                className="glass rounded-2xl p-8 text-center hover-lift"
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 mx-auto mb-5 flex items-center justify-center shadow-glow">
                  <span className="font-heading text-2xl font-bold text-gradient-gold">{doc.name[4]}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground">{doc.name}</h3>
                <p className="text-primary text-xs uppercase tracking-wider font-semibold mb-3 mt-1">{doc.role}</p>
                <p className="text-muted-foreground text-sm font-light">{doc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </Layout>
  );
};

export default About;
