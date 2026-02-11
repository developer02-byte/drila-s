import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowRight, User } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

// Sample blog posts - replace with real data later
const blogPosts = [
    {
        slug: "understanding-your-dosha",
        title: "Understanding Your Dosha: A Complete Guide to Vata, Pitta, and Kapha",
        excerpt: "Discover the three fundamental energies that govern your body and mind. Learn how to identify your dominant dosha and create a personalized wellness plan.",
        date: "2026-02-05",
        readTime: "8 min read",
        author: "Dr. Ila",
        category: "Ayurvedic Basics",
        image: "/blog/dosha-guide.jpg", // Placeholder - add real images
    },
    {
        slug: "panchakarma-detox-benefits",
        title: "The Transformative Power of Panchakarma: Ancient Detox for Modern Life",
        excerpt: "Explore how this comprehensive five-step detoxification therapy can rejuvenate your body, clear toxins, and restore balance in today's stressful world.",
        date: "2026-01-28",
        readTime: "10 min read",
        author: "Dr. Ila",
        category: "Treatments",
        image: "/blog/panchakarma.jpg",
    },
    {
        slug: "ayurveda-for-digestive-health",
        title: "Ayurvedic Secrets for Optimal Digestive Health",
        excerpt: "Learn time-tested Ayurvedic principles to improve digestion, boost metabolism, and prevent common digestive disorders naturally.",
        date: "2026-01-20",
        readTime: "6 min read",
        author: "Dr. Ila",
        category: "Wellness",
        image: "/blog/digestion.jpg",
    },
    {
        slug: "seasonal-ayurveda-winter",
        title: "Winter Wellness: Ayurvedic Tips for the Cold Season",
        excerpt: "Discover how to balance Vata and Kapha doshas during winter months with proper diet, lifestyle adjustments, and warming therapies.",
        date: "2026-01-12",
        readTime: "7 min read",
        author: "Dr. Ila",
        category: "Seasonal Health",
        image: "/blog/winter-wellness.jpg",
    },
];

const Blog = () => {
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
                                Insights & Wisdom
                            </p>
                            <h1 className="font-heading text-5xl md:text-6xl font-bold text-gradient-gold mb-6">
                                Ayurveda Blog
                            </h1>
                            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
                                Explore ancient wisdom and modern insights on holistic health, Ayurvedic treatments, and natural wellness practices.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Blog Grid */}
                <section className="pb-28">
                    <div className="container mx-auto px-4 max-w-6xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {blogPosts.map((post, index) => (
                                <motion.article
                                    key={post.slug}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass rounded-2xl overflow-hidden hover-lift group"
                                >
                                    {/* Image Placeholder */}
                                    <div className="relative h-64 bg-gradient-to-br from-primary/20 to-accent/10 overflow-hidden">
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="text-center">
                                                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center">
                                                    <Calendar className="w-10 h-10 text-primary" />
                                                </div>
                                                <p className="text-muted-foreground text-sm">Image placeholder</p>
                                            </div>
                                        </div>
                                        <div className="absolute top-4 left-4">
                                            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/90 text-primary-foreground">
                                                {post.category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-6">
                                        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                                            <span className="flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="w-3 h-3" />
                                                {post.readTime}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <User className="w-3 h-3" />
                                                {post.author}
                                            </span>
                                        </div>

                                        <h2 className="font-heading text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                            {post.title}
                                        </h2>

                                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                                            {post.excerpt}
                                        </p>

                                        <Link
                                            to={`/blog/${post.slug}`}
                                            className="inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all duration-300"
                                        >
                                            Read Article
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </motion.article>
                            ))}
                        </div>

                        {/* Load More / Pagination Placeholder */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="mt-16 text-center"
                        >
                            <p className="text-muted-foreground text-sm">
                                More articles coming soon. Stay tuned for updates on Ayurvedic wisdom and wellness tips.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Newsletter CTA */}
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
                                Stay Updated
                            </h2>
                            <p className="text-muted-foreground mb-8 leading-relaxed">
                                Subscribe to receive the latest Ayurvedic insights, wellness tips, and updates directly to your inbox.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    className="flex-1 px-4 py-3 rounded-lg bg-background/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                                />
                                <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 shadow-glow hover:shadow-neon">
                                    Subscribe
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default Blog;
