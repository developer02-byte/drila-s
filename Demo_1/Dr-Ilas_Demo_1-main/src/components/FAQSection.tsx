import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
  { q: "What conditions does Ayurveda treat?", a: "Ayurveda effectively treats chronic disorders, lifestyle diseases like diabetes and obesity, skin conditions, neurological issues, digestive problems, and joint disorders. Our approach addresses the root cause rather than just symptoms." },
  { q: "How long does a typical treatment take?", a: "Treatment duration varies based on the condition. Acute issues may resolve in 1-2 weeks, while chronic conditions typically require 3-6 months of consistent therapy for lasting results." },
  { q: "Is Ayurvedic treatment safe alongside modern medicine?", a: "Yes, Ayurvedic treatments can complement modern medicine. Our doctors carefully evaluate your current medications and create a harmonized treatment plan. Always inform both your Ayurvedic and allopathic doctors." },
  { q: "What is Panchakarma?", a: "Panchakarma is a comprehensive five-step detoxification and rejuvenation therapy. It includes Vamana, Virechana, Basti, Nasya, and Raktamokshana — each targeting different body systems to restore balance." },
  { q: "Do you offer online consultations?", a: "Yes, we provide online consultations for patients across India and internationally. Contact us via phone or WhatsApp to schedule a virtual appointment with our doctors." },
];

const FAQSection = () => {
  return (
    <section className="py-28 bg-section relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-[150px]" />

      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <SectionHeading
          label="Common Questions"
          title="Frequently Asked"
        />

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <AccordionItem value={`item-${i}`} className="glass rounded-xl px-6 border-0 overflow-hidden hover-glow">
                <AccordionTrigger className="font-heading text-base font-semibold text-foreground hover:no-underline hover:text-primary transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
