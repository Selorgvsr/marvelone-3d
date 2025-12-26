import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import logo from "@/assets/marvelone-logo.svg";
const Header = () => {
  const navItems = ["3D Printing Home", "Construction Tech", "Residential", "Mid-rise", "High-rise", "Interior", "Organic Homes", "Projects"];
  return <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 bg-slate-50">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img src={logo} alt="Marvelone3D Logo" className="h-16 w-auto group-hover:opacity-90 transition-opacity" />
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground tracking-tight">
                  MARVELONE
                </span>
                <span className="text-2xl font-bold tracking-wider text-red-600">
                  3D
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map(item => {
            if (item === "3D Printing Home") {
              return <Link key={item} to="/3d-printing-home" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            if (item === "Construction Tech") {
              return <Link key={item} to="/construction-tech" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            if (item === "Residential") {
              return <Link key={item} to="/residential" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            if (item === "Mid-rise") {
              return <Link key={item} to="/mid-rise" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            if (item === "High-rise") {
              return <Link key={item} to="/high-rise" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            if (item === "Interior") {
              return <Link key={item} to="/interior" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            if (item === "Organic Homes") {
              return <Link key={item} to="/organic-homes" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            if (item === "Projects") {
              return <Link key={item} to="/projects" className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base">
                    {item}
                  </Link>;
            }
            return <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
                  {item}
                </a>;
          })}
          </nav>

          {/* Contact Button */}
          <Link to="/contact">
            <Button className="text-white font-medium rounded-md px-6 bg-red-600 hover:bg-red-500 text-base">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </header>;
};
export default Header;