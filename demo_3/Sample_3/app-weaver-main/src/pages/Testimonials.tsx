import Layout from "@/components/Layout";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";

const Testimonials = () => {
  return (
    <Layout>
      <section className="section-padding bg-card">
        <div className="container-narrow mx-auto text-center">
          <p className="text-accent font-medium text-sm tracking-widest uppercase mb-3">Testimonials</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-bold text-foreground mb-4">
            What Our Patients Say
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Real stories from real people who transformed their health with Ayurveda.
          </p>
        </div>
      </section>
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
};

export default Testimonials;
