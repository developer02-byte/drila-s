import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  indications?: string[];
  delay?: number;
}

export default function ServiceCard({ title, description, icon: Icon, indications, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay }}
      className="group relative bg-card rounded-xl p-6 shadow-card hover-lift border border-border/50 overflow-hidden"
    >
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-20 h-20 gradient-gold opacity-5 rounded-bl-full transition-opacity group-hover:opacity-10" />

      <div className="w-12 h-12 rounded-lg gradient-gold flex items-center justify-center mb-4 shadow-gold">
        <Icon className="h-6 w-6 text-primary-foreground" />
      </div>

      <h3 className="font-serif text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>

      <p className="text-sm text-muted-foreground leading-relaxed mb-3">
        {description}
      </p>

      {indications && indications.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {indications.slice(0, 3).map((ind) => (
            <span
              key={ind}
              className="text-[11px] px-2 py-0.5 rounded-full bg-sage-light text-sage font-medium"
            >
              {ind}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
