import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const testimonials = [
  {
    name: "Rajesh Patel",
    condition: "Chronic Back Pain",
    text: "After 10 years of suffering, Dr. Chirag's Panchakarma treatment gave me relief in just 3 weeks. I'm forever grateful.",
    rating: 5,
  },
  {
    name: "Meera Shah",
    condition: "Diabetes Management",
    text: "My blood sugar levels are now under control with their herbal formulations. The personalized approach makes all the difference.",
    rating: 5,
  },
  {
    name: "Anand Kumar",
    condition: "Skin Disorder",
    text: "Dr. Urvi's treatment for my psoriasis has been life-changing. The Ayurvedic approach addressed the root cause, not just symptoms.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-28 bg-section-alt relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/5 blur-[100px]" />

      <div className="container mx-auto px-4 relative z-10">
        <SectionHeading
          label="Patient Stories"
          title="What Our Patients Say"
          subtitle="Real experiences from those who found healing through Ayurveda"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              className="glass rounded-2xl p-8 relative hover-lift group"
            >
              <Quote className="w-10 h-10 text-primary/10 absolute top-6 right-6 group-hover:text-primary/20 transition-colors duration-500" />
              <div className="flex gap-1 mb-5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground/70 text-sm leading-relaxed mb-6 italic font-light">"{t.text}"</p>
              <div className="border-t border-border pt-4">
                <p className="font-heading font-semibold text-foreground text-base">{t.name}</p>
                <p className="text-xs text-primary/70 font-medium uppercase tracking-wider mt-1">{t.condition}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
