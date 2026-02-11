import { Link } from "react-router-dom";
import { Leaf, Sparkles, Heart } from "lucide-react";
import treatmentHair from "@/assets/treatment-hair.jpg";
import treatmentSkin from "@/assets/treatment-skin.jpg";
import treatmentWellness from "@/assets/treatment-wellness.jpg";

const services = [
  {
    title: "Hair Care",
    description: "Ayurvedic solutions for hair fall, dandruff, premature greying, and scalp conditions using time-tested herbal formulations.",
    image: treatmentHair,
    icon: Leaf,
    alt: "Ayurvedic hair care herbs and oils in brass bowls",
  },
  {
    title: "Skin Care",
    description: "Natural treatments for acne, pigmentation, eczema, and aging skin using pure herbal ingredients and Panchakarma therapies.",
    image: treatmentSkin,
    icon: Sparkles,
    alt: "Natural Ayurvedic skincare ingredients with turmeric",
  },
  {
    title: "Wellness & Obesity",
    description: "Holistic weight management and metabolic balance through personalized diet, herbal medicines, and therapeutic procedures.",
    image: treatmentWellness,
    icon: Heart,
    alt: "Ayurvedic wellness herbs and spices for health",
  },
];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-3">
            Our Specializations
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
            Healing Through Nature
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                to="/services"
                className="group block bg-card rounded-xl overflow-hidden card-hover"
                style={{ boxShadow: "var(--shadow-soft)" }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                  <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm p-2 rounded-lg">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
