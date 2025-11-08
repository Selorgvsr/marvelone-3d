import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  const navItems = [
    "3D Printing Home",
    "Residential",
    "Mid-rise",
    "High-rise",
    "Interior",
    "Organic Homes",
    "Projects",
    "About Us"
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link to="/">
              <Button 
                variant="default" 
                className="bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white font-medium rounded-md px-6"
              >
                marvelone3d
              </Button>
            </Link>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => {
              if (item === "3D Printing Home") {
                return (
                  <Link
                    key={item}
                    to="/3d-printing-home"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              if (item === "Residential") {
                return (
                  <Link
                    key={item}
                    to="/residential"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              if (item === "Mid-rise") {
                return (
                  <Link
                    key={item}
                    to="/mid-rise"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              if (item === "High-rise") {
                return (
                  <Link
                    key={item}
                    to="/high-rise"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              if (item === "Interior") {
                return (
                  <Link
                    key={item}
                    to="/interior"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              if (item === "Organic Homes") {
                return (
                  <Link
                    key={item}
                    to="/organic-homes"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              if (item === "Projects") {
                return (
                  <Link
                    key={item}
                    to="/projects"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              if (item === "About Us") {
                return (
                  <Link
                    key={item}
                    to="/about"
                    className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    {item}
                  </Link>
                );
              }
              return (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                >
                  {item}
                </a>
              );
            })}
          </nav>

          {/* Contact Button */}
          <Link to="/contact">
            <Button 
              className="bg-[#10b981] hover:bg-[#059669] text-white font-medium rounded-md px-6"
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
