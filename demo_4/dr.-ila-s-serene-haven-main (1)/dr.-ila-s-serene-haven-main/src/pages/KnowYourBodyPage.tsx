import { Link } from "react-router-dom";
import { ArrowRight, Brain, Heart, Zap, Shield, Leaf, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import herbsImage from "@/assets/herbs-collection.jpg";
import leafPattern from "@/assets/leaf-pattern.jpg";

const bodyWisdom = [
  {
    icon: Brain,
    title: "Mind-Body Connection",
    description: "In Ayurveda, the mind and body are inseparably connected. Your thoughts and emotions directly affect your physical health, and vice versa. This is why Ayurvedic treatment always addresses both mental and physical aspects.",
  },
  {
    icon: Heart,
    title: "The Five Elements",
    description: "Everything in the universe, including your body, is made of five elements: Earth, Water, Fire, Air, and Space. These elements combine to form the three doshas that govern all bodily functions.",
  },
  {
    icon: Zap,
    title: "Agni - Digestive Fire",
    description: "Agni is your digestive fire, responsible for transforming food into energy and nutrients. Strong agni means good digestion, clear mind, and robust immunity. Weak agni leads to toxin accumulation (Ama) and disease.",
  },
  {
    icon: Shield,
    title: "Ojas - Vital Essence",
    description: "Ojas is the refined essence of all bodily tissues, representing immunity, vitality, and inner glow. It's produced through proper digestion, healthy lifestyle, and positive emotions.",
  },
  {
    icon: Leaf,
    title: "The Seven Dhatus",
    description: "Your body is composed of seven tissue layers (Dhatus): Plasma, Blood, Muscle, Fat, Bone, Marrow, and Reproductive tissue. Each nourishes the next, and imbalances cascade through the system.",
  },
  {
    icon: Sun,
    title: "Daily & Seasonal Rhythms",
    description: "Your body follows natural cycles aligned with the sun, moon, and seasons. Living in harmony with these rhythms—sleeping, eating, and activities at appropriate times—maintains health naturally.",
  },
];

const symptoms = {
  physical: [
    { symptom: "Digestive Issues", implication: "Weak agni or dosha imbalance affecting the GI tract" },
    { symptom: "Skin Problems", implication: "Blood toxicity or pitta aggravation" },
    { symptom: "Joint Pain", implication: "Vata imbalance or accumulated toxins in joints" },
    { symptom: "Weight Changes", implication: "Metabolic imbalance, often kapha or vata related" },
    { symptom: "Fatigue", implication: "Low ojas, weak agni, or accumulated ama" },
  ],
  mental: [
    { symptom: "Anxiety", implication: "Vata imbalance, disturbed prana" },
    { symptom: "Anger/Irritability", implication: "Pitta aggravation" },
    { symptom: "Depression", implication: "Kapha imbalance or low ojas" },
    { symptom: "Poor Concentration", implication: "Vata disturbance affecting mind" },
    { symptom: "Sleep Issues", implication: "Vata imbalance or disturbed natural rhythms" },
  ],
};

export function KnowYourBodyPage() {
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
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Ayurvedic Wisdom</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Know Your <span className="text-gradient-gold">Body</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Understand how your body works according to Ayurvedic principles 
              and learn to read the signs it gives you.
            </p>
          </div>
        </div>
      </section>

      {/* Body Wisdom Section */}
      <section className="py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ayurvedic Body Wisdom
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-muted-foreground">
              Key concepts that help you understand your body's innate intelligence
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {bodyWisdom.map((item, index) => (
              <div key={index} className="card-ayurveda p-8">
                <div className="w-14 h-14 bg-gold-light rounded-2xl flex items-center justify-center mb-6">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Understanding Symptoms */}
      <section className="py-24 bg-cream">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Understanding Your Symptoms
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-muted-foreground">
              In Ayurveda, symptoms are messages from your body. Here's what common symptoms may indicate.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-6 flex items-center gap-3">
                <Heart className="w-6 h-6 text-primary" />
                Physical Symptoms
              </h3>
              <div className="space-y-4">
                {symptoms.physical.map((item, index) => (
                  <div key={index} className="bg-card p-4 rounded-xl border border-border">
                    <p className="font-medium text-foreground mb-1">{item.symptom}</p>
                    <p className="text-sm text-muted-foreground">{item.implication}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-6 flex items-center gap-3">
                <Brain className="w-6 h-6 text-primary" />
                Mental & Emotional Symptoms
              </h3>
              <div className="space-y-4">
                {symptoms.mental.map((item, index) => (
                  <div key={index} className="bg-card p-4 rounded-xl border border-border">
                    <p className="font-medium text-foreground mb-1">{item.symptom}</p>
                    <p className="text-sm text-muted-foreground">{item.implication}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Assessment Tips */}
      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={herbsImage}
                alt="Ayurvedic assessment"
                className="rounded-3xl shadow-elevated w-full"
              />
            </div>
            
            <div className="space-y-6">
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground">
                Daily Self-Assessment
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Ayurveda teaches us to be our own first observers. Here are simple ways 
                to check in with your body daily:
              </p>
              
              <div className="space-y-4">
                {[
                  { title: "Tongue Examination", desc: "Check your tongue in the morning. A coated tongue indicates toxin accumulation." },
                  { title: "Stool Observation", desc: "Healthy elimination should be regular, formed, and comfortable." },
                  { title: "Energy Levels", desc: "Note when you feel energetic vs fatigued throughout the day." },
                  { title: "Sleep Quality", desc: "Observe how easily you fall asleep and how rested you feel on waking." },
                  { title: "Skin & Eyes", desc: "Clear skin and bright eyes indicate good health; dullness suggests imbalance." },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <span className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready for a Professional Assessment?
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10">
            While self-awareness is valuable, our doctors can provide deep insights 
            through traditional diagnostic methods including pulse diagnosis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-accent">
              <Link to="/contact">
                Book Consultation <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/identify-dosha">
                Identify Your Dosha
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
