import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import logo from "@/assets/marvelone-logo.svg";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const Header = () => {
  const navItems = ["3D Printing Home", "Construction Tech", "Interior", "Organic Homes", "Project"];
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

          {/* Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map(item => {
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
              return (
                <Link 
                  key={item} 
                  to={getPath(item)} 
                  className="font-medium text-foreground/80 hover:text-foreground transition-colors text-base"
                >
                  {item}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            {/* Contact Button - Desktop */}
            <Link to="/contact" className="hidden sm:block">
              <Button className="text-white font-medium rounded-md px-6 bg-red-600 hover:bg-red-500 text-base">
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
                    return (
                      <SheetClose asChild key={item}>
                        <Link 
                          to={getPath(item)} 
                          className="font-medium text-foreground/80 hover:text-foreground transition-colors text-lg py-2 border-b border-border"
                        >
                          {item}
                        </Link>
                      </SheetClose>
                    );
                  })}
                  <SheetClose asChild>
                    <Link to="/contact" className="mt-4">
                      <Button className="w-full text-white font-medium rounded-md px-6 bg-red-600 hover:bg-red-500 text-base">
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