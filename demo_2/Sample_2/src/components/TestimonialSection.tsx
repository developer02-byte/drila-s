import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialProps {
  name: string;
  condition: string;
  text: string;
  rating: number;
}

const testimonials: TestimonialProps[] = [
  {
    name: "Priya S.",
    condition: "Skin Disorder",
    text: "After years of struggling with chronic eczema, Dr Ila's Ayurvedic treatments gave me clear skin in just 3 months. The personalized approach made all the difference.",
    rating: 5,
  },
  {
    name: "Rajesh M.",
    condition: "Joint Pain",
    text: "The Kati Basti and Janu Basti treatments completely transformed my quality of life. I can walk without pain for the first time in years.",
    rating: 5,
  },
  {
    name: "Anita P.",
    condition: "Obesity Program",
    text: "Lost 9 kg in 28 days with the Medarog weight-loss program! The detox approach is scientific yet natural. Highly recommended.",
    rating: 5,
  },
  {
    name: "Deepak K.",
    condition: "Allergic Disorder",
    text: "Vamana therapy was a life-changer. My chronic allergies that no modern medicine could treat were resolved through Panchakarma.",
    rating: 5,
  },
];

export default function TestimonialSection() {
  return (
    <section className="section-padding gradient-warm">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">Testimonials</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
            Stories of Healing
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card/80 backdrop-blur-sm rounded-xl p-6 shadow-card border border-border/30"
            >
              <div className="flex gap-1 mb-3">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed mb-4 italic">
                "{testimonial.text}"
              </p>
              <div>
                <p className="font-serif font-semibold text-foreground">{testimonial.name}</p>
                <p className="text-xs text-primary">{testimonial.condition}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
