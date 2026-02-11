import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const faqCategories = [
    {
        category: "General Ayurveda",
        questions: [
            { q: "What is Ayurveda?", a: "Ayurveda is a 5,000-year-old holistic healing system from India that focuses on balancing the mind, body, and spirit. It uses natural remedies, diet, lifestyle changes, and therapies to promote wellness and prevent disease." },
            { q: "How is Ayurveda different from modern medicine?", a: "Ayurveda treats the root cause of illness rather than just symptoms. It emphasizes prevention, personalized treatment based on your unique constitution (Prakriti), and uses natural herbs and therapies with minimal side effects." },
            { q: "Is Ayurveda scientifically proven?", a: "Many Ayurvedic principles and herbs have been validated by modern research. Studies have shown effectiveness in treating conditions like arthritis, diabetes, digestive disorders, and stress-related illnesses." },
        ]
    },
    {
        category: "Treatments & Therapies",
        questions: [
            { q: "What conditions does Ayurveda treat?", a: "Ayurveda effectively treats chronic disorders, lifestyle diseases like diabetes and obesity, skin conditions, neurological issues, digestive problems, joint disorders, respiratory conditions, hormonal imbalances, and stress-related ailments." },
            { q: "How long does a typical treatment take?", a: "Treatment duration varies based on the condition. Acute issues may resolve in 1-2 weeks, while chronic conditions typically require 3-6 months of consistent therapy for lasting results. Our doctors provide personalized timelines." },
            { q: "What is Panchakarma?", a: "Panchakarma is a comprehensive five-step detoxification and rejuvenation therapy. It includes Vamana (therapeutic vomiting), Virechana (purgation), Basti (medicated enema), Nasya (nasal therapy), and Raktamokshana (bloodletting) — each targeting different body systems to restore balance." },
            { q: "Are Ayurvedic treatments painful?", a: "Most Ayurvedic treatments are gentle and relaxing. Therapies like Abhyanga (oil massage), Shirodhara (oil pouring), and herbal steam baths are soothing. Some detox procedures may cause temporary discomfort, but our experienced therapists ensure your comfort throughout." },
        ]
    },
    {
        category: "Doshas & Constitution",
        questions: [
            { q: "What are doshas?", a: "Doshas are the three fundamental energies in Ayurveda: Vata (air/space), Pitta (fire/water), and Kapha (earth/water). They govern all physical and mental processes. Each person has a unique combination of these doshas." },
            { q: "How do I know my dosha type?", a: "You can take our online Dosha Quiz or consult with our Ayurvedic doctors for a comprehensive Prakriti (constitution) assessment. This involves analyzing your physical features, mental tendencies, digestion, sleep patterns, and lifestyle." },
            { q: "Can my dosha change over time?", a: "Your basic constitution (Prakriti) remains constant throughout life. However, your current state (Vikriti) can change due to diet, lifestyle, seasons, stress, and age. Ayurveda aims to bring your Vikriti back in balance with your Prakriti." },
        ]
    },
    {
        category: "Safety & Compatibility",
        questions: [
            { q: "Is Ayurvedic treatment safe alongside modern medicine?", a: "Yes, Ayurvedic treatments can complement modern medicine. Our doctors carefully evaluate your current medications and create a harmonized treatment plan. Always inform both your Ayurvedic and allopathic doctors about all treatments you're receiving." },
            { q: "Are there any side effects?", a: "Ayurvedic medicines, when prescribed correctly, have minimal side effects. Some herbs may cause mild digestive changes initially as your body adjusts. Our doctors monitor your progress and adjust treatments as needed." },
            { q: "Can pregnant women take Ayurvedic treatment?", a: "Yes, Ayurveda offers safe prenatal and postnatal care. However, certain herbs and therapies are contraindicated during pregnancy. Always consult our doctors before starting any treatment during pregnancy or breastfeeding." },
        ]
    },
    {
        category: "Consultations & Services",
        questions: [
            { q: "Do you offer online consultations?", a: "Yes, we provide online consultations for patients across India and internationally. Contact us via phone or WhatsApp to schedule a virtual appointment with our doctors. We can prescribe medicines and create treatment plans remotely." },
            { q: "What should I bring to my first consultation?", a: "Bring any recent medical reports, list of current medications, and details about your health concerns. For online consultations, have this information ready digitally. Our doctors will conduct a thorough assessment." },
            { q: "How much does a consultation cost?", a: "Consultation fees vary based on the type of service. Please contact us directly for current pricing. We offer competitive rates and package deals for comprehensive treatments." },
            { q: "Do you provide follow-up support?", a: "Yes, we provide ongoing support throughout your treatment journey. Follow-up consultations help us monitor your progress and adjust treatments as needed. We're available via phone and WhatsApp for any questions." },
        ]
    },
];

const FAQ = () => {
    return (
        <Layout>
            <div className="min-h-screen bg-section">
                {/* Hero Section */}
                <section className="relative py-32 overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[200px]" />

                    <div className="container mx-auto px-4 max-w-4xl relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-center"
                        >
                            <p className="text-primary text-sm font-semibold tracking-wider uppercase mb-4">
                                Your Questions Answered
                            </p>
                            <h1 className="font-heading text-5xl md:text-6xl font-bold text-gradient-gold mb-6">
                                Frequently Asked Questions
                            </h1>
                            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
                                Find answers to common questions about Ayurveda, our treatments, and how we can help you achieve optimal health and wellness.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* FAQ Categories */}
                <section className="pb-28">
                    <div className="container mx-auto px-4 max-w-4xl">
                        {faqCategories.map((category, categoryIndex) => (
                            <motion.div
                                key={categoryIndex}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: categoryIndex * 0.1 }}
                                className="mb-16"
                            >
                                <h2 className="font-heading text-3xl font-bold text-foreground mb-8 glow-line">
                                    {category.category}
                                </h2>

                                <Accordion type="single" collapsible className="space-y-3">
                                    {category.questions.map((faq, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.05 }}
                                        >
                                            <AccordionItem
                                                value={`item-${categoryIndex}-${i}`}
                                                className="glass rounded-xl px-6 border-0 overflow-hidden hover-glow"
                                            >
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
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

                    <div className="container mx-auto px-4 max-w-3xl relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-strong rounded-2xl p-12 text-center shadow-elevated"
                        >
                            <h2 className="font-heading text-3xl font-bold text-gradient-gold mb-4">
                                Still Have Questions?
                            </h2>
                            <p className="text-muted-foreground mb-8 leading-relaxed">
                                Our experienced Ayurvedic doctors are here to help. Book a consultation to discuss your specific health concerns and treatment options.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 shadow-glow hover:shadow-neon"
                                >
                                    Book Consultation
                                </a>
                                <a
                                    href="https://wa.me/917016748704"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg glass border border-primary/20 text-foreground font-semibold hover:border-primary/40 transition-all duration-300"
                                >
                                    WhatsApp Us
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default FAQ;
