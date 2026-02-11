import { Link } from "react-router-dom";
import { Award, Heart, Users, Leaf, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import herbsImage from "@/assets/herbs-collection.jpg";
import treatmentImage from "@/assets/treatment-massage.jpg";
import leafPattern from "@/assets/leaf-pattern.jpg";

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description: "We treat every patient as family, providing personalized attention and genuine care throughout your healing journey.",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "All our treatments use pure, natural ingredients sourced from trusted suppliers, ensuring safety and efficacy.",
  },
  {
    icon: Award,
    title: "Ancient Wisdom",
    description: "We follow authentic Ayurvedic principles passed down through generations, combined with modern understanding.",
  },
  {
    icon: Users,
    title: "Holistic Approach",
    description: "We address the root cause of ailments, not just symptoms, treating the whole person - body, mind, and spirit.",
  },
];

const timeline = [
  { year: "1974", event: "Dr. Ila's Ayurveda founded, beginning a legacy of natural healing" },
  { year: "1990", event: "Expanded services to include comprehensive Panchakarma treatments" },
  { year: "2005", event: "Dr. Chirag Goradia joins, bringing fresh expertise" },
  { year: "2010", event: "Dr. Urvi Goradia joins, specializing in women's health" },
  { year: "2024", event: "50 years of excellence, 10,000+ patients healed" },
];

export function AboutPage() {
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
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">About Us</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Five Decades of <span className="text-gradient-gold">Healing Excellence</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Since 1974, Dr. Ila's Ayurveda has been transforming lives through the timeless 
              wisdom of Ayurvedic medicine, helping thousands find natural relief from chronic ailments.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                Our Story
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Dr. Ila's Ayurveda was founded in 1974 with a simple yet profound mission: 
                to bring the healing power of authentic Ayurveda to those suffering from 
                chronic conditions that modern medicine struggled to address.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                What started as a small practice has grown into a trusted name in Ayurvedic 
                healthcare, known for treating skin disorders, joint pain, metabolic conditions, 
                and hormonal imbalances naturally and effectively.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Dr. Chirag Goradia and Dr. Urvi Goradia carry forward this legacy, 
                combining traditional wisdom with contemporary understanding to provide 
                comprehensive, personalized care to patients from across India and beyond.
              </p>
            </div>
            
            <div className="relative">
              <img 
                src={herbsImage} 
                alt="Ayurvedic herbs"
                className="rounded-3xl shadow-elevated w-full h-[400px] object-cover"
              />
              <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-elevated border border-border">
                <p className="font-heading text-4xl font-bold text-primary">50+</p>
                <p className="text-muted-foreground">Years of Healing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-24 bg-cream">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Meet Our Doctors
            </h2>
            <div className="divider-gold" />
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <div className="card-ayurveda p-8 text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-gold-dark flex items-center justify-center">
                <span className="font-heading text-4xl font-bold text-primary-foreground">CG</span>
              </div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                Dr. Chirag Goradia
              </h3>
              <p className="text-primary font-medium mb-4">BAMS, MD (Ayurveda)</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Specializing in Panchakarma therapies and chronic disease management, 
                Dr. Chirag brings expertise in treating skin disorders, joint ailments, 
                and metabolic conditions.
              </p>
              <a 
                href="mailto:drshree4u@gmail.com" 
                className="text-primary hover:underline"
              >
                drshree4u@gmail.com
              </a>
            </div>
            
            <div className="card-ayurveda p-8 text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-sage to-forest flex items-center justify-center">
                <span className="font-heading text-4xl font-bold text-primary-foreground">UG</span>
              </div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
                Dr. Urvi Goradia
              </h3>
              <p className="text-primary font-medium mb-4">BAMS, MD (Ayurveda)</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                With a focus on women's health and hormonal disorders, Dr. Urvi provides 
                specialized care for PCOD/PCOS, fertility issues, and weight management 
                through natural therapies.
              </p>
              <a 
                href="mailto:drshree4u@gmail.com" 
                className="text-primary hover:underline"
              >
                drshree4u@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Values
            </h2>
            <div className="divider-gold" />
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-gold-light rounded-2xl flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-sage-light/30">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Our Journey
            </h2>
            <div className="divider-gold" />
          </div>
          
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 rounded-full bg-primary" />
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-primary/20" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="font-heading text-2xl font-bold text-primary mb-2">
                    {item.year}
                  </p>
                  <p className="text-muted-foreground">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Experience the difference that 50 years of expertise makes. 
            Schedule your consultation today.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent">
            <Link to="/contact">
              Book Consultation <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
