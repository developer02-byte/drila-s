import { Link } from "react-router-dom";
import { ArrowRight, Star, Shield, Heart, Sparkles, Award, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-ayurveda.jpg";
import treatmentImage from "@/assets/treatment-massage.jpg";
import herbsImage from "@/assets/herbs-collection.jpg";
import panchakarmaImage from "@/assets/panchakarma.jpg";
import doshaImage from "@/assets/doshas-concept.jpg";
import leafPattern from "@/assets/leaf-pattern.jpg";

const services = [
  {
    icon: Heart,
    title: "Skin Disorders",
    description: "Natural treatments for eczema, psoriasis, acne, and other skin conditions using ancient Ayurvedic remedies.",
  },
  {
    icon: Shield,
    title: "Joint Pain Relief",
    description: "Effective therapies for arthritis, back pain, and joint disorders through specialized panchakarma treatments.",
  },
  {
    icon: Sparkles,
    title: "PCOD/PCOS Care",
    description: "Holistic approach to hormonal balance and reproductive health with personalized treatment plans.",
  },
  {
    icon: Award,
    title: "Weight Management",
    description: "Sustainable weight loss and obesity treatment through diet, lifestyle modifications, and herbal therapies.",
  },
];

const stats = [
  { value: "50+", label: "Years of Excellence" },
  { value: "10K+", label: "Patients Healed" },
  { value: "100%", label: "Natural Treatments" },
  { value: "2", label: "Expert Doctors" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    quote: "After years of struggling with skin issues, Dr. Ila's Ayurveda transformed my life. The natural treatments worked wonders!",
    rating: 5,
  },
  {
    name: "Rajesh Patel",
    location: "Gujarat",
    quote: "The panchakarma therapy for my joint pain was incredibly effective. I feel 20 years younger now.",
    rating: 5,
  },
  {
    name: "Anita Desai",
    location: "Delhi",
    quote: "Finally found relief from PCOD symptoms. The holistic approach here is truly remarkable.",
    rating: 5,
  },
];

const gallery = [
  { image: treatmentImage, title: "Abhyanga Massage" },
  { image: herbsImage, title: "Healing Herbs" },
  { image: panchakarmaImage, title: "Shirodhara Therapy" },
  { image: doshaImage, title: "Dosha Balance" },
];

export function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center">
        {/* Background Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `url(${leafPattern})`, backgroundSize: '300px' }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cream via-background to-sage-light/30" />
        
        {/* Decorative Circles */}
        <div className="absolute top-20 right-20 w-96 h-96 bg-gold-light/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-sage/20 rounded-full blur-3xl" />
        
        <div className="container relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-light/50 rounded-full text-sm text-primary font-medium">
                <Award className="w-4 h-4" />
                <span>50 Years of Healing Excellence</span>
              </div>
              
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
                Healing Through{" "}
                <span className="text-gradient-gold">Ancient Wisdom</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                Experience the transformative power of Ayurveda. Our time-tested treatments 
                bring harmony to your body, mind, and spirit through nature's own medicine.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent text-lg px-8">
                  <Link to="/contact">
                    Book Consultation
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8">
                  <Link to="/services">
                    Explore Treatments
                  </Link>
                </Button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-gold-dark border-2 border-background" />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">10,000+ Happy Patients</p>
                </div>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="absolute inset-0 bg-gradient-radial-gold scale-150" />
              <div className="relative rounded-3xl overflow-hidden shadow-elevated">
                <img 
                  src={heroImage} 
                  alt="Ayurvedic healing herbs and oils"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-elevated border border-border animate-float">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gold-light rounded-full flex items-center justify-center">
                    <Users className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-heading font-bold text-primary">Dr. Chirag & Dr. Urvi</p>
                    <p className="text-sm text-muted-foreground">Expert Ayurveda Doctors</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-2">
                  {stat.value}
                </p>
                <p className="text-primary-foreground/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 section-sage relative">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: `url(${leafPattern})`, backgroundSize: '400px' }}
        />
        
        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Our Expertise</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Specialized Treatments
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-lg text-muted-foreground">
              We specialize in treating chronic conditions through authentic Ayurvedic therapies 
              that address the root cause, not just the symptoms.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            {services.map((service, index) => (
              <div key={index} className="card-service p-8 group">
                <div className="w-16 h-16 bg-gradient-to-br from-gold-light to-cream rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <Link 
                  to="/services" 
                  className="inline-flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/services">
                View All Services <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-24 bg-gradient-to-b from-background to-cream">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={treatmentImage} 
                  alt="Ayurvedic massage"
                  className="rounded-2xl shadow-soft w-full h-64 object-cover"
                />
                <img 
                  src={herbsImage} 
                  alt="Healing herbs"
                  className="rounded-2xl shadow-soft w-full h-64 object-cover mt-8"
                />
              </div>
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-card px-8 py-4 rounded-full shadow-elevated border border-border">
                <p className="font-heading text-2xl font-bold text-primary">Est. 1974</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-primary font-medium tracking-wider uppercase">About Us</p>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
                Five Decades of <span className="text-gradient-gold">Healing Legacy</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Dr. Ila's Ayurveda has been a beacon of natural healing for over 50 years. 
                Founded on the principles of ancient Ayurvedic wisdom, we have helped thousands 
                of patients find relief from chronic conditions through personalized, holistic treatments.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Dr. Chirag Goradia and Dr. Urvi Goradia continue this legacy, combining 
                traditional knowledge with modern understanding to provide the most effective 
                natural treatments for skin disorders, joint pain, PCOD/PCOS, obesity, and more.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <Link to="/about">
                    Our Story <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  <Link to="/know-your-body">
                    Know Your Body
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-cream">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Our Gallery</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Glimpses of Healing
            </h2>
            <div className="divider-gold" />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map((item, index) => (
              <div 
                key={index}
                className="group relative rounded-2xl overflow-hidden shadow-soft cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-primary-foreground font-heading text-lg font-semibold">
                    {item.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/gallery">
                View Full Gallery <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 section-sage relative">
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage: `url(${leafPattern})`, backgroundSize: '400px' }}
        />
        
        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Testimonials</p>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Stories of Transformation
            </h2>
            <div className="divider-gold" />
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-ayurveda p-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-gold-dark" />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild className="bg-primary hover:bg-primary/90">
              <Link to="/testimonials">
                Read More Reviews <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary via-gold-dark to-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 border-2 border-primary-foreground rounded-full" />
          <div className="absolute bottom-10 right-10 w-60 h-60 border-2 border-primary-foreground rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-primary-foreground rounded-full" />
        </div>
        
        <div className="container relative z-10 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Begin Your Healing Journey Today
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Take the first step towards natural wellness. Schedule a consultation with our 
            expert doctors and discover the transformative power of Ayurveda.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent text-lg px-10">
              <Link to="/contact">
                Book Free Consultation
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary text-lg px-10">
              <a href="https://wa.me/917016748704" target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
