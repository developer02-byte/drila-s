import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, User, ArrowLeft, Share2 } from "lucide-react";
import Layout from "@/components/Layout";

// Sample blog post data - in a real app, this would come from a CMS or API
const blogPostsData: Record<string, any> = {
    "understanding-your-dosha": {
        title: "Understanding Your Dosha: A Complete Guide to Vata, Pitta, and Kapha",
        date: "2026-02-05",
        readTime: "8 min read",
        author: "Dr. Ila",
        category: "Ayurvedic Basics",
        content: `
      <p>In Ayurveda, the concept of doshas is fundamental to understanding your unique constitution and achieving optimal health. The three doshas—Vata, Pitta, and Kapha—are the primary forces that govern all physical and mental processes in the body.</p>

      <h2>What Are Doshas?</h2>
      <p>Doshas are biological energies derived from the five elements (earth, water, fire, air, and space). Each person has a unique combination of these three doshas, which determines their physical characteristics, mental tendencies, and susceptibility to certain health conditions.</p>

      <h2>Vata Dosha: The Energy of Movement</h2>
      <p><strong>Elements:</strong> Air and Space</p>
      <p><strong>Characteristics:</strong> Vata types are typically creative, energetic, and quick-thinking. They tend to have light, thin builds and may experience dry skin and cold hands and feet.</p>
      <p><strong>When Balanced:</strong> Creativity, enthusiasm, vitality</p>
      <p><strong>When Imbalanced:</strong> Anxiety, insomnia, digestive issues, joint pain</p>

      <h2>Pitta Dosha: The Energy of Transformation</h2>
      <p><strong>Elements:</strong> Fire and Water</p>
      <p><strong>Characteristics:</strong> Pitta types are often intelligent, focused, and competitive. They usually have medium builds, warm body temperature, and strong digestion.</p>
      <p><strong>When Balanced:</strong> Intelligence, confidence, strong digestion</p>
      <p><strong>When Imbalanced:</strong> Anger, inflammation, skin rashes, heartburn</p>

      <h2>Kapha Dosha: The Energy of Structure</h2>
      <p><strong>Elements:</strong> Earth and Water</p>
      <p><strong>Characteristics:</strong> Kapha types are typically calm, stable, and nurturing. They tend to have larger, sturdy builds and smooth, oily skin.</p>
      <p><strong>When Balanced:</strong> Stability, compassion, endurance</p>
      <p><strong>When Imbalanced:</strong> Weight gain, lethargy, congestion, depression</p>

      <h2>Discovering Your Dosha</h2>
      <p>Most people have one or two dominant doshas. Understanding your unique constitution helps you make informed choices about diet, exercise, and lifestyle that support your natural balance.</p>
      <p>Take our <a href="/dosha-quiz">Dosha Quiz</a> to discover your unique constitution and receive personalized wellness recommendations.</p>

      <h2>Balancing Your Doshas</h2>
      <p>Ayurveda teaches that health is achieved when your doshas are in balance. This balance can be maintained through:</p>
      <ul>
        <li>Proper diet suited to your constitution</li>
        <li>Regular daily routines (Dinacharya)</li>
        <li>Seasonal adjustments (Ritucharya)</li>
        <li>Appropriate exercise and yoga</li>
        <li>Herbal supplements and treatments</li>
      </ul>

      <p>Consult with our experienced Ayurvedic doctors to create a personalized plan for balancing your doshas and achieving optimal health.</p>
    `,
    },
    "panchakarma-detox-benefits": {
        title: "The Transformative Power of Panchakarma: Ancient Detox for Modern Life",
        date: "2026-01-28",
        readTime: "10 min read",
        author: "Dr. Ila",
        category: "Treatments",
        content: `
      <p>In our modern world filled with environmental toxins, processed foods, and chronic stress, our bodies accumulate harmful substances that can lead to disease. Panchakarma, Ayurveda's comprehensive detoxification system, offers a profound solution for cleansing and rejuvenation.</p>

      <h2>What is Panchakarma?</h2>
      <p>Panchakarma literally means "five actions" in Sanskrit. It's a systematic, bio-purification therapy that eliminates toxins (ama) from the body while restoring balance to the doshas. This ancient practice has been refined over thousands of years and remains highly relevant today.</p>

      <h2>The Five Therapies</h2>
      
      <h3>1. Vamana (Therapeutic Emesis)</h3>
      <p>A controlled process of therapeutic vomiting that eliminates excess Kapha and toxins from the respiratory and digestive systems. Particularly effective for asthma, chronic cough, and skin conditions.</p>

      <h3>2. Virechana (Purgation Therapy)</h3>
      <p>Gentle herbal purgation that cleanses the small intestine, liver, and gallbladder. Excellent for Pitta-related disorders like skin diseases, digestive issues, and inflammatory conditions.</p>

      <h3>3. Basti (Medicated Enema)</h3>
      <p>Considered the most powerful Panchakarma therapy, Basti involves administering herbal oils or decoctions through the colon. Highly effective for Vata disorders, including joint pain, constipation, and neurological conditions.</p>

      <h3>4. Nasya (Nasal Administration)</h3>
      <p>Therapeutic oils or powders administered through the nasal passages to cleanse the head, neck, and respiratory tract. Benefits include relief from headaches, sinusitis, and mental clarity.</p>

      <h3>5. Raktamokshana (Bloodletting)</h3>
      <p>A specialized therapy for blood purification, used in specific conditions like skin disorders, gout, and certain inflammatory conditions. Performed only by experienced practitioners.</p>

      <h2>The Panchakarma Process</h2>
      <p>A complete Panchakarma treatment typically spans 3-4 weeks and includes three phases:</p>
      
      <h3>Purva Karma (Preparation)</h3>
      <p>Oleation (Snehana) and sweating (Swedana) therapies prepare the body by loosening toxins from deep tissues.</p>

      <h3>Pradhana Karma (Main Treatment)</h3>
      <p>The five cleansing procedures are administered based on individual needs and constitution.</p>

      <h3>Paschat Karma (Post-Treatment)</h3>
      <p>Rejuvenation phase with specific diet, lifestyle guidelines, and Rasayana (rejuvenating) herbs to rebuild strength.</p>

      <h2>Benefits of Panchakarma</h2>
      <ul>
        <li>Deep detoxification at cellular level</li>
        <li>Enhanced immunity and vitality</li>
        <li>Improved digestion and metabolism</li>
        <li>Mental clarity and emotional balance</li>
        <li>Slowed aging process</li>
        <li>Relief from chronic conditions</li>
        <li>Radiant skin and healthy weight</li>
      </ul>

      <p>Experience the transformative power of Panchakarma under the guidance of our experienced Ayurvedic physicians. <a href="/contact">Contact us</a> to schedule a consultation.</p>
    `,
    },
    "ayurveda-for-digestive-health": {
        title: "Ayurvedic Secrets for Optimal Digestive Health",
        date: "2026-01-20",
        readTime: "6 min read",
        author: "Dr. Ila",
        category: "Wellness",
        content: `
      <p>In Ayurveda, digestion is considered the cornerstone of health. The concept of Agni (digestive fire) is central to understanding how we process not just food, but all experiences. When Agni is strong, we enjoy vibrant health; when weak, disease takes root.</p>

      <h2>Understanding Agni</h2>
      <p>Agni is the biological fire that governs metabolism and transformation in the body. It's responsible for digestion, absorption, assimilation, and cellular transformation. Strong Agni leads to proper formation of tissues and elimination of waste.</p>

      <h2>Signs of Healthy Digestion</h2>
      <ul>
        <li>Regular bowel movements (ideally once or twice daily)</li>
        <li>Clear, energized mind after meals</li>
        <li>Healthy appetite at meal times</li>
        <li>No bloating, gas, or discomfort</li>
        <li>Well-formed stools</li>
        <li>Feeling satisfied but not heavy after eating</li>
      </ul>

      <h2>Ayurvedic Principles for Better Digestion</h2>

      <h3>1. Eat According to Your Dosha</h3>
      <p>Different constitutions require different dietary approaches. Vata types need warm, grounding foods; Pitta types benefit from cooling foods; Kapha types thrive on light, warming meals.</p>

      <h3>2. Follow Proper Food Combining</h3>
      <p>Certain food combinations can weaken Agni. Avoid mixing milk with sour fruits, fish with dairy, or honey with hot foods.</p>

      <h3>3. Eat Mindfully</h3>
      <p>Sit down for meals, avoid distractions, chew thoroughly, and eat in a peaceful environment. This allows your body to properly digest and assimilate nutrients.</p>

      <h3>4. Respect Meal Timing</h3>
      <p>Eat your largest meal at midday when Agni is strongest. Keep breakfast and dinner lighter. Avoid eating late at night.</p>

      <h3>5. Use Digestive Spices</h3>
      <p>Incorporate ginger, cumin, coriander, fennel, and turmeric to kindle Agni and support digestion.</p>

      <h2>Simple Remedies for Common Issues</h2>

      <h3>For Bloating and Gas</h3>
      <p>Drink ginger tea before meals, use asafoetida (hing) in cooking, and practice gentle yoga poses like Pawanmuktasana.</p>

      <h3>For Constipation</h3>
      <p>Take Triphala at bedtime, increase warm water intake, eat soaked prunes or figs, and practice regular oil massage.</p>

      <h3>For Acidity</h3>
      <p>Avoid spicy and sour foods, drink coconut water, consume cooling herbs like coriander and fennel, and practice stress management.</p>

      <p>For personalized digestive health guidance, <a href="/contact">consult with our Ayurvedic doctors</a> who can assess your unique constitution and create a tailored treatment plan.</p>
    `,
    },
    "seasonal-ayurveda-winter": {
        title: "Winter Wellness: Ayurvedic Tips for the Cold Season",
        date: "2026-01-12",
        readTime: "7 min read",
        author: "Dr. Ila",
        category: "Seasonal Health",
        content: `
      <p>As winter settles in, Ayurveda teaches us to adjust our lifestyle and diet to maintain balance with the changing seasons. This practice, called Ritucharya, is essential for preventing seasonal imbalances and maintaining optimal health.</p>

      <h2>Understanding Winter in Ayurveda</h2>
      <p>Winter is characterized by cold, dry, and heavy qualities, which naturally increase Vata and Kapha doshas. The cold weather can aggravate joint pain, respiratory issues, and sluggish digestion if we don't adapt our routines accordingly.</p>

      <h2>Dietary Guidelines for Winter</h2>

      <h3>Foods to Favor</h3>
      <ul>
        <li>Warm, cooked foods over raw and cold items</li>
        <li>Healthy fats like ghee, sesame oil, and nuts</li>
        <li>Warming spices: ginger, cinnamon, black pepper, cloves</li>
        <li>Root vegetables: sweet potatoes, carrots, beets</li>
        <li>Whole grains: oats, rice, quinoa</li>
        <li>Warm soups and stews</li>
      </ul>

      <h3>Foods to Reduce</h3>
      <ul>
        <li>Cold drinks and ice cream</li>
        <li>Raw salads and cold foods</li>
        <li>Excessive dairy (can increase mucus)</li>
        <li>Dry, light foods that increase Vata</li>
      </ul>

      <h2>Lifestyle Practices</h2>

      <h3>1. Abhyanga (Oil Massage)</h3>
      <p>Daily self-massage with warm sesame oil nourishes the skin, calms Vata, and strengthens immunity. Massage before bathing for best results.</p>

      <h3>2. Stay Warm</h3>
      <p>Protect yourself from cold winds, especially your head, neck, and ears. Wear layers and keep your feet warm.</p>

      <h3>3. Maintain Regular Sleep</h3>
      <p>Winter is a time for rest and rejuvenation. Go to bed earlier and allow yourself adequate sleep to support immunity.</p>

      <h3>4. Exercise Moderately</h3>
      <p>Engage in gentle to moderate exercise. Yoga, walking, and indoor activities are ideal. Avoid overexertion in cold weather.</p>

      <h3>5. Practice Nasya</h3>
      <p>Apply a few drops of warm sesame oil in nostrils daily to prevent dryness and protect against respiratory infections.</p>

      <h2>Herbal Support for Winter</h2>

      <h3>Chyawanprash</h3>
      <p>This traditional Ayurvedic jam is a powerful immune booster. Take 1-2 teaspoons daily with warm milk or water.</p>

      <h3>Turmeric Milk</h3>
      <p>Golden milk before bed supports immunity, reduces inflammation, and promotes restful sleep.</p>

      <h3>Trikatu</h3>
      <p>A blend of ginger, black pepper, and long pepper that kindles digestive fire and clears respiratory congestion.</p>

      <h2>Winter-Specific Therapies</h2>
      <p>Consider these Ayurvedic treatments during winter:</p>
      <ul>
        <li><strong>Swedana (Steam Therapy):</strong> Opens channels and eliminates toxins</li>
        <li><strong>Shirodhara:</strong> Calms the nervous system and reduces stress</li>
        <li><strong>Basti (Medicated Enema):</strong> Balances Vata and supports joint health</li>
      </ul>

      <p>Embrace winter as a season of rest, nourishment, and inner reflection. <a href="/contact">Schedule a consultation</a> to receive personalized winter wellness guidance from our Ayurvedic experts.</p>
    `,
    },
};

