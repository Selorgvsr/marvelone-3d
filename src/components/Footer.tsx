import { Linkedin, Youtube, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/marvelone-logo.svg";
const Footer = () => {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-gradient-to-b from-[#0a1628] to-[#050b16] text-primary-foreground py-16">
      <div className="container mx-auto px-4 bg-red-600">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12 bg-red-600">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Marvelone3D Logo" className="h-20 w-auto" />
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white tracking-tight">
                  MARVELONE
                </span>
                <span className="text-lg font-semibold tracking-wider text-red-600">
                  3D
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Building exceptional spaces with precision, innovation, and sustainable practices since 1985.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Company</h4>
            <ul className="space-y-3">
              <li><a href="/about" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">About Us</a></li>
              <li><a href="/sustainability" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Sustainability</a></li>
              <li><a href="/safety" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Safety</a></li>
              
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Legal</h4>
            <ul className="space-y-3">
              <li><a href="/terms" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Terms and condition</a></li>
              <li><a href="/privacy" className="text-primary-foreground/70 hover:text-primary transition-colors text-sm">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-white">Stay Updated</h4>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Get the latest project updates and industry insights.
            </p>
            <div className="flex flex-col gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-background/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50" />
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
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