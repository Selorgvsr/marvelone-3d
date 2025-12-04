import { Linkedin, Youtube, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/marvelone-logo.svg";
import { cn } from "@/lib/utils";
interface FooterProps {
  className?: string;
}
const Footer = ({
  className
}: FooterProps) => {
  const currentYear = new Date().getFullYear();
  return <footer className={cn("bg-gradient-to-b from-[#0a1628] to-[#050b16] text-primary-foreground py-16", className)}>
      <div className="container mx-auto px-4 bg-slate-50">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 bg-slate-50">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4 bg-slate-50">
              <img src={logo} alt="Marvelone3D Logo" className="h-20 w-auto" />
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold tracking-tight text-zinc-950">
                  MARVELONE
                </span>
                <span className="text-2xl font-bold tracking-wider text-red-600">
                  3D
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-stone-950">
              Building exceptional spaces with precision, innovation, and sustainable practices since 1985.
            </p>
          </div>

          {/* Company Links */}
          <div className="bg-slate-50">
            <h4 className="font-semibold text-lg mb-4 text-zinc-900">Company</h4>
            <ul className="space-y-3">
              <li className="bg-primary-foreground text-card-foreground"><a href="/about" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">About Us</a></li>
              <li className="bg-primary-foreground text-card-foreground"><a href="/sustainability" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Sustainability</a></li>
              <li className="bg-primary-foreground text-card-foreground"><a href="/safety" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Safety</a></li>
              
            </ul>
          </div>

          {/* Legal Links */}
          <div className="bg-slate-50">
            <h4 className="font-semibold text-lg mb-4 text-slate-950">Legal</h4>
            <ul className="space-y-3">
              <li className="bg-primary-foreground text-card-foreground"><a href="/terms" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Terms and condition</a></li>
              <li className="bg-primary-foreground text-card-foreground"><a href="/privacy" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="bg-indigo-500">
            <h4 className="font-semibold text-lg mb-4 text-neutral-950">Stay Updated</h4>
            <p className="text-sm mb-4 text-neutral-950">
              Get the latest project updates and industry insights.
            </p>
            <div className="flex flex-col gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
              <Button className="font-semibold bg-slate-900 hover:bg-slate-800 text-slate-50">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} marvelone3d. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-primary-foreground/60 hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="#" className="text-primary-foreground/60 hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;