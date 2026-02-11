import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import drIlaPortrait from "@/assets/dr-ila-portrait.jpg";
import aboutClinic from "@/assets/about-clinic.jpg";

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="section-padding bg-card">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-medium text-sm tracking-widest uppercase mb-3">About</p>
              <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-6">
                Dr. Ila's Journey in Ayurveda
              </h1>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Dr. Ila is a renowned Ayurvedic physician with over 15 years of clinical experience. Graduating with honors in Ayurvedic Medicine and Surgery (BAMS), she pursued advanced training in Panchakarma therapies and herbal formulations.
                </p>
                <p>
                  Her approach combines the profound wisdom of ancient texts like Charaka Samhita and Sushruta Samhita with modern diagnostic methods, ensuring each patient receives personalized, effective treatment plans.
                </p>
                <p>
                  Dr. Ila believes that true healing addresses the root cause — not just symptoms. Through diet, lifestyle modifications, herbal remedies, and Panchakarma detox, she helps patients achieve lasting health transformations.
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "var(--shadow-elevated)" }}>
              <img src={drIlaPortrait} alt="Dr. Ila, Ayurvedic physician" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Clinic */}
      <section className="section-padding bg-background">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-2xl overflow-hidden" style={{ boxShadow: "var(--shadow-card)" }}>
              <img src={aboutClinic} alt="Dr. Ila's Ayurvedic clinic interior with herbal medicines" className="w-full h-auto object-cover" />
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-accent font-medium text-sm tracking-widest uppercase mb-3">Our Clinic</p>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
                A Sanctuary of Healing
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Our clinic is designed as a tranquil healing space where ancient Ayurvedic traditions come alive. From the herbal pharmacy to the therapy rooms, every detail is crafted to support your journey to wellness.
                </p>
                <p>
                  We use only the highest quality herbs and oils, sourced from trusted Ayurvedic farms across India, ensuring the purity and potency of every treatment.
                </p>
              </div>
              <div className="mt-8">
                <Link to="/contact">
                  <Button variant="default" size="lg">Visit Our Clinic</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
