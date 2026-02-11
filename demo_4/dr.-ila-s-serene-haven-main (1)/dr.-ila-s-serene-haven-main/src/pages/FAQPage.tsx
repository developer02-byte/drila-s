import { Link } from "react-router-dom";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import leafPattern from "@/assets/leaf-pattern.jpg";

const faqs = [
  {
    category: "General",
    questions: [
      {
        q: "What is Ayurveda?",
        a: "Ayurveda is a 5,000-year-old system of natural healing that originated in India. It focuses on maintaining health through balance in body, mind, and spirit using diet, herbal remedies, yoga, massage, and lifestyle practices tailored to your unique constitution (dosha).",
      },
      {
        q: "How is Ayurvedic treatment different from modern medicine?",
        a: "While modern medicine often treats symptoms, Ayurveda addresses the root cause of illness. It takes a holistic approach, considering your physical, mental, and emotional state. Treatments are personalized based on your dosha and aim to restore balance rather than just suppress symptoms.",
      },
      {
        q: "Is Ayurvedic treatment safe?",
        a: "Yes, when administered by qualified practitioners, Ayurvedic treatments are generally very safe. We use only natural herbs and therapies with thousands of years of documented use. Our doctors carefully consider your medical history and any ongoing treatments before prescribing.",
      },
    ],
  },
  {
    category: "Treatments",
    questions: [
      {
        q: "What is Panchakarma?",
        a: "Panchakarma is a comprehensive detoxification and rejuvenation program consisting of five therapeutic procedures: Vamana (therapeutic vomiting), Virechana (purgation), Basti (medicated enema), Nasya (nasal administration), and Raktamokshana (bloodletting). These therapies cleanse the body of accumulated toxins.",
      },
      {
        q: "How long does treatment typically take?",
        a: "Treatment duration varies based on your condition. Simple conditions may show improvement in 2-4 weeks, while chronic diseases like skin disorders or arthritis may require 2-3 months or longer. Panchakarma programs typically run 7-21 days.",
      },
      {
        q: "Can Ayurveda help with chronic conditions?",
        a: "Yes, Ayurveda is particularly effective for chronic conditions that have limited options in modern medicine. We have excellent results with skin disorders (psoriasis, eczema), joint problems (arthritis), hormonal issues (PCOD/PCOS), metabolic disorders, and more.",
      },
      {
        q: "Do I need to stop my current medications?",
        a: "Not necessarily. Ayurvedic treatments can often complement your existing medications. Our doctors will review your current prescriptions and advise accordingly. Never stop prescribed medications without consulting your primary physician.",
      },
    ],
  },
  {
    category: "Consultation & Cost",
    questions: [
      {
        q: "How do I book a consultation?",
        a: "You can book a consultation by calling us at +91 7016748704, emailing drshree4u@gmail.com, or using our online contact form. We also offer video consultations for patients who cannot visit in person.",
      },
      {
        q: "What happens during the first consultation?",
        a: "Your first consultation includes a detailed discussion of your medical history, lifestyle, and current symptoms. Our doctor will perform traditional diagnostic methods including pulse diagnosis (Nadi Pariksha) to determine your dosha and create a personalized treatment plan.",
      },
      {
        q: "Do you treat international patients?",
        a: "Yes, we welcome patients from around the world. We offer online consultations for initial assessment and can ship medicines internationally. For treatments requiring physical presence, we can help coordinate your visit.",
      },
      {
        q: "What are the payment options?",
        a: "We accept cash, credit/debit cards, and UPI payments. Treatment costs vary based on your condition and required therapies. We provide transparent pricing after your initial consultation.",
      },
    ],
  },
  {
    category: "Diet & Lifestyle",
    questions: [
      {
        q: "Will I need to follow a special diet?",
        a: "Diet is a crucial part of Ayurvedic healing. Based on your dosha and condition, we'll recommend specific foods to favor and avoid. Don't worry—the changes are gradual and sustainable, not extreme restrictions.",
      },
      {
        q: "Can I continue my normal activities during treatment?",
        a: "For most treatments, yes. However, during intensive Panchakarma, we recommend taking time off to rest and allow your body to heal. We'll guide you on activity levels appropriate for your specific treatment.",
      },
    ],
  },
];

export function FAQPage() {
  const [openIndex, setOpenIndex] = useState<string | null>("General-0");

  const toggleQuestion = (key: string) => {
    setOpenIndex(openIndex === key ? null : key);
  };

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
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">FAQs</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Frequently Asked <span className="text-gradient-gold">Questions</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Find answers to common questions about Ayurveda, our treatments, 
              and what to expect during your healing journey.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24">
        <div className="container max-w-4xl">
          <div className="space-y-12">
            {faqs.map((category) => (
              <div key={category.category}>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-6 pb-2 border-b border-border">
                  {category.category}
                </h2>
                
                <div className="space-y-4">
                  {category.questions.map((faq, index) => {
                    const key = `${category.category}-${index}`;
                    const isOpen = openIndex === key;
                    
                    return (
                      <div 
                        key={index}
                        className="bg-card rounded-xl border border-border overflow-hidden"
                      >
                        <button
                          onClick={() => toggleQuestion(key)}
                          className="w-full flex items-center justify-between p-6 text-left hover:bg-muted/50 transition-colors"
                        >
                          <span className="font-medium text-foreground pr-4">{faq.q}</span>
                          <span className="flex-shrink-0">
                            {isOpen ? (
                              <Minus className="w-5 h-5 text-primary" />
                            ) : (
                              <Plus className="w-5 h-5 text-primary" />
                            )}
                          </span>
                        </button>
                        
                        <div 
                          className={`overflow-hidden transition-all duration-300 ${
                            isOpen ? 'max-h-96' : 'max-h-0'
                          }`}
                        >
                          <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                            {faq.a}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-24 bg-cream">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Can't find what you're looking for? We're here to help. 
            Reach out to us and we'll be happy to answer your questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
              <Link to="/contact">
                Contact Us <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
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
