import { motion } from "framer-motion";
import { Heart, Wind, Flame, Droplet, Leaf, Activity } from "lucide-react";

const doshas = [
    {
        name: "Vata Dosha",
        icon: Wind,
        element: "Air + Space",
        characteristics: "Movement, creativity, communication",
        description: "Vata governs all movement in the body and mind. When balanced, it promotes creativity and vitality. Imbalance may lead to anxiety, dry skin, and digestive issues.",
        balancingTips: ["Warm, nourishing foods", "Regular routine", "Oil massage", "Adequate rest"],
        color: "from-blue-500/20 to-purple-500/20"
    },
    {
        name: "Pitta Dosha",
        icon: Flame,
        element: "Fire + Water",
        characteristics: "Transformation, intelligence, metabolism",
        description: "Pitta controls digestion, metabolism, and energy production. Balanced Pitta brings intelligence and courage. Excess Pitta may cause inflammation, anger, and skin rashes.",
        balancingTips: ["Cooling foods", "Avoid excessive heat", "Moderate exercise", "Calm environment"],
        color: "from-red-500/20 to-orange-500/20"
    },
    {
        name: "Kapha Dosha",
        icon: Droplet,
        element: "Water + Earth",
        characteristics: "Structure, stability, lubrication",
        description: "Kapha provides structure and lubrication to the body. In balance, it creates strength and immunity. Imbalance leads to weight gain, congestion, and lethargy.",
        balancingTips: ["Light, warm foods", "Regular exercise", "Avoid oversleeping", "Stimulating activities"],
        color: "from-green-500/20 to-teal-500/20"
    }
];

const commonDiseases = [
    {
        name: "Digestive Disorders",
        dosha: "Primarily Pitta",
        symptoms: "Acidity, bloating, irregular bowel movements",
        approach: "Cooling herbs, dietary modifications, stress management"
    },
    {
        name: "Respiratory Issues",
        dosha: "Primarily Kapha",
        symptoms: "Congestion, cough, asthma, allergies",
        approach: "Expectorant herbs, steam therapy, breathing exercises"
    },
    {
        name: "Joint & Muscle Pain",
        dosha: "Primarily Vata",
        symptoms: "Stiffness, pain, reduced mobility",
        approach: "Oil massage, warm therapies, anti-inflammatory herbs"
    },
    {
        name: "Skin Conditions",
        dosha: "All Doshas",
        symptoms: "Acne, eczema, psoriasis, pigmentation",
        approach: "Blood purification, topical treatments, dietary changes"
    },
    {
        name: "Stress & Anxiety",
        dosha: "Primarily Vata",
        symptoms: "Restlessness, insomnia, mental fatigue",
        approach: "Calming herbs, meditation, oil massage, routine"
    },
    {
        name: "Metabolic Disorders",
        dosha: "Primarily Kapha",
        symptoms: "Weight gain, diabetes, high cholesterol",
        approach: "Metabolism-boosting herbs, exercise, dietary control"
    }
];

export default function KnowYourDosha() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-16 gradient-warm">
                <div className="container-custom">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
                        <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">Ayurvedic Constitution</p>
                        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
                            Know Your Dosha (Disease)
                        </h1>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Understanding your unique constitution (Prakriti) and imbalances (Vikriti) is the foundation of Ayurvedic healing. Discover how the three doshas influence your health and well-being.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Three Doshas */}
            <section className="section-padding bg-background">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
                            The Three Doshas
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Vata, Pitta, and Kapha are the three fundamental energies that govern all physical and mental processes.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {doshas.map((dosha, i) => (
                            <motion.div
                                key={dosha.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover-lift"
                            >
                                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${dosha.color} flex items-center justify-center mb-4`}>
                                    <dosha.icon className="h-8 w-8 text-primary" />
                                </div>
                                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{dosha.name}</h3>
                                <p className="text-sm text-primary font-medium mb-3">{dosha.element}</p>
                                <p className="text-sm text-muted-foreground italic mb-4">{dosha.characteristics}</p>
                                <p className="text-sm text-foreground/90 leading-relaxed mb-4">{dosha.description}</p>
                                <div className="border-t border-border/50 pt-4">
                                    <p className="text-xs font-semibold text-foreground mb-2">Balancing Tips:</p>
                                    <ul className="space-y-1">
                                        {dosha.balancingTips.map((tip, idx) => (
                                            <li key={idx} className="text-xs text-muted-foreground flex items-start gap-2">
                                                <Leaf className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                                                <span>{tip}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Common Diseases */}
            <section className="section-padding gradient-warm">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4">
                            Common Health Conditions & Ayurvedic Approach
                        </h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Ayurveda addresses the root cause of disease by balancing the doshas through personalized treatments.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {commonDiseases.map((disease, i) => (
                            <motion.div
                                key={disease.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                className="bg-white rounded-xl p-6 shadow-card border border-border/50 hover-lift"
                            >
                                <div className="flex items-start gap-3 mb-3">
                                    <Activity className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="font-serif text-lg font-bold text-foreground mb-1">{disease.name}</h3>
                                        <p className="text-xs text-primary font-medium">{disease.dosha}</p>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-xs font-semibold text-foreground/80 mb-1">Common Symptoms:</p>
                                        <p className="text-sm text-muted-foreground">{disease.symptoms}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-foreground/80 mb-1">Ayurvedic Approach:</p>
                                        <p className="text-sm text-muted-foreground">{disease.approach}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-background">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto text-center bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 sm:p-12 border border-border/50"
                    >
                        <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                        <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
                            Discover Your Unique Constitution
                        </h2>
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                            Book a personalized consultation to understand your dosha, identify imbalances, and receive a customized treatment plan for optimal health.
                        </p>
                        <a
                            href="https://wa.me/917016748704?text=I%20would%20like%20to%20know%20my%20dosha%20and%20book%20a%20consultation"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block px-8 py-3 rounded-full gradient-gold text-white font-semibold hover-lift shadow-md"
                        >
                            Book Dosha Consultation
                        </a>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
