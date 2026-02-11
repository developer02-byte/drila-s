import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeadingProps {
  label: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}

const SectionHeading = ({ label, title, subtitle }: SectionHeadingProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      className="text-center mb-16"
    >
      <p className="text-primary text-xs uppercase tracking-[0.3em] mb-4 font-body font-semibold">{label}</p>
      <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto font-body leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="w-16 h-[2px] bg-primary mx-auto mt-6 rounded-full shadow-neon" />
    </motion.div>
  );
};

export default SectionHeading;
