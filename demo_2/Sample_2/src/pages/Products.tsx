import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

const products = [
  { name: "Black Hair Color", category: "Hair Care", description: "Natural Ayurvedic hair color for rich, lasting black. Free from ammonia and harsh chemicals." },
  { name: "Protein Hair Serum", category: "Hair Care", description: "Herbal protein serum for damaged, dry hair. Strengthens roots and adds natural shine." },
  { name: "Kids Organic Shampoo", category: "Hair Care", description: "Gentle, organic shampoo formulated for children. Safe herbal ingredients for delicate scalps." },
  { name: "Dandruff Hair Oil", category: "Hair Care", description: "Medicated Ayurvedic oil targeting dandruff and itchy scalp. Nourishes roots and prevents flaking." },
  { name: "Brown Hair Colour", category: "Hair Care", description: "Natural brown hair color with herbal extracts. Provides rich, even coverage with conditioning." },
  { name: "Pro Chick Hair Colour", category: "Hair Care", description: "Professional-grade herbal hair color. Long-lasting results with natural ingredients." },
  { name: "Hair Colour Cream", category: "Hair Care", description: "Creamy Ayurvedic hair color formula. Easy application with deep, nourishing coverage." },
  { name: "Deep Conditioner", category: "Hair Care", description: "Intensive herbal deep conditioner. Repairs damaged hair and restores natural moisture." },
  { name: "Protein + Lotion Shampoo", category: "Hair Care", description: "Dual-action shampoo with protein and herbal lotion. Cleanses while strengthening hair." },
  { name: "Acne Mark Cream", category: "Skin Care", description: "Targeted Ayurvedic cream for acne marks and blemishes. Promotes clear, even-toned skin." },
  { name: "Almond Face Cream", category: "Skin Care", description: "Rich almond-based face cream with Ayurvedic herbs. Moisturizes and brightens naturally." },
  { name: "Vita Herbs Nourishing Cream", category: "Skin Care", description: "Vitamin-enriched herbal nourishing cream. Deep hydration with anti-aging properties." },
  { name: "Sunscreen Lotion", category: "Skin Care", description: "Natural Ayurvedic sunscreen with herbal UV protection. Lightweight, non-greasy formula." },
];

export default function Products() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 gradient-warm">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">Product Catalog</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Ayurvedic Beauty & Wellness Products
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Handcrafted with pure Ayurvedic ingredients. Our product line includes hair care, skin care, and wellness formulations trusted by thousands.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group bg-card rounded-xl overflow-hidden shadow-card hover-lift border border-border/50"
              >
                <div className="h-48 gradient-gold/10 flex items-center justify-center relative overflow-hidden bg-muted">
                  <ShoppingBag className="h-12 w-12 text-primary/30 group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-sage-light text-sage font-medium">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                  <a
                    href="https://wa.me/917016748704?text=I%20am%20interested%20in%20your%20product"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm text-primary font-medium hover:underline mt-1"
                  >
                    Enquire on WhatsApp →
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
