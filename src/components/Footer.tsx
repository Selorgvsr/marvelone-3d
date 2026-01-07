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
  return <footer className={cn("bg-white text-foreground py-16", className)}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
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
            <p className="text-sm leading-relaxed text-muted-foreground">
              Building exceptional spaces with precision, innovation, and sustainable practices since 1985.
            </p>
          </div>

          {/* Company Links */}
          <div className="md:pl-8">
            <h4 className="font-semibold text-lg mb-4 text-foreground">Company</h4>
            <ul className="space-y-3">
              <li><a href="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm">About Us</a></li>
              <li><a href="/safety" className="text-muted-foreground hover:text-primary transition-colors text-sm">Safety</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Services</h4>
            <ul className="space-y-3">
              <li><a href="/residential" className="text-muted-foreground hover:text-primary transition-colors text-sm">Residential</a></li>
              <li><a href="/mid-rise" className="text-muted-foreground hover:text-primary transition-colors text-sm">Mid-rise</a></li>
              <li><a href="/high-rise" className="text-muted-foreground hover:text-primary transition-colors text-sm">High-rise</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Legal</h4>
            <ul className="space-y-3">
              <li><a href="/terms" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms and condition</a></li>
              <li><a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-foreground">Stay Updated</h4>
            <p className="text-sm mb-4 text-muted-foreground">
              Get the latest project updates and industry insights.
            </p>
            <div className="flex flex-col gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-muted border-border text-foreground placeholder:text-muted-foreground" />
              <Button className="font-semibold bg-slate-900 hover:bg-slate-800 text-slate-50">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">
            © {currentYear} marvelone3d.com All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Youtube className="w-5 h-5" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;