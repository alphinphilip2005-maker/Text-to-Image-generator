import { Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-neon-purple" />
              <span className="text-lg font-bold gradient-text">ImaginAI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Transform your words into stunning AI-generated art.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Product</h4>
            <div className="flex flex-col gap-2">
              <Link to="/generator" className="text-sm text-muted-foreground hover:text-neon-purple transition-colors">Generator</Link>
              <Link to="/gallery" className="text-sm text-muted-foreground hover:text-neon-purple transition-colors">Gallery</Link>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Connect</h4>
            <div className="flex flex-col gap-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-neon-purple transition-colors">GitHub</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-neon-purple transition-colors">Twitter</a>
              <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-neon-purple transition-colors">Discord</a>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <p className="text-sm text-muted-foreground">hello@imaginai.art</p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 ImaginAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
