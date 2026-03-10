import heroBackground from "@/assets/construction-tech-hero-new.png";

const Hero = () => {
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-end overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pb-16 md:pb-20">
        <div className="max-w-2xl space-y-6">
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
            We Expert in Robotic
            <br />
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Marvel Construction
            </span>
            <br />
            Technology
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
            Precision robotics, smart engineering, and advanced technology
            transforming the way buildings are created.
          </p>

          {/* Feature List */}
          <div className="space-y-4 pt-4">
            {[
              { icon: "⚙️", text: "AI-Powered Construction Robots" },
              { icon: "🏗️", text: "Faster & Safer Building Process" },
              { icon: "📡", text: "Smart Automation & Digital Control" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-primary/30 bg-primary/10 backdrop-blur-sm group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300">
                  <span className="text-lg">{item.icon}</span>
                </div>
                <span className="text-white/90 text-lg font-medium group-hover:text-primary transition-colors duration-300">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
