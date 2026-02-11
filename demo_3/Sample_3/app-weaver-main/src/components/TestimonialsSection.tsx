import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    text: "After years of hair fall, Dr. Ila's treatment completely transformed my hair. The herbal oils and Panchakarma therapy worked wonders. I'm so grateful!",
    rating: 5,
    condition: "Hair Fall Treatment",
  },
  {
    name: "Rajesh Mehta",
    text: "I struggled with chronic skin issues for over a decade. Dr. Ila's personalized Ayurvedic approach cleared my skin in just 3 months. Truly remarkable!",
    rating: 5,
    condition: "Skin Care",
  },
  {
    name: "Anita Desai",
    text: "Lost 18 kg naturally through Dr. Ila's wellness program. No crash diets, no side effects — just pure Ayurvedic healing. I feel like a new person.",
    rating: 5,
    condition: "Weight Management",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-card">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-3">
            Patient Stories
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
            Voices of Healing
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-background rounded-xl p-8 relative"
              style={{ boxShadow: "var(--shadow-soft)" }}
            >
              <Quote className="w-8 h-8 text-accent/30 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <div>
                <p className="font-semibold text-foreground text-sm">{t.name}</p>
                <p className="text-xs text-accent">{t.condition}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