const BlogPost = () => {
    const { slug } = useParams<{ slug: string }>();
    const post = slug ? blogPostsData[slug] : null;

    if (!post) {
        return (
            <Layout>
                <div className="min-h-screen bg-section flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="font-heading text-4xl font-bold text-gradient-gold mb-4">
                            Post Not Found
                        </h1>
                        <p className="text-muted-foreground mb-8">
                            The blog post you're looking for doesn't exist.
                        </p>
                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Blog
                        </Link>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="min-h-screen bg-section">
                {/* Hero Section */}
                <section className="relative py-20 overflow-hidden">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-[200px]" />

                    <div className="container mx-auto px-4 max-w-4xl relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <Link
                                to="/blog"
                                className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                Back to Blog
                            </Link>

                            <div className="mb-6">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/20 text-primary mb-4">
                                    {post.category}
                                </span>
                            </div>

                            <h1 className="font-heading text-4xl md:text-5xl font-bold text-gradient-gold mb-6">
                                {post.title}
                            </h1>

                            <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
                                <span className="flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    {post.author}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock className="w-4 h-4" />
                                    {post.readTime}
                                </span>
                                <button className="flex items-center gap-2 hover:text-primary transition-colors">
                                    <Share2 className="w-4 h-4" />
                                    Share
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Article Content */}
                <section className="pb-28">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <motion.article
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="prose prose-invert prose-lg max-w-none"
                            style={{
                                '--tw-prose-body': 'hsl(var(--muted-foreground))',
                                '--tw-prose-headings': 'hsl(var(--foreground))',
                                '--tw-prose-links': 'hsl(var(--primary))',
                                '--tw-prose-bold': 'hsl(var(--foreground))',
                                '--tw-prose-code': 'hsl(var(--primary))',
                            } as React.CSSProperties}
                        >
                            <div dangerouslySetInnerHTML={{ __html: post.content }} />
                        </motion.article>

                        {/* CTA Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-20 glass-strong rounded-2xl p-8 md:p-12 text-center shadow-elevated"
                        >
                            <h2 className="font-heading text-2xl md:text-3xl font-bold text-gradient-gold mb-4">
                                Ready to Start Your Wellness Journey?
                            </h2>
                            <p className="text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                                Book a consultation with our experienced Ayurvedic doctors to receive personalized guidance for your health and wellness goals.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-300 shadow-glow hover:shadow-neon"
                                >
                                    Book Consultation
                                </Link>
                                <Link
                                    to="/dosha-quiz"
                                    className="inline-flex items-center justify-center px-8 py-3 rounded-lg glass border border-primary/20 text-foreground font-semibold hover:border-primary/40 transition-all duration-300"
                                >
                                    Take Dosha Quiz
                                </Link>

                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </Layout>
    );
};

export default BlogPost;
