import Layout from "@/components/Layout";
import { Leaf, Sparkles, Heart, Droplets, Sun, Shield } from "lucide-react";
import treatmentHair from "@/assets/treatment-hair.jpg";
import treatmentSkin from "@/assets/treatment-skin.jpg";
import treatmentWellness from "@/assets/treatment-wellness.jpg";

const services = [
  {
    title: "Hair Care Treatments",
    description: "Comprehensive Ayurvedic solutions for all hair and scalp conditions.",
    image: treatmentHair,
    icon: Leaf,
    alt: "Ayurvedic hair care treatments with natural herbs",
    treatments: ["Hair Fall Control", "Dandruff Treatment", "Premature Greying", "Scalp Psoriasis", "Alopecia Treatment", "Hair Rejuvenation Therapy"],
  },
  {
    title: "Skin Care Treatments",
    description: "Natural herbal formulations for radiant, healthy skin.",
    image: treatmentSkin,
    icon: Sparkles,
    alt: "Ayurvedic skin care with turmeric and natural ingredients",
    treatments: ["Acne & Pimple Treatment", "Pigmentation Correction", "Eczema & Psoriasis", "Anti-Aging Therapy", "Skin Detox", "Herbal Face Treatments"],
  },
  {
    title: "Obesity & Weight Management",
    description: "Holistic approach to sustainable weight management and metabolic health.",
    image: treatmentWellness,
    icon: Heart,
    alt: "Ayurvedic herbs for wellness and weight management",
    treatments: ["Personalized Diet Plans", "Herbal Weight Loss", "Metabolic Correction", "Udwarthanam Therapy", "Lifestyle Counseling", "Detox Programs"],
  },
];

const additionalServices = [
  { icon: Droplets, title: "Panchakarma", description: "Five-fold detoxification therapy for deep cleansing and rejuvenation." },
  { icon: Sun, title: "Shirodhara", description: "Warm oil therapy for stress relief, insomnia, and neurological balance." },
  { icon: Shield, title: "Immunity Boosting", description: "Strengthen natural defenses with personalized Rasayana treatments." },
];

const Services = () => {
  return (
    <Layout>
      {/* Header */}
      <section className="section-padding bg-card">
        <div className="container-narrow mx-auto text-center">
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-3">What We Offer</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            Our Ayurvedic Services
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Every treatment is personalized to your unique constitution (Prakriti) and condition, using authentic Ayurvedic methods.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="section-padding bg-background">
        <div className="container-narrow mx-auto space-y-20">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isReversed = index % 2 !== 0;
            return (
              <div key={service.title} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
                <div className={isReversed ? "order-2 lg:order-1" : ""}>
                  <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
                    <img src={service.image} alt={service.alt} className="w-full h-80 object-cover" loading="lazy" />
                  </div>
                </div>
                <div className={isReversed ? "order-1 lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-serif font-bold text-foreground">{service.title}</h2>
                  </div>
                  <p className="text-muted-foreground mb-6">{service.description}</p>
                  <ul className="grid grid-cols-2 gap-3">
                    {service.treatments.map((t) => (
                      <li key={t} className="flex items-center gap-2 text-sm text-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Additional */}
      <section className="section-padding bg-card">
        <div className="container-narrow mx-auto">
          <h2 className="text-3xl font-serif font-bold text-foreground text-center mb-12">
            Specialized Therapies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalServices.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="bg-background rounded-xl p-8 text-center card-hover" style={{ boxShadow: "var(--shadow-soft)" }}>
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
