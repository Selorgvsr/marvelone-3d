import { Button } from "@/components/ui/button";
import heroBackground from "@/assets/hero-background.jpg";
const Hero = () => {
  return <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
          Crafting Tomorrow's Spaces
        </h1>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-8 animate-fade-in">
          Smart, Sustainable, and Wellness-Driven
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 animate-fade-in">
          We transform architectural visions into reality, creating spaces that enhance well-being and sustainability for future generations.
        </p>
      </div>
    </section>;
};
export default Hero;