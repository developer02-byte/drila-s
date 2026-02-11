import { Link } from "react-router-dom";
import { ArrowRight, Wind, Flame, Droplets } from "lucide-react";
import { Button } from "@/components/ui/button";
import doshaImage from "@/assets/doshas-concept.jpg";
import leafPattern from "@/assets/leaf-pattern.jpg";

const doshas = [
  {
    name: "Vata",
    element: "Air + Space",
    icon: Wind,
    color: "from-blue-400 to-purple-500",
    bgColor: "bg-blue-50",
    textColor: "text-blue-700",
    qualities: ["Light", "Cold", "Dry", "Mobile", "Subtle"],
    physicalTraits: [
      "Thin, light frame",
      "Dry skin and hair",
      "Cold hands and feet",
      "Light, restless sleep",
      "Quick movements",
    ],
    mentalTraits: [
      "Creative and imaginative",
      "Quick to learn, quick to forget",
      "Enthusiastic and vivacious",
      "Prone to worry and anxiety",
      "Changeable moods",
    ],
    imbalanceSigns: [
      "Anxiety and restlessness",
      "Constipation and bloating",
      "Dry skin and joints",
      "Insomnia",
      "Weight loss",
    ],
    balanceTips: [
      "Follow a regular routine",
      "Stay warm and avoid cold",
      "Eat warm, moist, grounding foods",
      "Get adequate rest",
      "Practice gentle yoga and meditation",
    ],
  },
  {
    name: "Pitta",
    element: "Fire + Water",
    icon: Flame,
    color: "from-orange-400 to-red-500",
    bgColor: "bg-orange-50",
    textColor: "text-orange-700",
    qualities: ["Hot", "Sharp", "Light", "Liquid", "Oily"],
    physicalTraits: [
      "Medium build, muscular",
      "Warm body temperature",
      "Strong appetite and digestion",
      "Soft, oily skin prone to rashes",
      "Precise movements",
    ],
    mentalTraits: [
      "Sharp intellect",
      "Strong memory",
      "Natural leaders",
      "Goal-oriented and competitive",
      "Can be critical and perfectionist",
    ],
    imbalanceSigns: [
      "Anger and irritability",
      "Inflammation and skin issues",
      "Acid reflux and heartburn",
      "Excessive body heat",
      "Perfectionism and criticism",
    ],
    balanceTips: [
      "Stay cool, avoid excess heat",
      "Eat cooling, less spicy foods",
      "Avoid excessive competition",
      "Practice calming activities",
      "Take time for leisure",
    ],
  },
  {
    name: "Kapha",
    element: "Earth + Water",
    icon: Droplets,
    color: "from-green-400 to-teal-500",
    bgColor: "bg-green-50",
    textColor: "text-green-700",
    qualities: ["Heavy", "Slow", "Cool", "Oily", "Stable"],
    physicalTraits: [
      "Large, sturdy frame",
      "Smooth, thick skin",
      "Strong stamina",
      "Slow metabolism",
      "Deep, sound sleep",
    ],
    mentalTraits: [
      "Calm and grounded",
      "Slow to learn, never forgets",
      "Loyal and supportive",
      "Patient and steady",
      "Can be resistant to change",
    ],
    imbalanceSigns: [
      "Weight gain and sluggishness",
      "Congestion and mucus",
      "Depression and lethargy",
      "Attachment and possessiveness",
      "Oversleeping",
    ],
    balanceTips: [
      "Stay active and exercise regularly",
      "Eat light, warm, spicy foods",
      "Embrace change and new experiences",
      "Wake early and avoid daytime naps",
      "Stay mentally stimulated",
    ],
  },
];

