import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const clinics = [
  { name: "Satellite Clinic", phone: "7621001047", address: "Satellite, Ahmedabad", hours: "Mon-Sat: 9 AM - 7 PM" },
  { name: "Maninagar Clinic", phone: "9377164014", address: "Maninagar, Ahmedabad", hours: "Mon-Sat: 9 AM - 7 PM" },
  { name: "Ashram Road Clinic", phone: "079-26576896", address: "Ashram Road, Ahmedabad", hours: "Mon-Sat: 9 AM - 7 PM" },
];

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "", clinic: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate form submission
    await new Promise((r) => setTimeout(r, 1000));
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours. You can also reach us on WhatsApp for faster response.",
    });
    setFormData({ name: "", email: "", phone: "", message: "", clinic: "" });
    setSending(false);
  };

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 gradient-warm">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">Contact Us</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Get in Touch
            </h1>
            <p className="text-muted-foreground text-lg">
              Book your consultation or ask us anything. We're available across three locations in Ahmedabad.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Clinics */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {clinics.map((clinic, i) => (
              <motion.div
                key={clinic.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-card border border-border/50 hover-lift"
              >
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">{clinic.name}</h3>
                <div className="space-y-3">
                  <a href={`tel:${clinic.phone}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Phone className="h-4 w-4 text-primary" /> {clinic.phone}
                  </a>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary flex-shrink-0" /> {clinic.address}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" /> {clinic.hours}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4">Send Us a Message</h2>
              <p className="text-muted-foreground mb-6">
                Fill out the form below and our team will respond within 24 hours. For urgent queries, please call or WhatsApp us directly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Phone *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Preferred Clinic</label>
                  <select
                    value={formData.clinic}
                    onChange={(e) => setFormData({ ...formData, clinic: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
                  >
                    <option value="">Select a clinic</option>
                    {clinics.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-foreground focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Describe your condition or query..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full sm:w-auto px-8 py-3 rounded-full gradient-gold text-primary-foreground font-medium shadow-gold hover-lift disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {sending ? "Sending..." : <>Send Message <Send className="h-4 w-4" /></>}
                </button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Quick Contact</h3>
                <div className="space-y-3">
                  <a href="mailto:drshree4u@gmail.com" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Mail className="h-5 w-5 text-primary" /> drshree4u@gmail.com
                  </a>
                  <a href="tel:7016748704" className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-colors">
                    <Phone className="h-5 w-5 text-primary" /> Dr. Chirag: +91 7016748704
                  </a>
                </div>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-card border border-border/50">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-3">Faster Response?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get a quicker response by reaching out on WhatsApp. We typically respond within minutes during clinic hours.
                </p>
                <a
                  href="https://wa.me/917016748704"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[hsl(142_70%_45%)] text-[hsl(0_0%_100%)] font-medium hover-lift text-sm"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
