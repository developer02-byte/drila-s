import { motion } from "framer-motion";
import { Award, Heart, TrendingUp, Users, Star, Quote } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

// Sample portfolio/success stories data
const successStories = [
    {
        id: 1,
        title: "Chronic Joint Pain Relief",
        category: "Arthritis Treatment",
        description: "52-year-old patient achieved 80% pain reduction through Panchakarma and customized herbal therapy after 3 months of treatment.",
        results: ["Pain reduced from 8/10 to 2/10", "Improved mobility", "Reduced medication dependency"],
        icon: Heart,
    },
    {
        id: 2,
        title: "Diabetes Management Success",
        category: "Metabolic Disorders",
        description: "45-year-old with Type 2 Diabetes achieved stable blood sugar levels through Ayurvedic diet, herbs, and lifestyle modifications.",
        results: ["HbA1c reduced from 8.5% to 6.2%", "Weight loss of 12 kg", "Better energy levels"],
        icon: TrendingUp,
    },
    {
        id: 3,
        title: "Skin Condition Transformation",
        category: "Dermatology",
        description: "28-year-old with chronic eczema experienced complete clearance after 4 months of Ayurvedic blood purification and topical treatments.",
        results: ["95% skin clearance", "No steroid use", "Improved confidence"],
        icon: Star,
    },
    {
        id: 4,
        title: "Digestive Health Restored",
        category: "Gastroenterology",
        description: "38-year-old with IBS found relief through personalized diet plan, herbal formulations, and stress management techniques.",
        results: ["Symptom-free for 6 months", "Improved gut health", "Better quality of life"],
        icon: Award,
    },
    {
        id: 5,
        title: "Stress & Anxiety Relief",
        category: "Mental Wellness",
        description: "Corporate professional overcame chronic stress and anxiety through Shirodhara therapy, meditation, and Ayurvedic counseling.",
        results: ["Anxiety reduced by 70%", "Better sleep quality", "Improved work performance"],
        icon: Heart,
    },
    {
        id: 6,
        title: "Respiratory Health Improvement",
        category: "Pulmonology",
        description: "55-year-old with chronic asthma reduced inhaler dependency by 60% through Ayurvedic respiratory therapies and herbs.",
        results: ["Fewer asthma attacks", "Improved lung capacity", "Enhanced quality of life"],
        icon: TrendingUp,
    },
];

const testimonials = [
    {
        name: "Rajesh Kumar",
        condition: "Arthritis",
        quote: "After years of pain and limited mobility, Dr. Ila's Ayurvedic treatment gave me my life back. I can now play with my grandchildren without discomfort.",
        rating: 5,
    },
    {
        name: "Priya Sharma",
        condition: "PCOS",
        quote: "The holistic approach to treating my PCOS was life-changing. Not only did my symptoms improve, but I feel healthier and more balanced overall.",
        rating: 5,
    },
    {
        name: "Amit Patel",
        condition: "Diabetes",
        quote: "I was skeptical at first, but the results speak for themselves. My blood sugar is under control, and I've lost weight naturally without crash diets.",
        rating: 5,
    },
];

const Portfolio = () => {
    return (
        <Layout>
            <div className="min-h-screen bg-section">
                {/* Hero Section */}
                <section className="relative py-32 overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[200px]" />

                    <div className="container mx-auto px-4 max-w-6xl relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-center"
                        >
                            <p className="text-primary text-sm font-semibold tracking-wider uppercase mb-4">
                                Real Results, Real People
                            </p>
                            <h1 className="font-heading text-5xl md:text-6xl font-bold text-gradient-gold mb-6">
                                Success Stories
                            </h1>
                            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
                                Discover how our patients have transformed their health and lives through authentic Ayurvedic healing and personalized care.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="pb-20">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {[
                                { label: "Patients Treated", value: "5000+", icon: Users },
                                { label: "Success Rate", value: "92%", icon: TrendingUp },
                                { label: "Years Experience", value: "50+", icon: Award },
                                { label: "5-Star Reviews", value: "500+", icon: Star },
                            ].map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass rounded-2xl p-6 text-center hover-glow"
                                >
                                    <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                                    <div className="font-heading text-3xl font-bold text-gradient-gold mb-1">
                                        {stat.value}
                                    </div>
                                    <div className="text-muted-foreground text-sm">
                                        {stat.label}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Success Stories Grid */}
                <section className="pb-28">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <SectionHeading
                            label="Case Studies"
                            title="Healing Journeys"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {successStories.map((story, index) => (
                                <motion.div
                                    key={story.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass rounded-2xl p-6 hover-lift group"
                                >
                                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                                        <story.icon className="w-7 h-7 text-primary" />
                                    </div>

                                    <div className="mb-3">
                                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary">
                                            {story.category}
                                        </span>
                                    </div>

                                    <h3 className="font-heading text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                        {story.title}
                                    </h3>

                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                        {story.description}
                                    </p>

                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold text-foreground uppercase tracking-wide">
                                            Key Results:
                                        </p>
                                        <ul className="space-y-1">
                                            {story.results.map((result, i) => (
                                                <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                                                    <span className="text-primary mt-1">✓</span>
                                                    <span>{result}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Patient Testimonials */}
                <section className="py-20 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

                    <div className="container mx-auto px-4 max-w-6xl relative z-10">
                        <SectionHeading
                            label="Patient Voices"
                            title="What Our Patients Say"
                        />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {testimonials.map((testimonial, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-strong rounded-2xl p-8 relative"
                                >
                                    <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />

                                    <div className="flex gap-1 mb-4">
                                        {[...Array(testimonial.rating)].map((_, i) => (
                                            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                                        ))}
                                    </div>

                                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
                                        "{testimonial.quote}"
                                    </p>

                                    <div>
                                        <p className="font-heading font-semibold text-foreground">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-xs text-muted-foreground">
                                            {testimonial.condition} Patient
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="pb-28">
                    <div className="container mx-auto px-4 max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-strong rounded-2xl p-12 text-center shadow-elevated"
                        >
                            <h2 className="font-heading text-3xl font-bold text-gradient-gold mb-4">
                                Start Your Healing Journey
                            </h2>
                            <p className="text-muted-foreground mb-8 leading-relaxed">
                                Join thousands of satisfied patients who have transformed their health through authentic Ayurvedic care. Your success story could be next.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="/contact"
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 shadow-glow hover:shadow-neon"
                                >
                                    Book Consultation
                                </a>
                                <a
                                    href="/dosha-quiz"
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg glass border border-primary/20 text-foreground font-semibold hover:border-primary/40 transition-all duration-300"
                                >
                                    Take Dosha Quiz
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default Portfolio;
