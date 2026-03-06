import { useState } from "react";
import { projects, categoryLabels } from "@/lib/portfolio-data";
import type { Project } from "@/lib/portfolio-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

const categories = [
  "all",
  "productivity",
  "product-management",
  "job-search",
  "mental-wellbeing",
  "fun-games",
  "japanese-study",
  "ecommerce",
] as const;

const categoryFilterLabels: Record<string, string> = {
  all: "All",
  ...categoryLabels,
};

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filtered =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 bg-card/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-2" data-testid="text-projects-title">Featured Projects</h2>
          <div className="w-12 h-1 bg-primary rounded-full mb-3" />
          <p className="text-muted-foreground mb-8 max-w-2xl" data-testid="text-projects-subtitle">
            A collection of AI-powered experiments and applications built with modern tools and platforms
          </p>
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <Button
                key={cat}
                size="sm"
                variant={isActive ? "default" : "secondary"}
                onClick={() => setActiveCategory(cat)}
                className={isActive ? "toggle-elevate toggle-elevated" : ""}
                data-testid={`button-filter-${cat}`}
              >
                {categoryFilterLabels[cat]}
              </Button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <Card
                className="overflow-visible cursor-pointer hover-elevate active-elevate-2 border border-border/60 dark:border-border bg-card rounded-lg shadow-sm"
                onClick={() => setSelectedProject(project)}
                data-testid={`card-project-${project.id}`}
              >
                <div className="group">
                  <div className="relative rounded-t-lg overflow-hidden bg-muted aspect-[16/10]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[11px] rounded bg-white/20 text-white backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 pb-3 px-3 border-t border-border/40">
                    <h3 className="font-medium text-sm leading-snug line-clamp-2 transition-colors mb-1" data-testid={`text-project-title-${project.id}`}>
                      {project.title}
                    </h3>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed" data-testid={`text-project-desc-${project.id}`}>
                      {project.description}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          {selectedProject && (
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle data-testid="text-dialog-title">{selectedProject.title}</DialogTitle>
                <DialogDescription className="sr-only">Project details</DialogDescription>
              </DialogHeader>
              <ScrollArea className="max-h-[60vh]">
                <div className="space-y-4">
                  <div className="rounded-md overflow-hidden bg-muted">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="outline" className="text-xs">
                      {categoryLabels[selectedProject.category]}
                    </Badge>
                    {selectedProject.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-dialog-description">
                    {selectedProject.description}
                  </p>
                  {selectedProject.link && (
                    <a href={selectedProject.link} target="_blank" rel="noopener noreferrer" data-testid="link-project-website" className="mt-2 inline-block">
                      <Button size="sm" variant="default">
                        {selectedProject.linkLabel || "Visit Project"}
                      </Button>
                    </a>
                  )}
                </div>
              </ScrollArea>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  );
}
