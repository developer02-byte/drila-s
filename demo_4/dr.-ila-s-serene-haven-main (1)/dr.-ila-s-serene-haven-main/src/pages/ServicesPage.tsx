import { Link } from "react-router-dom";
import { ArrowRight, Heart, Shield, Sparkles, Award, Droplet, Sun, Moon, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import treatmentImage from "@/assets/treatment-massage.jpg";
import panchakarmaImage from "@/assets/panchakarma.jpg";
import herbsImage from "@/assets/herbs-collection.jpg";
import leafPattern from "@/assets/leaf-pattern.jpg";

const services = [
  {
    id: "panchakarma",
    icon: Droplet,
    title: "Panchakarma Therapy",
    description: "The ultimate detoxification and rejuvenation program",
    details: "Our comprehensive Panchakarma program includes Vamana, Virechana, Basti, Nasya, and Raktamokshana therapies tailored to your constitution. This ancient five-step purification process eliminates deep-rooted toxins, restores balance, and rejuvenates every cell of your body.",
    image: panchakarmaImage,
    treatments: ["Abhyanga (Oil Massage)", "Shirodhara", "Swedana (Steam Therapy)", "Basti (Enema Therapy)", "Nasya (Nasal Therapy)"],
  },
  {
    id: "skin",
    icon: Heart,
    title: "Skin Disorders",
    description: "Natural treatments for various skin conditions",
    details: "We specialize in treating chronic skin conditions like psoriasis, eczema, vitiligo, acne, and allergic dermatitis. Our approach combines internal medicines, external applications, and dietary modifications for lasting results.",
    image: treatmentImage,
    treatments: ["Psoriasis Treatment", "Eczema Care", "Vitiligo Management", "Acne Solutions", "Allergic Skin Conditions"],
  },
  {
    id: "joints",
    icon: Shield,
    title: "Joint Pain & Arthritis",
    description: "Effective relief from joint and muscular problems",
    details: "Our specialized treatments address various joint conditions including osteoarthritis, rheumatoid arthritis, cervical spondylosis, and back pain. We combine Panchakarma therapies with herbal medicines for comprehensive healing.",
    image: herbsImage,
    treatments: ["Arthritis Management", "Back Pain Relief", "Cervical Spondylosis", "Knee Pain Treatment", "Sciatica Care"],
  },
  {
    id: "pcod",
    icon: Sparkles,
    title: "PCOD/PCOS Care",
    description: "Holistic approach to hormonal health",
    details: "Our specialized program for PCOD/PCOS addresses hormonal imbalances through a combination of Ayurvedic medicines, Panchakarma therapies, diet modifications, and lifestyle changes for sustainable results.",
    image: panchakarmaImage,
    treatments: ["Hormonal Balance", "Menstrual Regulation", "Fertility Support", "Weight Management", "Stress Reduction"],
  },
  {
    id: "weight",
    icon: Award,
    title: "Weight Management",
    description: "Natural and sustainable weight solutions",
    details: "Our weight management program goes beyond calorie counting. We address the root causes of weight gain through dosha-specific treatments, metabolism correction, and personalized diet and exercise plans.",
    image: treatmentImage,
    treatments: ["Obesity Treatment", "Metabolic Correction", "Udwarthanam Therapy", "Diet Planning", "Lifestyle Modification"],
  },
  {
    id: "metabolic",
    icon: Sun,
    title: "Metabolic Disorders",
    description: "Managing diabetes, thyroid, and more",
    details: "We offer comprehensive treatment for metabolic disorders including diabetes, thyroid imbalances, and cholesterol management through a combination of herbal medicines, Panchakarma, and lifestyle interventions.",
    image: herbsImage,
    treatments: ["Diabetes Management", "Thyroid Care", "Cholesterol Control", "Digestive Health", "Liver Detox"],
  },
];

export function ServicesPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-cream via-background to-sage-light/30">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `url(${leafPattern})`, backgroundSize: '300px' }}
        />
        
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Our Services</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Authentic <span className="text-gradient-gold">Ayurvedic Treatments</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover our range of traditional Ayurvedic therapies designed to heal 
              chronic conditions naturally and restore your body's innate balance.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="container">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div 
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="relative">
                    <img 
                      src={service.image}
                      alt={service.title}
                      className="rounded-3xl shadow-elevated w-full h-[400px] object-cover"
                    />
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gold-light rounded-2xl flex items-center justify-center shadow-gold">
                      <service.icon className="w-12 h-12 text-primary" />
                    </div>
                  </div>
                </div>
                
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                    {service.title}
                  </h2>
                  <p className="text-lg text-primary font-medium">
                    {service.description}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.details}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {service.treatments.map((treatment, i) => (
                      <div key={i} className="flex items-center gap-2 text-muted-foreground">
                        <span className="w-2 h-2 rounded-full bg-primary" />
                        {treatment}
                      </div>
                    ))}
                  </div>
                  
                  <Button asChild className="bg-primary hover:bg-primary/90">
                    <Link to="/contact">
                      Consult for {service.title} <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-24 bg-cream">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Treatment Process
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-muted-foreground">
              Every healing journey at Dr. Ila's Ayurveda follows a personalized path
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "In-depth analysis of your health history, lifestyle, and constitution" },
              { step: "02", title: "Diagnosis", desc: "Pulse diagnosis (Nadi Pariksha) and dosha assessment" },
              { step: "03", title: "Treatment Plan", desc: "Customized therapy protocol designed for your specific needs" },
              { step: "04", title: "Healing", desc: "Supervised treatment with ongoing monitoring and adjustments" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="font-heading text-5xl font-bold text-primary/20 mb-4">
                  {item.step}
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Find the Right Treatment for You
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Not sure which treatment is best for your condition? Book a consultation 
            and let our experts guide you to the perfect solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent">
              <Link to="/contact">
                Book Consultation <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/identify-dosha">
                Discover Your Dosha
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
