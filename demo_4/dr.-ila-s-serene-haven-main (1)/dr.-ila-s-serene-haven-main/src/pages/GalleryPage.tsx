import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import treatmentImage from "@/assets/treatment-massage.jpg";
import herbsImage from "@/assets/herbs-collection.jpg";
import panchakarmaImage from "@/assets/panchakarma.jpg";
import doshaImage from "@/assets/doshas-concept.jpg";
import heroImage from "@/assets/hero-ayurveda.jpg";
import leafPattern from "@/assets/leaf-pattern.jpg";

const galleryItems = [
  {
    image: heroImage,
    title: "Ayurvedic Herbs & Oils",
    category: "Ingredients",
  },
  {
    image: treatmentImage,
    title: "Abhyanga Massage",
    category: "Therapies",
  },
  {
    image: herbsImage,
    title: "Healing Spices",
    category: "Ingredients",
  },
  {
    image: panchakarmaImage,
    title: "Shirodhara Treatment",
    category: "Therapies",
  },
  {
    image: doshaImage,
    title: "Three Doshas",
    category: "Philosophy",
  },
  {
    image: treatmentImage,
    title: "Oil Therapy",
    category: "Therapies",
  },
];

export function GalleryPage() {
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
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Gallery</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Glimpses of <span className="text-gradient-gold">Healing</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore the serene world of Ayurvedic healing through our gallery of 
              treatments, herbs, and therapeutic practices.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <div 
                key={index}
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-soft cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <span className="inline-block px-3 py-1 bg-gold-light text-primary text-sm rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-primary-foreground font-heading text-xl font-semibold">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section Placeholder */}
      <section className="py-24 bg-cream">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Experience Our Treatments
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-muted-foreground">
              Watch videos of our authentic Ayurvedic therapies in action
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {["Panchakarma Overview", "Shirodhara Therapy"].map((title, index) => (
              <div 
                key={index}
                className="aspect-video bg-muted rounded-2xl flex items-center justify-center border border-border"
              >
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-muted-foreground font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">Coming Soon</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Experience It Yourself?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Pictures only tell part of the story. Experience the healing touch 
            of authentic Ayurveda firsthand.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent">
            <Link to="/contact">
              Book Your Visit <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
