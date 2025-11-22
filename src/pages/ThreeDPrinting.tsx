import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import {
  Clock,
  DollarSign,
  Leaf,
  Zap,
  Home,
  Brain,
  Building,
  Target,
  Shield,
  Layers,
  Ruler,
  Printer,
  Droplet,
  CheckCircle,
  Wifi,
  Sun,
  Wind,
  Database,
  Activity,
  Award,
  Gauge,
  ThermometerSun,
  Camera,
  FileCheck,
  Bot,
  TrendingDown,
  Sparkles,
} from "lucide-react";
import heroBg from "@/assets/3d-printing-hero.jpg";
import printerWall from "@/assets/3d-printer-wall.jpg";
import sitePrep from "@/assets/site-preparation.jpg";
import printingProcess from "@/assets/printing-process.jpg";
import smartFinishing from "@/assets/smart-finishing.jpg";
import community from "@/assets/3d-community.jpg";
import smartInterior from "@/assets/smart-interior.jpg";
import modularKitchen from "@/assets/modular-kitchen.jpg";
import bedroomComfort from "@/assets/bedroom-comfort.jpg";
import organicInterior from "@/assets/organic-interior.jpg";
import livingRoomLuxury from "@/assets/living-room-luxury.jpg";
import organicWallMaterials from "@/assets/organic-wall-materials.jpg";
import ecoInsulatedStructure from "@/assets/eco-insulated-structure.jpg";
import roboticGreenConstruction from "@/assets/robotic-green-construction.jpg";
import naturalCoolingArchitecture from "@/assets/natural-cooling-architecture.jpg";
import sustainableMidriseFrames from "@/assets/sustainable-midrise-frames.jpg";
import smartOrganicInterior from "@/assets/smart-organic-interior.jpg";
import organic3dPrintingConstruction from "@/assets/organic-3d-printing-construction.jpg";
import organicNaturalMaterials from "@/assets/organic-natural-materials.jpg";
import organicArchitectureDesign from "@/assets/organic-architecture-design.jpg";
import natureIntegratedHome from "@/assets/nature-integrated-home.jpg";
import sustainableConstructionSite from "@/assets/sustainable-construction-site.jpg";
import organicSmartHomeExterior from "@/assets/organic-smart-home-exterior.jpg";
import printedOrganicHome from "@/assets/printed-organic-home.jpg";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
const ThreeDPrinting = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroBg})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            The Future of Home Building
          </h1>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text mb-8 animate-fade-in text-emerald-500">
            3D-Printed Homes
          </h2>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-purple-900">
        {/* Glowing background effects */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse"
            style={{
              animationDelay: "1s",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
              What We Do in{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                3D Printed Home Construction
              </span>
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto rounded-full mt-6"></div>
          </div>

          <div className="max-w-6xl mx-auto space-y-8">
            {[
              {
                text: "We build next-generation homes using advanced robotic 3D printing technology",
                highlight: "next-generation",
                icon: Printer,
              },
              {
                text: "We reduce construction time by up to 70% through automated layer-by-layer printing",
                highlight: "70%",
                icon: Clock,
              },
              {
                text: "We design and print curved, seamless, and highly durable wall structures",
                highlight: "durable",
                icon: Building,
              },
              {
                text: "We use eco-efficient materials that reduce waste and carbon footprint",
                highlight: "eco-efficient",
                icon: Leaf,
              },
              {
                text: "We integrate smart electrical and plumbing pathways inside printed walls",
                highlight: "smart",
                icon: Zap,
              },
              {
                text: "We create ultra-precise structures with ±2 mm accuracy",
                highlight: "±2 mm accuracy",
                icon: Ruler,
              },
              {
                text: "We deliver stronger, safer, and long-lasting monolithic buildings",
                highlight: "stronger, safer",
                icon: Shield,
              },
              {
                text: "We provide futuristic interior designs with printed textures and built-in elements",
                highlight: "futuristic",
                icon: Home,
              },
              {
                text: "We combine smart-home automation to create fully future-ready living spaces",
                highlight: "future-ready",
                icon: Brain,
              },
              {
                text: "We turn digital architectural models into real homes faster, cleaner, and more efficiently",
                highlight: "faster, cleaner",
                icon: Target,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-6 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-emerald-400/50 transition-all duration-500 hover:scale-[1.02] animate-fade-in group"
                style={{
                  animationDelay: `${idx * 0.1}s`,
                }}
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/50 group-hover:shadow-emerald-400/70 transition-shadow">
                  <item.icon className="w-7 h-7 text-white" />
                </div>
                <p className="text-xl md:text-2xl font-semibold text-white leading-relaxed">
                  {item.text.split(item.highlight).map((part, i) =>
                    i === 0 ? (
                      <span key={i}>
                        {part}
                        <span className="relative inline-block">
                          <span className="relative z-10 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent font-bold">
                            {item.highlight}
                          </span>
                          <span className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-teal-300/20 to-cyan-400/20 blur-xl"></span>
                        </span>
                      </span>
                    ) : (
                      part
                    ),
                  )}
                </p>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div
            className="text-center mt-16 animate-fade-in"
            style={{
              animationDelay: "1s",
            }}
          >
            <Button
              size="lg"
              onClick={() =>
                document.getElementById("benefits")?.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                })
              }
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white text-lg px-8 py-6 rounded-full shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-400/70 transition-all duration-300 hover:scale-105"
            >
              Learn More About Our 3D Printing Process →
            </Button>
          </div>
        </div>
      </section>

      {/* Section 1: Revolutionizing Construction */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-emerald-500">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-emerald-500">
                Printed by Robots. Perfected by Design.
              </span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              Our 3D printing homes combine AI automation, robotics, and sustainable materials to build stronger, more
              affordable housing. Every layer is optimized for precision, energy efficiency, and design flexibility.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                icon: Clock,
                title: "Faster Construction",
                desc: "Complete homes within 24–48 hours",
              },
              {
                icon: DollarSign,
                title: "Cost Effective",
                desc: "Save up to 50% on labor and materials",
              },
              {
                icon: Leaf,
                title: "Eco-Friendly",
                desc: "Reduced carbon footprint and waste",
              },
              {
                icon: Zap,
                title: "Superior Quality",
                desc: "Consistent, precision-controlled results",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                style={{
                  animationDelay: `${idx * 0.1}s`,
                }}
                className="border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in bg-gray-900"
              >
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-50">{feature.title}</h3>
                <p className="text-emerald-300">{feature.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
            <img src={printerWall} alt="3D Printer Building Wall" className="w-full h-[500px] object-cover" />
          </div>
        </div>
      </section>

      {/* Section 2: Site Preparation */}

      {/* Section 3: 3D Printing */}

      {/* Section 4: Finishing Touches */}

      {/* Section 5: Why 3D Printing is the Future */}
      <section className="py-20 bg-gradient-to-b from-background via-primary/5 to-background bg-neutral-400">
        <div className="container mx-auto px-4 bg-gray-100">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Transforming How the World <span className="text-red-600">Builds</span>
            </h2>
            <p className="text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
              3D printing isn't just a method — it's a movement toward smarter, faster, and greener construction. Homes
              are designed for resilience, reduced carbon impact, and ultimate comfort.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Leaf,
                title: "Sustainability & Green Materials",
                gradient: "from-green-500/20 via-emerald-500/20 to-teal-500/20",
                iconBg: "bg-green-500/20",
                iconColor: "text-green-400",
                glowColor: "group-hover:shadow-green-500/50",
              },
              {
                icon: Clock,
                title: "10x Faster Build Time",
                gradient: "from-blue-500/20 via-cyan-500/20 to-sky-500/20",
                iconBg: "bg-blue-500/20",
                iconColor: "text-blue-400",
                glowColor: "group-hover:shadow-blue-500/50",
              },
              {
                icon: DollarSign,
                title: "50% Cost Savings",
                gradient: "from-emerald-500/20 via-green-500/20 to-lime-500/20",
                iconBg: "bg-emerald-500/20",
                iconColor: "text-emerald-400",
                glowColor: "group-hover:shadow-emerald-500/50",
              },
              {
                icon: Brain,
                title: "AI-Driven Precision",
                gradient: "from-purple-500/20 via-violet-500/20 to-fuchsia-500/20",
                iconBg: "bg-purple-500/20",
                iconColor: "text-purple-400",
                glowColor: "group-hover:shadow-purple-500/50",
              },
              {
                icon: Building,
                title: "Customizable Architecture",
                gradient: "from-orange-500/20 via-amber-500/20 to-yellow-500/20",
                iconBg: "bg-orange-500/20",
                iconColor: "text-orange-400",
                glowColor: "group-hover:shadow-orange-500/50",
              },
              {
                icon: Home,
                title: "Future-Ready Living",
                gradient: "from-cyan-500/20 via-teal-500/20 to-blue-500/20",
                iconBg: "bg-cyan-500/20",
                iconColor: "text-cyan-400",
                glowColor: "group-hover:shadow-cyan-500/50",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className={`group relative overflow-hidden rounded-3xl p-8 text-center transition-all duration-500 hover:-translate-y-3 animate-fade-in backdrop-blur-sm border border-border/50 bg-gradient-to-br ${feature.gradient} hover:border-primary/30 ${feature.glowColor} hover:shadow-2xl`}
                style={{
                  animationDelay: `${idx * 0.1}s`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80 backdrop-blur-xl bg-slate-950" />
                <div className="relative z-10">
                  <div
                    className={`${feature.iconBg} w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}
                  >
                    <feature.icon
                      className={`w-12 h-12 ${feature.iconColor} transition-transform duration-500 group-hover:scale-110`}
                    />
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </h3>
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

      {/* NEW COMPREHENSIVE SECTION: 3D PRINTING CONSTRUCTION */}

      {/* Title Section */}
      <section className="py-20 bg-gradient-to-b from-background via-primary/10 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%),radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 relative z-10 bg-slate-950">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                Revolutionizing Construction
              </span>
            </h2>
            <p className="text-2xl font-medium text-slate-200">The 3D Printing Advantage</p>
          </div>

          {/* BENEFITS OF 3D-PRINTED HOMES */}
          <div id="benefits" className="mb-20 bg-gray-900">
            <h3 className="text-4xl font-bold text-center mb-12 animate-fade-in text-slate-50">
              <span className="text-emerald-500">Benefits</span> of 3D-Printed Homes
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Clock,
                  title: "Speed",
                  desc: "3–5x faster than traditional construction",
                  color: "from-blue-500 to-cyan-500",
                  iconBg: "bg-blue-500/20",
                  textColor: "text-blue-400",
                },
                {
                  icon: DollarSign,
                  title: "Cost Savings",
                  desc: "30–40% less labor and material waste",
                  color: "from-green-500 to-emerald-500",
                  iconBg: "bg-green-500/20",
                  textColor: "text-green-400",
                },
                {
                  icon: Shield,
                  title: "Strength",
                  desc: "Monolithic structure with fewer joints",
                  color: "from-purple-500 to-violet-500",
                  iconBg: "bg-purple-500/20",
                  textColor: "text-purple-400",
                },
                {
                  icon: Layers,
                  title: "Design Freedom",
                  desc: "Complex curves and custom shapes easily built",
                  color: "from-orange-500 to-amber-500",
                  iconBg: "bg-orange-500/20",
                  textColor: "text-orange-400",
                },
                {
                  icon: Leaf,
                  title: "Eco-Friendly",
                  desc: "Lower carbon footprint, less cement and water",
                  color: "from-teal-500 to-green-500",
                  iconBg: "bg-teal-500/20",
                  textColor: "text-teal-400",
                },
                {
                  icon: Target,
                  title: "Precision",
                  desc: "±2 mm print accuracy",
                  color: "from-red-500 to-rose-500",
                  iconBg: "bg-red-500/20",
                  textColor: "text-red-400",
                },
                {
                  icon: Award,
                  title: "Durability",
                  desc: "80–100 years lifespan",
                  color: "from-yellow-500 to-orange-500",
                  iconBg: "bg-yellow-500/20",
                  textColor: "text-yellow-400",
                },
                {
                  icon: Gauge,
                  title: "Quality",
                  desc: "Consistent, precision-controlled results",
                  color: "from-cyan-500 to-blue-500",
                  iconBg: "bg-cyan-500/20",
                  textColor: "text-cyan-400",
                },
              ].map((benefit, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-muted/90 to-muted/70 border border-border/50 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in"
                  style={{
                    animationDelay: `${idx * 0.1}s`,
                  }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  />
                  <div className="relative z-10 bg-gray-950">
                    <div
                      className={`${benefit.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <benefit.icon className={`w-7 h-7 ${benefit.textColor}`} />
                    </div>
                    <h4 className="text-lg font-bold mb-2 transition-colors text-slate-50">{benefit.title}</h4>
                    <p className="text-sm leading-relaxed text-slate-500">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 2: DESIGN & 3D MODEL CREATION */}
      <section className="py-20 bg-gradient-to-b from-accent/5 via-background to-primary/5 bg-slate-400">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              Design & <span className="text-emerald-500">3D Model Creation</span>
            </h3>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-gradient-to-br from-blue-500/10 via-background to-cyan-500/10 border border-blue-500/20 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 animate-fade-in bg-zinc-950">
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-blue-500/20 p-3 rounded-xl">
                  <Brain className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-2 text-foreground">Architectural Design</h4>
                  <p className="text-foreground/80 leading-relaxed">
                    Use Revit, Rhino, Blender, or AutoCAD 3D for planning floor layout, plumbing, wiring, and
                    ventilation. Every detail is digitally optimized before printing begins.
                  </p>
                </div>
              </div>
            </div>

            <div
              style={{
                animationDelay: "0.1s",
              }}
              className="bg-gradient-to-br from-purple-500/10 via-background to-violet-500/10 border border-purple-500/20 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 animate-fade-in bg-slate-950"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-purple-500/20 p-3 rounded-xl">
                  <Printer className="w-8 h-8 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold mb-2 text-foreground">3D Model Conversion</h4>
                  <p className="text-foreground/80 leading-relaxed">
                    Convert plans into printable formats (.stl / .gcode), define layer height and wall thickness, and
                    test for printability with advanced simulation software.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-yellow-500/10 border-l-4 border-amber-500 rounded-xl p-6 animate-fade-in"
            style={{
              animationDelay: "0.2s",
            }}
          >
            <div className="flex items-start gap-3">
              <span className="text-3xl">💡</span>
              <div>
                <p className="font-bold text-lg mb-1">Pro Tip:</p>
                <p className="text-foreground/80">
                  Avoid sharp corners—curved walls print stronger and look futuristic!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 3: SITE PREPARATION */}
      <section className="py-20 bg-gradient-to-b from-primary/5 via-background to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-emerald-500">Site</span> Preparation
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Ruler,
                title: "Land Leveling",
                desc: "GPS and laser technology ensure perfect foundation alignment",
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: Layers,
                title: "Foundation Building",
                desc: "Advanced curing techniques and modular grid systems",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: Building,
                title: "Printer Setup",
                desc: "Gantry, Robotic Arm, or Mobile printer types configured on-site",
                color: "from-purple-500 to-violet-500",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  animationDelay: `${idx * 0.1}s`,
                }}
                className="group bg-gradient-to-br from-muted/80 to-background border border-border/50 rounded-2xl p-8 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in bg-rose-800"
              >
                <div
                  className={`bg-gradient-to-br ${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-foreground/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHASE 4: 3D PRINTING PROCESS */}
      <section className="py-20 bg-gradient-to-b from-accent/5 via-primary/10 to-background relative overflow-hidden bg-slate-950">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary/20 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-4xl md:text-5xl font-bold mb-4 text-slate-50">
              3D <span className="text-emerald-500">Printing</span> Process
            </h3>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 mb-8">
            {[
              {
                icon: Droplet,
                title: "Prepare Special Concrete Mix",
                desc: "Cement, fly ash, and high-performance admixtures for optimal strength",
                step: "01",
              },
              {
                icon: FileCheck,
                title: "Load Design & Calibrate",
                desc: "Digital blueprint loaded into printer with precision calibration",
                step: "02",
              },
              {
                icon: Layers,
                title: "Layer-by-Layer Printing",
                desc: "Print with embedded conduits for electrical and plumbing systems",
                step: "03",
              },
              {
                icon: Camera,
                title: "Real-Time Monitoring",
                desc: "Sensors and drones provide continuous quality oversight",
                step: "04",
              },
            ].map((step, idx) => (
              <div
                key={idx}
                style={{
                  animationDelay: `${idx * 0.1}s`,
                }}
                className="group flex items-start gap-6 bg-gradient-to-r from-muted/50 to-background border border-border/50 rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-500 hover:-translate-x-2 animate-fade-in bg-red-500"
              >
                <div className="flex-shrink-0">
                  <div className="text-4xl font-bold text-primary/30 mb-2 bg-red-300">{step.step}</div>
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 bg-neutral-950">
                    <step.icon className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-foreground/70 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              animationDelay: "0.4s",
            }}
            className="text-center bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border border-primary/30 rounded-2xl p-6 animate-fade-in bg-red-400"
          >
            <p className="text-xl font-bold text-foreground">
              ⏱ <span className="text-red-600">1,000–1,500 sq. ft</span> printed in{" "}
              <span className="text-red-600">48–72 hours</span>
            </p>
          </div>
        </div>
      </section>

      {/* PHASE 5: POST-PRINT FINISHING */}
      <section className="py-20 bg-gradient-to-b from-background via-accent/5 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              Post-Print <span className="text-emerald-500">Finishing</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Home,
                title: "Roof Installation",
                desc: "Precast or printed roof panels with integrated insulation and waterproofing systems",
                image: "🏗️",
                color: "from-blue-500/20 to-cyan-500/20",
              },
              {
                icon: Droplet,
                title: "Electrical & Plumbing",
                desc: "Embedded conduits allow for minimal cutting. Quick installation of water and power systems",
                image: "⚡",
                color: "from-yellow-500/20 to-orange-500/20",
              },
              {
                icon: Layers,
                title: "Finishing Works",
                desc: "Organic textures, polished concrete, vibrant eco-paints, and sustainable interior finishes",
                image: "🎨",
                color: "from-purple-500/20 to-violet-500/20",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className={`group bg-gradient-to-br ${item.color} backdrop-blur-sm border border-border/50 rounded-3xl p-8 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 animate-fade-in`}
                style={{
                  animationDelay: `${idx * 0.1}s`,
                }}
              >
                <div className="bg-background/50 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-center text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-foreground/70 text-center leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHASE 6: SMART & SUSTAINABLE INTEGRATION */}
      <section className="py-20 bg-gradient-to-b from-primary/5 via-background to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(34,197,94,0.15),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.15),transparent_40%)] bg-emerald-200" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              Smart & <span className="text-emerald-500">Sustainable</span> Integration
            </h3>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Future-ready homes with intelligent systems and eco-friendly solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: Wifi,
                title: "IoT Lighting",
                desc: "Smart automated lighting control",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: Shield,
                title: "Security",
                desc: "AI-powered surveillance systems",
                color: "from-purple-500 to-violet-500",
              },
              {
                icon: Activity,
                title: "EMS",
                desc: "Energy management system",
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: Camera,
                title: "AI Cameras",
                desc: "Intelligent monitoring & analytics",
                color: "from-red-500 to-rose-500",
              },
              {
                icon: Sun,
                title: "Solar Panels",
                desc: "Renewable energy generation",
                color: "from-yellow-500 to-orange-500",
              },
              {
                icon: Droplet,
                title: "Rainwater",
                desc: "Harvesting & filtration system",
                color: "from-cyan-500 to-blue-500",
              },
              {
                icon: Database,
                title: "Hybrid Inverter",
                desc: "Smart power management",
                color: "from-indigo-500 to-purple-500",
              },
              {
                icon: Wind,
                title: "Vertical Garden",
                desc: "Living walls & air purification",
                color: "from-teal-500 to-green-500",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                style={{
                  animationDelay: `${idx * 0.08}s`,
                }}
                className="group bg-gradient-to-br from-muted/50 to-background border border-border/50 rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in bg-stone-950"
              >
                <div
                  className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h4>
                <p className="text-sm text-foreground/70">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHASE 6.5: 3D PRINTED INTERIOR WORKS */}
      <section className="py-20 bg-gradient-to-b from-background via-primary/5 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(6,182,212,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(34,197,94,0.1),transparent_50%)]" />

        <div className="container mx-auto px-4 relative z-10 bg-slate-950">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block px-6 py-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full mb-4 backdrop-blur-sm">
              <span className="text-primary font-bold">INTERIOR INNOVATION</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold mb-6 text-slate-50">
              3D Printed <span className="text-emerald-500">Interior</span> Works
            </h3>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed text-slate-300">
              Revolutionary interior design with seamless 3D-printed walls, furniture, and integrated smart features
            </p>
          </div>

          {/* A. 3D Printed Interior Walls */}
          <div className="mb-20 animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-br from-cyan-500 to-blue-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-slate-50">3D Printed Interior Walls</h4>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                <img src={smartInterior} alt="3D Printed Interior" className="w-full h-[400px] object-cover" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    icon: Brain,
                    title: "Curved Organic Designs",
                    desc: "Flowing architectural forms impossible with traditional methods",
                  },
                  {
                    icon: CheckCircle,
                    title: "Monolithic Finish",
                    desc: "Seamless surfaces with no visible joints",
                  },
                  {
                    icon: Zap,
                    title: "Built-in Features",
                    desc: "Integrated grooves for lights and shelving",
                  },
                  {
                    icon: Activity,
                    title: "Textured Patterns",
                    desc: "Custom surface finishes printed directly",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="group bg-gradient-to-br from-background/80 to-muted/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-red-400"
                  >
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h5 className="font-bold mb-2 text-foreground">{item.title}</h5>
                    <p className="text-sm text-foreground/70">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* B. 3D Printed Furniture Elements */}
          <div className="mb-20 animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-br from-purple-500 to-violet-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <Home className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-slate-50">3D Printed Furniture Elements</h4>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  image: modularKitchen,
                  title: "Modular Kitchen Frames",
                  desc: "Custom printed cabinetry structures",
                  icon: Target,
                },
                {
                  image: bedroomComfort,
                  title: "Feature Walls",
                  desc: "Integrated bedroom design elements",
                  icon: Shield,
                },
                {
                  image: organicInterior,
                  title: "Built-in Seating",
                  desc: "Organic sitting areas and niches",
                  icon: Database,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group bg-gradient-to-br from-muted/60 to-background/80 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="h-48 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h5 className="text-xl font-bold mb-2 text-foreground">{item.title}</h5>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* C. Integrated Lighting and Smart Interiors */}
          <div className="mb-20 animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <Sun className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-slate-50">Integrated Lighting & Smart Interiors</h4>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  icon: Zap,
                  title: "LED in Grooves",
                  desc: "Lighting embedded in printed channels",
                  gradient: "from-yellow-500 to-amber-500",
                },
                {
                  icon: Sun,
                  title: "Ambient Lighting",
                  desc: "In-wall soft illumination systems",
                  gradient: "from-orange-500 to-red-500",
                },
                {
                  icon: Wifi,
                  title: "Motion Control",
                  desc: "Smart sensors for automated lighting",
                  gradient: "from-blue-500 to-cyan-500",
                },
                {
                  icon: Activity,
                  title: "Strip Lighting",
                  desc: "Concealed LED strip integration",
                  gradient: "from-purple-500 to-pink-500",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group bg-gradient-to-br from-muted/50 to-background backdrop-blur-sm border border-border/30 rounded-2xl p-8 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center bg-yellow-500"
                >
                  <div
                    className={`bg-gradient-to-br ${item.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h5 className="text-lg font-bold mb-3 text-foreground">{item.title}</h5>
                  <p className="text-sm text-foreground/70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* D. Interior Surface Finishes */}
          <div className="mb-20 animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <Gauge className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-slate-50">Interior Surface Finishes</h4>
            </div>

            <div className="grid md:grid-cols-5 gap-4">
              {[
                {
                  title: "Polished Concrete",
                  desc: "Smooth modern finish",
                  icon: Award,
                },
                {
                  title: "Texture Prints",
                  desc: "Custom surface patterns",
                  icon: Layers,
                },
                {
                  title: "Matte Mineral",
                  desc: "Premium coating",
                  icon: Shield,
                },
                {
                  title: "Micro-topping",
                  desc: "Ultra-smooth finish",
                  icon: CheckCircle,
                },
                {
                  title: "Lime-plaster Effect",
                  desc: "Natural aesthetic",
                  icon: Leaf,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="group bg-gradient-to-br from-background/90 to-muted/40 backdrop-blur-sm border border-border/40 rounded-xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center bg-emerald-300"
                >
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h5 className="font-bold mb-2 text-sm text-foreground">{item.title}</h5>
                  <p className="text-xs text-foreground/60">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* E. Customizable Interior Themes */}
          <div className="mb-12 animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-br from-pink-500 to-rose-500 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-slate-50">Customizable Interior Themes</h4>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Futuristic Minimal",
                  image: smartInterior,
                  features: [
                    "Smooth white curved surfaces",
                    "Concealed lighting systems",
                    "Minimalist aesthetics",
                    "High-tech integration",
                  ],
                  gradient: "from-blue-500 to-cyan-500",
                  icon: Zap,
                },
                {
                  title: "Earthy Natural",
                  image: organicInterior,
                  features: [
                    "Warm organic textures",
                    "Natural material tones",
                    "Biophilic design",
                    "Sustainable finishes",
                  ],
                  gradient: "from-green-500 to-emerald-500",
                  icon: Leaf,
                },
                {
                  title: "Luxury Modern",
                  image: livingRoomLuxury,
                  features: [
                    "Polished premium finishes",
                    "Sophisticated color palette",
                    "Designer accents",
                    "High-end materials",
                  ],
                  gradient: "from-purple-500 to-pink-500",
                  icon: Award,
                },
              ].map((theme, idx) => (
                <div
                  key={idx}
                  className="group bg-gradient-to-br from-muted/40 to-background/90 backdrop-blur-md border border-border/30 rounded-3xl overflow-hidden hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 bg-emerald-500"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={theme.image}
                      alt={theme.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                    <div
                      className={`absolute top-4 right-4 bg-gradient-to-br ${theme.gradient} w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl group-hover:rotate-12 transition-transform duration-300`}
                    >
                      <theme.icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  <div className="p-8 bg-emerald-200">
                    <h5 className="text-2xl font-bold mb-6 text-foreground">{theme.title}</h5>
                    <ul className="space-y-3">
                      {theme.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-foreground/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center animate-fade-in"></div>
        </div>
      </section>

      {/* PHASE 7: QUALITY CONTROL & COMPLETION */}
      <section className="py-20 bg-gradient-to-b from-accent/5 via-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              Quality Control & <span className="text-emerald-500">Completion</span>
            </h3>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Final testing, certification, and digital twin creation
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[
                {
                  icon: Shield,
                  title: "Strength Testing",
                  desc: "Wall strength tests, load-bearing verification, and structural integrity analysis",
                },
                {
                  icon: Droplet,
                  title: "Waterproofing",
                  desc: "Complete sealing and moisture protection for long-term durability",
                },
                {
                  icon: ThermometerSun,
                  title: "Energy Certification",
                  desc: "Green building certification and energy efficiency ratings",
                },
              ].map((test, idx) => (
                <div
                  key={idx}
                  style={{
                    animationDelay: `${idx * 0.1}s`,
                  }}
                  className="bg-gradient-to-br from-green-500/10 via-background to-emerald-500/10 border border-green-500/20 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in bg-emerald-500"
                >
                  <div className="bg-green-500/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <test.icon className="w-7 h-7 text-green-400" />
                  </div>
                  <h4 className="text-lg font-bold mb-3 text-center text-foreground">{test.title}</h4>
                  <p className="text-sm text-foreground/70 text-center leading-relaxed">{test.desc}</p>
                </div>
              ))}
            </div>

            <div
              className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-2 border-primary/30 rounded-3xl p-8 animate-fade-in"
              style={{
                animationDelay: "0.3s",
              }}
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="bg-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-2xl font-bold mb-4 text-foreground">Final Digital Twin & Cloud Monitoring</h4>
                  <ul className="space-y-3">
                    {[
                      "Complete 3D scan creates a digital twin of the home",
                      "Municipal and structural approvals finalized",
                      "Cloud-based monitoring system activated",
                      "Comprehensive maintenance schedule provided",
                      "Remote diagnostics and health tracking enabled",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div
            className="text-center mt-12 animate-fade-in"
            style={{
              animationDelay: "0.4s",
            }}
          ></div>
        </div>
      </section>

      {/* Organic Home Section */}
      <section className="py-24 bg-gradient-to-b from-background via-emerald-950/20 to-background relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(34,197,94,0.3),transparent_70%),radial-gradient(circle_at_70%_50%,rgba(16,185,129,0.3),transparent_70%)]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 bg-clip-text text-transparent">
                Organic Home
              </span>
              <span className="block mt-2 text-foreground">
                Built with Nature, Printed with Precision
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-foreground/80 max-w-4xl mx-auto leading-relaxed">
              We construct organic homes using advanced 3D printing technology and environmentally safe materials for healthier living.
            </p>
          </div>

          {/* Feature Description Card */}
          <div className="max-w-6xl mx-auto mb-16 animate-fade-in">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500" />
              <div className="relative bg-background/80 backdrop-blur-xl border border-emerald-500/20 rounded-3xl p-8 md:p-12 shadow-2xl">
                <div className="flex items-start gap-6 mb-6">
                  <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
                    <Bot className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                      The Future of Robotic Construction
                    </h3>
                    <div className="h-1 w-24 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full" />
                  </div>
                </div>
                
                <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-6">
                  Experience the future of construction where <span className="text-emerald-500 font-semibold">intelligent robots build with unmatched precision, speed, and consistency</span>. Our advanced robotic ecosystem transforms traditional building into a fully automated, data-driven workflow powered by AI, drones, and smart machinery.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <Zap className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Millimeter Accuracy</h4>
                      <p className="text-sm text-foreground/70">Every stage executed with precision for stronger, safer structures</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">24/7 Operation</h4>
                      <p className="text-sm text-foreground/70">Robots work without fatigue, accelerating timelines dramatically</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <TrendingDown className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Cost Efficiency</h4>
                      <p className="text-sm text-foreground/70">Eliminates errors and reduces manpower needs significantly</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-emerald-500" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Exceptional Quality</h4>
                      <p className="text-sm text-foreground/70">Data-driven workflow ensures excellence at every step</p>
                    </div>
                  </div>
                </div>
                
                <p className="text-base md:text-lg text-foreground/80 leading-relaxed italic">
                  Step into a world where buildings rise seamlessly through automation and engineering excellence. Explore how our robotic construction process reshapes the future of modern infrastructure.
                </p>
              </div>
            </div>
          </div>

          {/* Image Carousel */}
          <div className="max-w-7xl mx-auto mb-12 animate-fade-in">
            <Carousel
              opts={{
                align: "center",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 5000,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent>
                {[
                  {
                    image: organic3dPrintingConstruction,
                    title: "3D Printing Organic Construction",
                    desc: "Advanced robotic systems building with natural materials",
                  },
                  {
                    image: organicNaturalMaterials,
                    title: "Natural Building Materials",
                    desc: "Eco-friendly and sustainable construction resources",
                  },
                  {
                    image: organicArchitectureDesign,
                    title: "Organic Architecture",
                    desc: "Nature-inspired flowing design forms",
                  },
                  {
                    image: natureIntegratedHome,
                    title: "Nature-Integrated Living",
                    desc: "Homes harmoniously blended with natural surroundings",
                  },
                  {
                    image: sustainableConstructionSite,
                    title: "Sustainable Construction",
                    desc: "Green building practices and eco-technologies",
                  },
                  {
                    image: organicSmartHomeExterior,
                    title: "Smart Organic Homes",
                    desc: "Technology meets natural living",
                  },
                  {
                    image: printedOrganicHome,
                    title: "3D Printed Natural Homes",
                    desc: "Precision construction with organic materials",
                  },
                ].map((slide, idx) => (
                  <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3">
                    <div className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:scale-[1.02] border border-emerald-500/10">
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">{slide.title}</h3>
                        <p className="text-sm text-white/90 drop-shadow-md">{slide.desc}</p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12 bg-emerald-600 hover:bg-emerald-700 border-emerald-600 text-white shadow-xl" />
              <CarouselNext className="hidden md:flex -right-12 bg-emerald-600 hover:bg-emerald-700 border-emerald-600 text-white shadow-xl" />
            </Carousel>
          </div>

          {/* CTA Button */}
          <div className="text-center animate-fade-in">
            <Button
              size="lg"
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-10 py-7 text-xl rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-105"
            >
              Explore Organic Homes
            </Button>
          </div>
        </div>
      </section>

      {/* Section 6: Timeline */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4 bg-slate-700">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-50">
              From Blueprint to <span className="text-emerald-500">Reality</span>
            </h2>
            <p className="text-xl max-w-3xl mx-auto text-zinc-950">Four Stages of Smart Construction</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  num: "01",
                  title: "Design & Planning",
                  desc: "Digital models and 3D visualization",
                },
                {
                  num: "02",
                  title: "Site Preparation",
                  desc: "IoT and drone mapping setup",
                },
                {
                  num: "03",
                  title: "3D Printing",
                  desc: "Robotic arms execute automated building",
                },
                {
                  num: "04",
                  title: "Smart Living Unveiled",
                  desc: "Smart interiors and final inspection",
                },
              ].map((stage, idx) => (
                <div
                  key={idx}
                  className="relative animate-fade-in"
                  style={{
                    animationDelay: `${idx * 0.1}s`,
                  }}
                >
                  <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gray-950">
                    <div className="text-6xl font-bold text-primary/30 mb-4">{stage.num}</div>
                    <h3 className="text-2xl font-bold mb-3 text-zinc-50">{stage.title}</h3>
                    <p className="text-emerald-400">{stage.desc}</p>
                  </div>
                  {idx < 3 && <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30" />}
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
              Ready to Build Your <span className="text-emerald-500">Dream Project?</span>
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
