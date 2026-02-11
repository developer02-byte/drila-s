import { Link } from "react-router-dom";
import { Star, Quote, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import leafPattern from "@/assets/leaf-pattern.jpg";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Mumbai, Maharashtra",
    condition: "Psoriasis",
    rating: 5,
    quote: "I suffered from severe psoriasis for 8 years and tried everything from steroids to biologics. Nothing worked long-term. Dr. Ila's Ayurveda changed my life. After 3 months of Panchakarma and herbal medicines, my skin is almost 90% clear. I can't believe I finally found relief!",
    duration: "3 months treatment",
  },
  {
    name: "Rajesh Patel",
    location: "Ahmedabad, Gujarat",
    condition: "Chronic Back Pain & Arthritis",
    rating: 5,
    quote: "Years of sitting at a desk gave me chronic back pain and early arthritis in my knees. The Panchakarma therapy here, especially Basti and Kati Basti, worked wonders. I'm back to playing cricket with my kids—something I couldn't do for 5 years!",
    duration: "6 weeks treatment",
  },
  {
    name: "Anita Desai",
    location: "Delhi",
    condition: "PCOD & Weight Issues",
    rating: 5,
    quote: "Dr. Urvi understood my PCOD struggles when other doctors just prescribed birth control. Her holistic approach—herbs, diet changes, and lifestyle modifications—helped regulate my periods naturally and I lost 12 kgs in 4 months!",
    duration: "4 months treatment",
  },
  {
    name: "Mohammed Khan",
    location: "Surat, Gujarat",
    condition: "Eczema",
    rating: 5,
    quote: "My son had severe eczema since childhood. We spent lakhs on treatments that only provided temporary relief. The natural approach here not only cleared his skin but also improved his overall immunity. He hasn't had a flare-up in over a year.",
    duration: "4 months treatment",
  },
  {
    name: "Sneha Reddy",
    location: "Bangalore, Karnataka",
    condition: "Thyroid & Fatigue",
    rating: 5,
    quote: "Constant fatigue and thyroid issues were ruining my quality of life. The personalized treatment plan including Shirodhara and specific herbs helped balance my hormones naturally. I feel more energetic than I have in years!",
    duration: "3 months treatment",
  },
  {
    name: "Vikram Singh",
    location: "Jaipur, Rajasthan",
    condition: "Obesity",
    rating: 5,
    quote: "I had tried every diet and exercise program without lasting success. The Ayurvedic weight management program here addressed my metabolism at its root. Lost 18 kgs and more importantly, learned sustainable habits. Best investment in my health ever!",
    duration: "5 months treatment",
  },
  {
    name: "Lakshmi Iyer",
    location: "Chennai, Tamil Nadu",
    condition: "Migraine",
    rating: 5,
    quote: "Chronic migraines for 10 years, 15-20 episodes a month. After Nasya therapy and customized herbal medicines, my migraines have reduced to maybe 2-3 mild ones monthly. I got my life back!",
    duration: "2 months treatment",
  },
  {
    name: "Amit Joshi",
    location: "Pune, Maharashtra",
    condition: "Digestive Issues",
    rating: 5,
    quote: "IBS had me anxious about every meal. The dietary recommendations and herbal protocols from Dr. Chirag completely transformed my digestion. I can eat normally now without fear. Such a relief!",
    duration: "2 months treatment",
  },
];

export function TestimonialsPage() {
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
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Testimonials</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Stories of <span className="text-gradient-gold">Transformation</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Real experiences from real patients who found healing through 
              our authentic Ayurvedic treatments.
            </p>
          </div>
        </div>
      </section>

      {/* Google Reviews Placeholder */}
      <section className="py-12 bg-cream">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <span className="font-heading text-3xl font-bold text-foreground">4.9</span>
            </div>
            <div className="text-muted-foreground">
              Based on <span className="font-semibold text-foreground">500+ reviews</span> on Google
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-ayurveda p-8 relative">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-gold-light" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-sage-light text-sage-dark text-sm rounded-full">
                    {testimonial.condition}
                  </span>
                </div>
                
                <p className="text-muted-foreground leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-gold-dark flex items-center justify-center">
                      <span className="text-primary-foreground font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-primary font-medium">{testimonial.duration}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonials Placeholder */}
      <section className="py-24 bg-sage-light/30">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Video Testimonials
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-muted-foreground">
              Coming soon - Watch our patients share their healing journeys in their own words.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className="aspect-video bg-muted rounded-2xl flex items-center justify-center"
              >
                <p className="text-muted-foreground">Video Coming Soon</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Write Your Own Success Story?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Join thousands of satisfied patients who have found healing through our 
            authentic Ayurvedic treatments.
          </p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent">
            <Link to="/contact">
              Book Your Consultation <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
