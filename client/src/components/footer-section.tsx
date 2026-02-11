import { Mail } from "lucide-react";
import { SiLinkedin, SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";

export function FooterSection() {
  return (
    <footer id="contact" className="py-16 border-t border-border">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold mb-3" data-testid="text-footer-title">Get in Touch</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto text-sm" data-testid="text-footer-subtitle">
          Interested in collaborating or just want to say hi? I'd love to hear from you.
        </p>

        <div className="flex items-center justify-center gap-2 mb-8">
          <Button asChild data-testid="link-footer-email">
            <a href="mailto:jdommnich@gmail.com">
              <Mail className="w-4 h-4 mr-2" />
              jdommnich@gmail.com
            </a>
          </Button>
        </div>

        <div className="flex items-center justify-center gap-2 mb-8">
          <Button size="icon" variant="ghost" asChild data-testid="link-footer-linkedin">
            <a href="https://www.linkedin.com/in/johannesdommnich/" target="_blank" rel="noopener noreferrer">
              <SiLinkedin className="w-4 h-4" />
            </a>
          </Button>
          <Button size="icon" variant="ghost" asChild data-testid="link-footer-github">
            <a href="https://github.com/Jodedo3000?tab=repositories" target="_blank" rel="noopener noreferrer">
              <SiGithub className="w-4 h-4" />
            </a>
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Built with curiosity and code.
        </p>
      </div>
    </footer>
  );
}
