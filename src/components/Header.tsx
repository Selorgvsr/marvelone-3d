import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import logo from "@/assets/marvelone-logo.svg";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const Header = () => {
  const location = useLocation();
  const navItems = ["3D Printing Home", "Construction Tech", "Interior", "Organic Homes", "Project"];
  
  const getPath = (name: string) => {
    switch (name) {
      case "3D Printing Home": return "/3d-printing-home";
      case "Construction Tech": return "/construction-tech";
      case "Interior": return "/interior";
      case "Organic Homes": return "/organic-homes";
      case "Project": return "/projects";
      default: return "/";
    }
  };

  const isActive = (path: string) => location.pathname === path;

  return <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 bg-background">
        <div className="flex h-16 items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img src={logo} alt="Marvelone3D Logo" className="h-16 w-auto group-hover:opacity-90 transition-opacity" />
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground tracking-tight">
                  MARVELONE
                </span>
                <span className="text-2xl font-bold tracking-wider text-destructive">
                  3D
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-3">
            {navItems.map(item => {
              const path = getPath(item);
              const active = isActive(path);
              return (
                <Link 
                  key={item} 
                  to={path} 
                  className={cn(
                    "font-medium transition-all text-base px-4 py-2 rounded-md",
                    active 
                      ? "bg-primary text-primary-foreground" 
                      : "text-foreground/80 hover:text-foreground hover:bg-accent"
                  )}
                >
                  {item}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            {/* Contact Button - Desktop */}
            <Link to="/contact" className="hidden sm:block">
              <Button className="text-primary-foreground font-medium rounded-md px-6 bg-destructive hover:bg-destructive/90 text-base">
                Contact Us
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[350px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map(item => {
                    const path = getPath(item);
                    const active = isActive(path);
                    return (
                      <SheetClose asChild key={item}>
                        <Link 
                          to={path} 
                          className={cn(
                            "font-medium transition-all text-lg py-2 px-3 rounded-md border-b border-border",
                            active 
                              ? "bg-primary text-primary-foreground" 
                              : "text-foreground/80 hover:text-foreground hover:bg-accent"
                          )}
                        >
                          {item}
                        </Link>
                      </SheetClose>
                    );
                  })}
                  <SheetClose asChild>
                    <Link to="/contact" className="mt-4">
                      <Button className="w-full text-primary-foreground font-medium rounded-md px-6 bg-destructive hover:bg-destructive/90 text-base">
                        Contact Us
                      </Button>
                    </Link>
                  </SheetClose>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>;
};
export default Header;