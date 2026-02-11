import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import herbsImage from "@/assets/herbs-collection.jpg";
import treatmentImage from "@/assets/treatment-massage.jpg";
import doshaImage from "@/assets/doshas-concept.jpg";
import leafPattern from "@/assets/leaf-pattern.jpg";

const blogPosts = [
  {
    slug: "understanding-your-dosha",
    title: "Understanding Your Dosha: A Complete Guide",
    excerpt: "Learn about the three doshas—Vata, Pitta, and Kapha—and discover how understanding your constitution can transform your health.",
    image: doshaImage,
    category: "Ayurveda Basics",
    author: "Dr. Chirag Goradia",
    date: "January 15, 2024",
    readTime: "8 min read",
  },
  {
    slug: "ayurveda-for-skin-health",
    title: "Ayurvedic Approach to Skin Health",
    excerpt: "Discover how Ayurveda treats skin conditions like psoriasis, eczema, and acne from the root cause for lasting results.",
    image: herbsImage,
    category: "Skin Care",
    author: "Dr. Urvi Goradia",
    date: "January 10, 2024",
    readTime: "6 min read",
  },
  {
    slug: "benefits-of-panchakarma",
    title: "The Life-Changing Benefits of Panchakarma",
    excerpt: "Explore the ancient five-step detoxification process that can rejuvenate your body and restore balance to your life.",
    image: treatmentImage,
    category: "Treatments",
    author: "Dr. Chirag Goradia",
    date: "January 5, 2024",
    readTime: "10 min read",
  },
  {
    slug: "managing-pcod-naturally",
    title: "Managing PCOD/PCOS Naturally with Ayurveda",
    excerpt: "A comprehensive guide to treating hormonal imbalances through diet, lifestyle, and authentic Ayurvedic therapies.",
    image: herbsImage,
    category: "Women's Health",
    author: "Dr. Urvi Goradia",
    date: "December 28, 2023",
    readTime: "7 min read",
  },
  {
    slug: "ayurvedic-diet-principles",
    title: "Ayurvedic Diet Principles for Modern Life",
    excerpt: "Learn how to adapt ancient Ayurvedic dietary wisdom to your busy modern lifestyle for better digestion and energy.",
    image: doshaImage,
    category: "Diet & Nutrition",
    author: "Dr. Chirag Goradia",
    date: "December 20, 2023",
    readTime: "5 min read",
  },
  {
    slug: "joint-pain-arthritis-relief",
    title: "Natural Relief for Joint Pain and Arthritis",
    excerpt: "Discover effective Ayurvedic treatments for arthritis, back pain, and joint problems that address the root cause.",
    image: treatmentImage,
    category: "Pain Management",
    author: "Dr. Chirag Goradia",
    date: "December 15, 2023",
    readTime: "8 min read",
  },
];

export function BlogPage() {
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
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Our Blog</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Wellness <span className="text-gradient-gold">Insights</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Expert articles on Ayurveda, natural healing, and holistic wellness 
              from our experienced doctors.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="card-ayurveda group">
                <div className="aspect-[16/10] overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-sage-light text-sage-dark text-sm rounded-full">
                      {post.category}
                    </span>
                  </div>
                  
                  <h2 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                    <span className="text-primary font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              Load More Articles
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-cream">
        <div className="container max-w-2xl text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            Stay Updated
          </h2>
          <p className="text-muted-foreground mb-8">
            Subscribe to our newsletter for weekly health tips, Ayurvedic wisdom, 
            and exclusive content from our doctors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <input 
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
            <Button className="bg-primary hover:bg-primary/90">
              Subscribe
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Have Questions About Your Health?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            Our articles are informative, but nothing beats a personalized consultation. 
            Let our doctors assess your unique needs.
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
