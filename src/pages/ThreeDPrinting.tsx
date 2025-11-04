import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Clock, DollarSign, Leaf, Zap, Home, Brain, Building } from "lucide-react";
import heroBg from "@/assets/3d-printing-hero.jpg";
import printerWall from "@/assets/3d-printer-wall.jpg";
import sitePrep from "@/assets/site-preparation.jpg";
import printingProcess from "@/assets/printing-process.jpg";
import smartFinishing from "@/assets/smart-finishing.jpg";
import community from "@/assets/3d-community.jpg";

const ThreeDPrinting = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section 
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.5)), url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="container mx-auto px-4 z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              The Future of Home Building: <span className="text-primary">3D-Printed Homes</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
              Experience the next generation of home construction — faster, greener, and more precise.
              Our robotic 3D printing technology transforms architectural designs into sustainable living spaces with minimal human intervention.
            </p>
            
            {/* Info Tags */}
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="bg-primary/20 backdrop-blur-sm border border-primary/40 px-6 py-3 rounded-full">
                <span className="text-white font-semibold">⚡ 24 hrs Build Time</span>
              </div>
              <div className="bg-primary/20 backdrop-blur-sm border border-primary/40 px-6 py-3 rounded-full">
                <span className="text-white font-semibold">🤖 AI-Driven Precision</span>
              </div>
              <div className="bg-primary/20 backdrop-blur-sm border border-primary/40 px-6 py-3 rounded-full">
                <span className="text-white font-semibold">♻️ Zero Waste Construction</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-6">
                Learn More About 3D Printing
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6">
                Schedule a Visit
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Revolutionizing Construction */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Smart. Sustainable. Seamless.</h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              Our 3D printing homes combine AI automation, robotics, and sustainable materials to build stronger, 
              more affordable housing. Every layer is optimized for precision, energy efficiency, and design flexibility.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { icon: Clock, title: "Faster Construction", desc: "Complete homes within 24–48 hours" },
              { icon: DollarSign, title: "Cost Effective", desc: "Save up to 50% on labor and materials" },
              { icon: Leaf, title: "Eco-Friendly", desc: "Reduced carbon footprint and waste" },
              { icon: Zap, title: "Superior Quality", desc: "Consistent, precision-controlled results" }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className="bg-muted/50 border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-foreground/80">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
            <img src={printerWall} alt="3D Printer Building Wall" className="w-full h-[500px] object-cover" />
          </div>
        </div>
      </section>

      {/* Section 2: Site Preparation */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Precision Groundwork for a <span className="text-primary">Perfect Foundation</span>
              </h2>
              <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
                Before printing begins, the site undergoes detailed preparation using smart surveying and IoT systems. 
                This ensures accuracy, safety, and seamless 3D printing execution.
              </p>
              <ul className="space-y-4">
                {[
                  "Land is leveled and foundation grids are digitally marked",
                  "IoT sensors monitor soil and environmental conditions",
                  "Utility lines are pre-installed with modular access points",
                  "Drone mapping ensures accuracy and safety"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-lg text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
              <img src={sitePrep} alt="Site Preparation" className="w-full h-[500px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: 3D Printing */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
              <img src={printingProcess} alt="Printing Process" className="w-full h-[500px] object-cover" />
            </div>
            <div className="order-1 lg:order-2 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Building with <span className="text-primary">Robotic Precision</span>
              </h2>
              <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
                Using robotic arms and composite materials, structures are printed layer-by-layer under AI supervision. 
                Every second of printing is optimized for accuracy and strength, ensuring long-lasting results.
              </p>
              <ul className="space-y-4">
                {[
                  "Robotic arms extrude concrete and composite layers in real-time",
                  "AI dynamically adjusts print speed and material density",
                  "Embedded conduits and insulation are printed inline",
                  "Minimal human intervention ensures safe and efficient work"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-lg text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Finishing Touches */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Where Innovation Meets <span className="text-primary">Comfort</span>
              </h2>
              <p className="text-xl text-foreground/80 mb-8 leading-relaxed">
                Every home is completed with precision finishes that promote sustainability, health, and convenience. 
                Biophilic interiors, smart appliances, and wellness systems transform living into an eco-conscious experience.
              </p>
              <ul className="space-y-4">
                {[
                  "Smart home systems for climate, lighting, and security",
                  "Interiors with organic textures and green design elements",
                  "Air and water quality monitors calibrated",
                  "AR-assisted client walkthroughs for personalized validation"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-lg text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
              <img src={smartFinishing} alt="Smart Home Interior" className="w-full h-[500px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Why 3D Printing is the Future */}
      <section className="py-20 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Transforming How the World <span className="text-primary">Builds</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              3D printing isn't just a method — it's a movement toward smarter, faster, and greener construction. 
              Homes are designed for resilience, reduced carbon impact, and ultimate comfort.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Leaf, title: "Sustainability & Green Materials", gradient: "from-green-500/20 via-emerald-500/20 to-teal-500/20", iconBg: "bg-green-500/20", iconColor: "text-green-400", glowColor: "group-hover:shadow-green-500/50" },
              { icon: Clock, title: "10x Faster Build Time", gradient: "from-blue-500/20 via-cyan-500/20 to-sky-500/20", iconBg: "bg-blue-500/20", iconColor: "text-blue-400", glowColor: "group-hover:shadow-blue-500/50" },
              { icon: DollarSign, title: "50% Cost Savings", gradient: "from-emerald-500/20 via-green-500/20 to-lime-500/20", iconBg: "bg-emerald-500/20", iconColor: "text-emerald-400", glowColor: "group-hover:shadow-emerald-500/50" },
              { icon: Brain, title: "AI-Driven Precision", gradient: "from-purple-500/20 via-violet-500/20 to-fuchsia-500/20", iconBg: "bg-purple-500/20", iconColor: "text-purple-400", glowColor: "group-hover:shadow-purple-500/50" },
              { icon: Building, title: "Customizable Architecture", gradient: "from-orange-500/20 via-amber-500/20 to-yellow-500/20", iconBg: "bg-orange-500/20", iconColor: "text-orange-400", glowColor: "group-hover:shadow-orange-500/50" },
              { icon: Home, title: "Future-Ready Living", gradient: "from-cyan-500/20 via-teal-500/20 to-blue-500/20", iconBg: "bg-cyan-500/20", iconColor: "text-cyan-400", glowColor: "group-hover:shadow-cyan-500/50" }
            ].map((feature, idx) => (
              <div 
                key={idx}
                className={`group relative overflow-hidden rounded-3xl p-8 text-center transition-all duration-500 hover:-translate-y-3 animate-fade-in backdrop-blur-sm border border-border/50 bg-gradient-to-br ${feature.gradient} hover:border-primary/30 ${feature.glowColor} hover:shadow-2xl`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80 backdrop-blur-xl" />
                <div className="relative z-10">
                  <div className={`${feature.iconBg} w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                    <feature.icon className={`w-12 h-12 ${feature.iconColor} transition-transform duration-500 group-hover:scale-110`} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">{feature.title}</h3>
                  <div className="mt-4 h-1 w-16 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
            <img src={community} alt="3D Printed Community" className="w-full h-[500px] object-cover" />
          </div>
        </div>
      </section>

      {/* Section 6: Timeline */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              From Blueprint to <span className="text-primary">Reality</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto">Four Stages of Smart Construction</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { num: "01", title: "Design & Planning", desc: "Digital models and 3D visualization" },
                { num: "02", title: "Site Preparation", desc: "IoT and drone mapping setup" },
                { num: "03", title: "3D Printing", desc: "Robotic arms execute automated building" },
                { num: "04", title: "Finishing Touches", desc: "Smart interiors and final inspection" }
              ].map((stage, idx) => (
                <div 
                  key={idx}
                  className="relative animate-fade-in"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                    <div className="text-6xl font-bold text-primary/30 mb-4">{stage.num}</div>
                    <h3 className="text-2xl font-bold mb-3">{stage.title}</h3>
                    <p className="text-foreground/80">{stage.desc}</p>
                  </div>
                  {idx < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Build Your <span className="text-primary">Dream Project?</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              Get in touch with us to explore how 3D printing technology can transform your vision into reality.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ThreeDPrinting;
