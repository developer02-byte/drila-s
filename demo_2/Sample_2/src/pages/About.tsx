import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Award, Users, MapPin, ArrowRight } from "lucide-react";
import aboutImage from "@/assets/about-doctor.jpg";
import herbsImage from "@/assets/herbs-collection.jpg";

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 gradient-warm" />
        <div className="relative z-10 container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">About Us</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-6">
              50 Years of Trusted Ayurvedic Healthcare
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Dr Ila's Ayurveda has been serving the community with authentic, time-tested Ayurvedic treatments since its founding. Our mission is simple: heal the root cause, not just the symptoms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img src={aboutImage} alt="Dr. Chirag Goradia at the clinic" className="w-full h-[400px] object-cover" loading="lazy" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="font-serif text-3xl font-bold text-foreground">Our Legacy</h2>
            <p className="text-muted-foreground leading-relaxed">
              What began as a single Ayurvedic practice has grown into a multi-location healthcare institution trusted by over 10,000 patients. Dr Ila's Ayurveda is led by Dr. Chirag Goradia and Dr. Urvi Goradia, who carry forward a rich tradition of Ayurvedic medicine.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our approach integrates classical Ayurvedic texts with modern understanding of human physiology. We specialize in Panchakarma detoxification, chronic disease management, skin care, and metabolic disorders.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              With three clinics across Ahmedabad—Satellite, Maninagar, and Ashram Road—we continue to make quality Ayurvedic healthcare accessible to all.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-card/50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">Why Choose Us</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Award, title: "50+ Years Experience", desc: "Half a century of proven Ayurvedic expertise passed through generations." },
              { icon: Users, title: "Patient-First Approach", desc: "Every treatment plan is personalized based on your unique Prakriti (constitution)." },
              { icon: MapPin, title: "3 Convenient Locations", desc: "Clinics in Satellite, Maninagar, and Ashram Road for easy access across Ahmedabad." },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center space-y-3"
              >
                <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center mx-auto shadow-gold">
                  <value.icon className="h-7 w-7 text-primary-foreground" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-foreground">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={herbsImage} alt="Natural Ayurvedic herbs" className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 gradient-hero" />
        </div>
        <div className="relative z-10 section-padding text-center">
          <h2 className="font-serif text-3xl font-bold text-primary-foreground mb-4">Ready to Experience Authentic Ayurveda?</h2>
          <p className="text-primary-foreground/80 mb-6 max-w-lg mx-auto">
            Book your consultation today and take the first step towards natural, holistic healing.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full gradient-gold text-primary-foreground font-medium shadow-gold hover-lift">
            Get in Touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
