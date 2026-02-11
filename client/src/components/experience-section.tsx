import { experiences, education } from "@/lib/portfolio-data";
import { Briefcase, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-2" data-testid="text-experience-title">Experience</h2>
          <div className="w-12 h-1 bg-primary rounded-full mb-10" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.id}
                className="relative pl-12 sm:pl-16"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                data-testid={`experience-item-${exp.id}`}
              >
                <div className="absolute left-2.5 sm:left-4.5 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background" />

                <div className="flex flex-wrap items-baseline gap-2 mb-1">
                  <h3 className="font-semibold text-base" data-testid={`text-role-${exp.id}`}>{exp.role}</h3>
                  <span className="text-muted-foreground text-sm">at</span>
                  <span className="font-medium text-sm" data-testid={`text-company-${exp.id}`}>{exp.company}</span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="text-xs font-normal" data-testid={`text-period-${exp.id}`}>
                    <Briefcase className="w-3 h-3 mr-1" />
                    {exp.period}
                  </Badge>
                </div>

                <ul className="space-y-2">
                  {exp.highlights.map((h, j) => (
                    <li key={j} className="text-sm text-muted-foreground leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:rounded-full before:bg-muted-foreground/30">
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            <motion.div
              className="relative pl-12 sm:pl-16"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4 }}
              data-testid="education-item"
            >
              <div className="absolute left-2.5 sm:left-4.5 top-1.5 w-3 h-3 rounded-full bg-primary border-2 border-background" />

              <div className="flex flex-wrap items-center gap-2 mb-1">
                <GraduationCap className="w-4 h-4" />
                <h3 className="font-semibold text-base" data-testid="text-education-institution">{education.institution}</h3>
              </div>
              <p className="text-sm text-muted-foreground" data-testid="text-education-degree">{education.degree}</p>
              <p className="text-sm text-muted-foreground" data-testid="text-education-grade">Grade: {education.grade}</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
