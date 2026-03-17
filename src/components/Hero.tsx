import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/hero-background-new.jpg";

const Hero = () => {
  const features = [
    { icon: "🏠", label: "3D Printed Homes" },
    { icon: "🤖", label: "Robotic Construction" },
    { icon: "🌿", label: "Organic Sustainable Living" },
    { icon: "🛋️", label: "Smart Interiors" },
  ];

  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/15 to-transparent" />
      </div>
      <div className="relative z-10 container mx-auto px-4">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-8">
            We Together Create
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Architectural Wonders
            </span>
          </h1>
          <div className="space-y-4 mb-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/20 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-xl">
                  {feature.icon}
                </div>
                <span className="text-white text-lg md:text-xl font-bold">
                  • {feature.label}
                </span>
              </div>
            ))}
          </div>
          <Link to="/contact">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              Join with Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
