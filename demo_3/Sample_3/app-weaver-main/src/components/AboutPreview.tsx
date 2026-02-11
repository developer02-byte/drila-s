import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import drIlaPortrait from "@/assets/dr-ila-portrait.jpg";

const AboutPreview = () => {
  return (
    <section className="section-padding" style={{ background: "var(--gradient-warm)" }}>
      <div className="container-narrow mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden" style={{ boxShadow: "var(--shadow-elevated)" }}>
              <img
                src={drIlaPortrait}
                alt="Dr. Ila, Ayurvedic physician and wellness expert"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-full -z-10 animate-float" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-primary/20 rounded-full -z-10 animate-float" style={{ animationDelay: "3s" }} />
          </div>

          {/* Content */}
          <div>
            <p className="text-accent font-medium text-sm tracking-widest uppercase mb-3">
              Meet Your Doctor
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground mb-6">
              Dr. Ila — Rooted in Tradition, Driven by Results
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                With over 15 years of experience in Ayurvedic medicine, Dr. Ila has helped thousands of patients find natural, lasting solutions for their health concerns.
              </p>
              <p>
                Specializing in Panchakarma therapies, herbal formulations, and personalized wellness plans, Dr. Ila combines ancient Ayurvedic wisdom with a modern, patient-centered approach.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-6">
              {[
                { number: "15+", label: "Years Experience" },
                { number: "5000+", label: "Patients Treated" },
                { number: "100%", label: "Natural Remedies" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-serif font-bold text-primary">{stat.number}</div>
                  <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/about">
                <Button variant="default" size="lg">Learn More About Dr. Ila</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
