import { aboutText } from "@/lib/portfolio-data";
import { motion } from "framer-motion";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card/50">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-2" data-testid="text-about-title">About</h2>
          <div className="w-12 h-1 bg-primary rounded-full mb-8" />

          <div className="space-y-4">
            {aboutText.map((paragraph, i) => (
              <p
                key={i}
                className="text-muted-foreground leading-relaxed"
                data-testid={`text-about-paragraph-${i}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
