import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "What conditions can Ayurveda treat?",
    answer: "Ayurveda is effective for a wide range of conditions including chronic skin disorders (eczema, psoriasis), allergic disorders, joint pain (arthritis, sciatica), obesity, metabolic disorders (PCOD/PCOS), digestive issues, stress-related conditions, hair loss, and infertility. Our treatments address the root cause, not just symptoms."
  },
  {
    question: "What is Panchakarma and how does it work?",
    answer: "Panchakarma is Ayurveda's five-fold detoxification therapy consisting of Vamana (therapeutic emesis), Virechana (purgation), Basti (medicated enema), Nasya (nasal therapy), and Raktamokshana (bloodletting). It deeply cleanses accumulated toxins from the body and restores balance to the doshas."
  },
  {
    question: "How does the Medarog weight-loss program work?",
    answer: "Our Medarog program is a comprehensive 28-day weight management plan. Patients typically lose 8-10 kg and 4-7 inches. The program combines specialized Ayurvedic treatments, detoxification, customized diet planning, herbal supplements, and lifestyle modifications."
  },
  {
    question: "Is Shirodhara safe? What are its benefits?",
    answer: "Shirodhara is completely safe when performed by qualified practitioners. Warm medicated oil is gently poured on the forehead in a continuous stream. It deeply calms the nervous system and is highly effective for insomnia, anxiety, migraines, stress, and neurological conditions."
  },
  {
    question: "How long does a typical treatment course last?",
    answer: "Treatment duration varies by condition. Acute conditions may improve in 1-2 weeks, while chronic conditions typically require 4-8 weeks. Panchakarma detox programs are usually 7-21 days. During your first consultation, we'll provide a personalized treatment timeline."
  },
  {
    question: "Do you treat PCOD/PCOS with Ayurveda?",
    answer: "Yes, we have a specialized infertility and hormonal health clinic. Ayurveda treats PCOD/PCOS through a combination of Panchakarma detox, herbal medicines, dietary modifications, and lifestyle changes. Many patients see significant improvement in hormonal balance and symptoms."
  },
  {
    question: "What are your clinic locations and timings?",
    answer: "We have three clinics in Ahmedabad: Satellite (7621001047), Maninagar (9377164014), and Ashram Road (079-26576896). All clinics are open Monday to Saturday, 9:00 AM to 7:00 PM. Sunday and public holidays are closed."
  },
  {
    question: "Can I use your Ayurvedic products at home?",
    answer: "Yes! We offer a range of Ayurvedic hair care and skin care products including hair colors, serums, shampoos, face creams, and sunscreen. All products are made with pure herbal ingredients. You can enquire about products via WhatsApp or contact us directly."
  },
  {
    question: "How do I book an appointment?",
    answer: "You can book an appointment by calling any of our clinics directly, sending a WhatsApp message to +91 7016748704, emailing drshree4u@gmail.com, or using the contact form on our website. We recommend booking in advance for Panchakarma treatments."
  },
];

export default function FAQ() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 gradient-warm">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">FAQ</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground text-lg">
              Find answers to common questions about our Ayurvedic treatments, products, and services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <AccordionItem
                  value={`faq-${i}`}
                  className="bg-card rounded-xl border border-border/50 shadow-card px-6 overflow-hidden"
                >
                  <AccordionTrigger className="text-left font-serif font-semibold text-foreground hover:text-primary py-5 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full gradient-gold text-primary-foreground font-medium shadow-gold hover-lift"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
