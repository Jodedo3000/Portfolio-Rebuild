import { ArrowDown, Mail } from "lucide-react";
import { SiLinkedin, SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { motion } from "framer-motion";

export function HeroSection() {
  const scrollToProjects = () => {
    const el = document.querySelector("#projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-muted/50 via-transparent to-accent/30 dark:from-muted/20 dark:via-transparent dark:to-accent/10" />

      <div className="relative max-w-6xl mx-auto px-6 py-32 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
        <motion.div
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="text-sm font-medium tracking-wide uppercase mb-3 text-muted-foreground" data-testid="text-greeting">
            Hi, I'm Johannes
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-4" data-testid="text-hero-title">
            Full-Stack Builder,{" "}
            <span className="text-muted-foreground">Vibe Coder,</span>{" "}
            Product Manager
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed" data-testid="text-hero-subtitle">
            A comprehensive showcase of AI experiments, tools, and development workflows demonstrating expertise in modern AI development, agent orchestration, and rapid prototyping.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center lg:justify-start mb-8">
            <Button asChild data-testid="link-email">
              <a href="mailto:jdommnich@gmail.com">
                <Mail className="w-4 h-4 mr-2" />
                Let's Talk
              </a>
            </Button>
            <Button variant="outline" onClick={scrollToProjects} data-testid="button-see-projects">
              See Projects
              <ArrowDown className="w-4 h-4 ml-2" />
            </Button>
          </div>

          <div className="flex items-center gap-2 justify-center lg:justify-start">
            <Button size="icon" variant="ghost" asChild data-testid="link-linkedin">
              <a href="https://www.linkedin.com/in/johannesdommnich/" target="_blank" rel="noopener noreferrer">
                <SiLinkedin className="w-4 h-4" />
              </a>
            </Button>
            <Button size="icon" variant="ghost" asChild data-testid="link-github">
              <a href="https://github.com/Jodedo3000?tab=repositories" target="_blank" rel="noopener noreferrer">
                <SiGithub className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div
          className="flex-shrink-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-muted/40 to-accent/40 rounded-full blur-2xl" />
            <Avatar className="w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72 border-4 border-background relative">
              <AvatarImage src="/images/johannes-profile.jpg" alt="Johannes Dommnich" className="object-cover" />
              <AvatarFallback className="text-4xl">JD</AvatarFallback>
            </Avatar>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