export function IdentifyDoshaPage() {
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
            <p className="text-primary font-medium mb-4 tracking-wider uppercase">Ayurvedic Constitution</p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6">
              Identify Your <span className="text-gradient-gold">Dosha</span>
            </h1>
            <div className="divider-gold mb-6" />
            <p className="text-xl text-muted-foreground leading-relaxed">
              Understanding your unique mind-body constitution is the first step 
              toward personalized healing in Ayurveda.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <img 
              src={doshaImage} 
              alt="Three Doshas - Vata, Pitta, Kapha"
              className="rounded-3xl shadow-elevated mx-auto mb-8 max-h-[300px] object-cover"
            />
          </div>
          
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="leading-relaxed mb-6">
              In Ayurveda, every person has a unique combination of three fundamental 
              energies or "doshas": <strong className="text-foreground">Vata</strong>, 
              <strong className="text-foreground"> Pitta</strong>, and 
              <strong className="text-foreground"> Kapha</strong>. These doshas govern 
              all biological, psychological, and physiological functions of the body and mind.
            </p>
            <p className="leading-relaxed">
              Your unique combination, determined at conception, is called your 
              <strong className="text-foreground"> Prakriti</strong> (constitution). 
              While you have all three doshas, usually one or two are dominant. 
              Understanding your prakriti helps in choosing the right diet, lifestyle, 
              and treatments for optimal health.
            </p>
          </div>
        </div>
      </section>

      {/* Doshas Detailed */}
      <section className="py-24 bg-cream">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              The Three Doshas
            </h2>
            <div className="divider-gold" />
          </div>
          
          <div className="space-y-16">
            {doshas.map((dosha, index) => (
              <div 
                key={dosha.name}
                className={`grid lg:grid-cols-2 gap-12 items-start ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className={`${dosha.bgColor} rounded-3xl p-8`}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${dosha.color} flex items-center justify-center`}>
                        <dosha.icon className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <div>
                        <h3 className="font-heading text-3xl font-bold text-foreground">
                          {dosha.name}
                        </h3>
                        <p className={`${dosha.textColor} font-medium`}>{dosha.element}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {dosha.qualities.map((quality) => (
                        <span 
                          key={quality}
                          className={`px-3 py-1 ${dosha.bgColor} border ${dosha.textColor} text-sm rounded-full`}
                        >
                          {quality}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div>
                    <h4 className="font-heading text-xl font-semibold text-foreground mb-3">
                      Physical Characteristics
                    </h4>
                    <ul className="space-y-2">
                      {dosha.physicalTraits.map((trait) => (
                        <li key={trait} className="flex items-start gap-2 text-muted-foreground">
                          <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {trait}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-heading text-xl font-semibold text-foreground mb-3">
                      Mental & Emotional Traits
                    </h4>
                    <ul className="space-y-2">
                      {dosha.mentalTraits.map((trait) => (
                        <li key={trait} className="flex items-start gap-2 text-muted-foreground">
                          <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                          {trait}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-destructive/10 rounded-xl p-4">
                      <h4 className="font-heading text-lg font-semibold text-destructive mb-2">
                        Signs of Imbalance
                      </h4>
                      <ul className="space-y-1 text-sm">
                        {dosha.imbalanceSigns.map((sign) => (
                          <li key={sign} className="text-muted-foreground">• {sign}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="bg-sage-light rounded-xl p-4">
                      <h4 className="font-heading text-lg font-semibold text-sage-dark mb-2">
                        Tips for Balance
                      </h4>
                      <ul className="space-y-1 text-sm">
                        {dosha.balanceTips.map((tip) => (
                          <li key={tip} className="text-muted-foreground">• {tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="py-24">
        <div className="container">
          <div className="bg-gradient-to-br from-gold-light to-cream rounded-3xl p-12 text-center">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-6">
              Discover Your Dosha Type
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              While this overview helps you understand the doshas, the most accurate 
              way to determine your constitution is through a consultation with our 
              Ayurvedic doctors, including traditional pulse diagnosis (Nadi Pariksha).
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link to="/contact">
                  Get Professional Assessment <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Link to="/know-your-body">
                  Learn More About Your Body
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
