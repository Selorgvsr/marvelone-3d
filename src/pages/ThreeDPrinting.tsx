import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Clock, DollarSign, Leaf, Zap, Home, Brain, Building, Target, Shield, Layers, Ruler, Printer, Droplet, CheckCircle, Wifi, Sun, Wind, Database, Activity, Award, Gauge, ThermometerSun, Camera, FileCheck, Bot, TrendingDown, Sparkles } from "lucide-react";
import heroVideo from "@/assets/3d-printing-hero-video.mp4";
import concreteMixingImg from "@/assets/3d-concrete-mixing.jpg";
import designCalibrateImg from "@/assets/3d-design-calibrate.jpg";
import layerPrintingImg from "@/assets/3d-layer-printing.jpg";
import realtimeMonitoringImg from "@/assets/3d-realtime-monitoring.jpg";
import excavationGrading from "@/assets/excavation-grading.jpg";
import foundationConcrete from "@/assets/foundation-concrete.jpg";
import wallPrintingRobot from "@/assets/3d-wall-printing-robot.jpg";
import printerWall from "@/assets/3d-printer-wall.jpg";
import sitePrep from "@/assets/site-preparation.jpg";
import printingProcess from "@/assets/printing-process.jpg";
import smartFinishing from "@/assets/smart-finishing.png";
import community from "@/assets/3d-community.jpg";
import communityNew from "@/assets/3d-community-new.jpg";
import smartInterior from "@/assets/smart-interior.jpg";
import modularKitchen from "@/assets/modular-kitchen.jpg";
import bedroomComfort from "@/assets/bedroom-comfort.jpg";
import featureWallsFurniture from "@/assets/feature-walls-furniture.jpg";
import organicInterior from "@/assets/organic-interior.jpg";
import builtinSeatingFurniture from "@/assets/builtin-seating-furniture.jpg";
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
import rooftopSolar from "@/assets/rooftop-solar.jpg";
import organicGardenCottage from "@/assets/organic-garden-cottage.jpg";
import woodenTimberHouse from "@/assets/wooden-timber-house.jpg";
import woodenInteriorLiving from "@/assets/wooden-interior-living.jpg";
import jungleBrickHome from "@/assets/jungle-brick-home.jpg";
import modernNatureHome from "@/assets/modern-nature-home.png";
import mediterraneanTerraceHome from "@/assets/mediterranean-terrace-home.jpg";
import timberDeckHouse from "@/assets/timber-deck-house.jpg";
import robotElectricalPlumbing from "@/assets/robot-electrical-plumbing.jpg";
import roboticPrintingImg from "@/assets/3d-robotic-printing.jpg";
import robotGantryImg from "@/assets/3d-printing-robot-gantry.jpg";
import fastConstructionImg from "@/assets/3d-fast-construction.jpg";
import curvedWallsImg from "@/assets/3d-curved-walls.jpg";
import ecoMaterialsImg from "@/assets/3d-eco-materials.jpg";
import smartUtilitiesImg from "@/assets/3d-smart-utilities.jpg";
import precisionBuildImg from "@/assets/3d-precision-build.jpg";
import monolithicBuildingImg from "@/assets/3d-monolithic-building.jpg";
import futuristicInteriorImg from "@/assets/3d-futuristic-interior.jpg";
import smartHomeImg from "@/assets/3d-smart-home.jpg";
import digitalToRealImg from "@/assets/3d-digital-to-real.jpg";
import digitalArchitecturalModelImg from "@/assets/digital-architectural-model.jpg";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
const ThreeDPrinting = () => {
  return <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - Video Background */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0">
          <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover">
          
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/10 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#030712]/80"></div>
        </div>

        {/* Animated decorative elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 right-20 w-72 h-72 bg-primary/15 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-accent/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: "2s" }}></div>
        </div>

        {/* Content - Right aligned with slide-in animation */}
        <div className="relative z-10 container mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex flex-col items-end text-right max-w-2xl ml-auto"
        style={{
          animation: "slideInRight 1s cubic-bezier(0.16, 1, 0.3, 1) forwards"
        }}>
          
            {/* Badge */}
            <div
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
            style={{ animation: "slideInRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both" }}>
            
              <Printer className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-white/90 tracking-[0.2em] uppercase">Next-Gen Construction</span>
            </div>

            <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[0.95]"
            style={{ animation: "slideInRight 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both" }}>
            
              <span className="bg-gradient-to-r from-primary via-accent to-emerald-400 bg-clip-text text-primary-foreground">
                3D Printing Home
              </span>
            </h1>

            {/* Stats bar */}
            













          
          </div>
        </div>

        {/* Bottom full-width description banner */}
        <div className="absolute bottom-0 left-0 right-0 z-10"
      style={{ animation: "slideInRight 1s cubic-bezier(0.16, 1, 0.3, 1) 1s both" }}>
          <div className="bg-gradient-to-r from-primary/20 via-accent/15 to-primary/20 backdrop-blur-xl border-t border-white/10">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 py-5">
              <p className="text-base font-bold text-white tracking-wide text-center leading-relaxed md:text-2xl lg:text-3xl">
                We Build in Just Months
              </p>
              <p className="text-base font-bold text-white tracking-wide text-center leading-relaxed md:text-2xl lg:text-3xl mt-2">
                <span className="bg-gradient-to-r from-primary via-accent to-emerald-400 bg-clip-text text-transparent">Stunning Interior & Exterior Aesthetic Design</span>
              </p>
              <p className="text-base font-bold text-white tracking-wide text-center leading-relaxed md:text-2xl lg:text-3xl mt-2">
                <span className="bg-gradient-to-r from-accent via-primary to-emerald-400 bg-clip-text text-transparent">Modern Architectural Curves, Elegance & Cost Saving </span>
              </p>
              <div className="flex justify-center mt-6">
                <Button
                variant="hero"
                size="lg"
                className="text-lg px-8 py-6"
                onClick={() => window.location.href = '/contact'}>
                
                  Join with Us
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
            <div className="w-1 h-3 bg-primary rounded-full"></div>
          </div>
        </div>

        {/* Slide-in keyframes */}
        <style>{`
          @keyframes slideInRight {
            from {
              opacity: 0;
              transform: translateX(80px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
        `}</style>
      </section>

      {/* What We Do Section */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-purple-900">
        {/* Glowing background effects */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse" style={{
          animationDelay: "1s"
        }}></div>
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

          <div className="max-w-7xl mx-auto space-y-6">
            {[{
            text: "We build next-generation homes using advanced robotic 3D printing technology",
            highlight: "next-generation",
            icon: Printer,
            image: roboticPrintingImg
          }, {
            text: "We reduce construction time by up to 70% through automated layer-by-layer printing",
            highlight: "70%",
            icon: Clock,
            image: fastConstructionImg
          }, {
            text: "We design and print curved, seamless, and highly durable wall structures",
            highlight: "durable",
            icon: Building,
            image: curvedWallsImg
          }, {
            text: "We use eco-efficient materials that reduce waste and carbon footprint",
            highlight: "eco-efficient",
            icon: Leaf,
            image: ecoMaterialsImg
          }, {
            text: "We integrate smart electrical and plumbing pathways inside printed walls",
            highlight: "smart",
            icon: Zap,
            image: smartUtilitiesImg
          }, {
            text: "We create ultra-precise structures with ±2 mm accuracy",
            highlight: "±2 mm accuracy",
            icon: Ruler,
            image: precisionBuildImg
          }, {
            text: "We deliver stronger, safer, and long-lasting monolithic buildings",
            highlight: "stronger, safer",
            icon: Shield,
            image: monolithicBuildingImg
          }, {
            text: "We provide futuristic interior designs with printed textures and built-in elements",
            highlight: "futuristic",
            icon: Home,
            image: futuristicInteriorImg
          }, {
            text: "We combine smart-home automation to create fully future-ready living spaces",
            highlight: "future-ready",
            icon: Brain,
            image: smartHomeImg
          }, {
            text: "We turn digital architectural models into real homes faster, cleaner, and more efficiently",
            highlight: "faster, cleaner",
            icon: Target,
            image: digitalToRealImg
          }].map((item, idx) =>
          <div
            key={idx}
            className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-stretch gap-0 rounded-2xl overflow-hidden bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-emerald-400/50 transition-all duration-500 hover:scale-[1.01] animate-fade-in group`}
            style={{ animationDelay: `${idx * 0.1}s` }}>
            
                {/* Text Content - Left/Right alternating */}
                <div className="flex-1 flex items-center p-8 md:p-10">
                  <div className="flex items-start gap-5">
                    <div className="flex-shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/50 group-hover:shadow-emerald-400/70 transition-shadow">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <p className="text-lg md:text-xl lg:text-2xl font-bold text-white leading-relaxed">
                      {item.text.split(item.highlight).map((part, i) =>
                  i === 0 ?
                  <span key={i}>
                            {part}
                            <span className="relative inline-block">
                              <span className="relative z-10 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent font-extrabold">
                                {item.highlight}
                              </span>
                              <span className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-teal-300/20 to-cyan-400/20 blur-xl"></span>
                            </span>
                          </span> :
                  part
                  )}
                    </p>
                  </div>
                </div>
                {/* Image - Right/Left alternating */}
                <div className="w-full md:w-[45%] lg:w-[40%] flex-shrink-0 overflow-hidden">
                  <img
                src={item.image}
                alt={item.text}
                className="w-full h-48 md:h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy" />
              
                </div>
              </div>
          )}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 animate-fade-in" style={{
          animationDelay: "1s"
        }}>
            <Button size="lg" onClick={() => document.getElementById("benefits")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
          })} className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white text-lg px-8 py-6 rounded-full shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-400/70 transition-all duration-300 hover:scale-105">
              Learn More About Our 3D Printing Process →
            </Button>
          </div>
        </div>
      </section>

      {/* Section 1: Revolutionizing Construction */}
      <section className="relative overflow-hidden">
        <div className="relative h-[600px] md:h-[700px]">
          <img
          alt="3D Printer Building Wall"
          className="w-full h-full object-cover"
          src="/lovable-uploads/f37d389f-013f-4e38-b574-24bafe381bc8.png" />
        
          {/* Dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          
          {/* Text overlay */}
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-16 md:pb-20">
              <div className="max-w-3xl animate-fade-in">
                <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-6 border border-primary/30 backdrop-blur-sm">
                  REVOLUTIONARY CONSTRUCTION
                </span>
                <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
                  Printed by Robots. <br />
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    Perfected by Design.
                  </span>
                </h2>
                <p className="text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
                  Our 3D printing homes combine AI automation, robotics, and sustainable materials to build stronger, more
                  affordable housing. Every layer is optimized for precision, energy efficiency, and design flexibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Site Preparation */}

      {/* Section 3: 3D Printing */}

      {/* Section 4: Finishing Touches */}

      {/* Section 5: Why 3D Printing is the Future */}
      <section className="py-24 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-red-950/30 to-slate-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-red-600/20 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-orange-600/15 via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-fade-in">
            <span className="inline-block px-4 py-2 rounded-full bg-red-600/20 text-red-400 text-sm font-semibold mb-6 border border-red-500/30">
              THE FUTURE IS HERE
            </span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">
              Transforming How the World <br />
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">Builds</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              3D printing isn't just a method — it's a movement toward smarter, faster, and greener construction. Homes
              are designed for resilience, reduced carbon impact, and ultimate comfort.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[{
            icon: Leaf,
            title: "Sustainability & Green Materials",
            gradient: "from-emerald-600 to-teal-600",
            bgGradient: "from-emerald-500/10 to-teal-500/10",
            borderColor: "border-emerald-500/30 hover:border-emerald-400/60"
          }, {
            icon: Clock,
            title: "10x Faster Build Time",
            gradient: "from-blue-600 to-cyan-600",
            bgGradient: "from-blue-500/10 to-cyan-500/10",
            borderColor: "border-blue-500/30 hover:border-blue-400/60"
          }, {
            icon: DollarSign,
            title: "50% Cost Savings",
            gradient: "from-amber-600 to-yellow-600",
            bgGradient: "from-amber-500/10 to-yellow-500/10",
            borderColor: "border-amber-500/30 hover:border-amber-400/60"
          }, {
            icon: Brain,
            title: "AI-Driven Precision",
            gradient: "from-purple-600 to-pink-600",
            bgGradient: "from-purple-500/10 to-pink-500/10",
            borderColor: "border-purple-500/30 hover:border-purple-400/60"
          }, {
            icon: Building,
            title: "Customizable Architecture",
            gradient: "from-red-600 to-orange-600",
            bgGradient: "from-red-500/10 to-orange-500/10",
            borderColor: "border-red-500/30 hover:border-red-400/60"
          }, {
            icon: Home,
            title: "Future-Ready Living",
            gradient: "from-cyan-600 to-sky-600",
            bgGradient: "from-cyan-500/10 to-sky-500/10",
            borderColor: "border-cyan-500/30 hover:border-cyan-400/60"
          }].map((feature, idx) => <div key={idx} className={`group relative overflow-hidden rounded-2xl p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] animate-fade-in backdrop-blur-md border ${feature.borderColor} bg-gradient-to-br ${feature.bgGradient} bg-slate-900/50 hover:shadow-2xl hover:shadow-red-500/10`} style={{
            animationDelay: `${idx * 0.1}s`
          }}>
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 to-transparent" />
                
                <div className="relative z-10">
                  <div className={`bg-gradient-to-br ${feature.gradient} w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg shadow-black/30`}>
                    <feature.icon className="w-10 h-10 text-white transition-transform duration-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-red-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <div className="mt-4 h-1 w-16 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
              </div>)}
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl animate-fade-in">
            <img alt="3D Printed Community" className="w-full h-[500px] object-cover" src="/lovable-uploads/70a05b26-fc36-4626-9430-d1676d24343c.png" />
          </div>
        </div>
      </section>

      {/* NEW COMPREHENSIVE SECTION: 3D PRINTING CONSTRUCTION */}

      {/* Title Section */}
      <section className="py-24 relative overflow-hidden bg-[#030712]">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-[120px] animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[150px] animate-float" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[200px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className="text-center mb-20 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-6">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-300 text-sm font-medium tracking-wide uppercase">Next-Gen Technology</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Revolutionizing</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">
                Construction
              </span>
            </h2>
            <p className="text-xl max-w-2xl mx-auto text-primary-foreground">Discover the game-changing advantages of 3D-printed homes</p>
          </div>

          {/* Bento Grid Benefits */}
          <div id="benefits" className="mb-8">
            <div className="grid grid-cols-1 gap-4">
              {/* Row 1: Speed - Full Width */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-blue-950/80 via-[#0a1628] to-cyan-950/50 p-8 hover:border-cyan-500/40 transition-all duration-700 hover:shadow-[0_0_60px_-12px_rgba(6,182,212,0.3)]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/20 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative z-10 flex items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                      <Clock className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold text-white mb-1">Speed</h3>
                      <p className="text-slate-300 text-lg leading-relaxed">3D printing in home construction achieves up to 5x speed reductions in project timelines by automating wall extrusion, minimizing labor, and enabling continuous operation, often slashing weeks or months off traditional builds. ​ ​ 



                    </p>
                    </div>
                  </div>
                  <div className="flex items-end gap-3 shrink-0 hidden sm:flex">
                    <span className="text-6xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">5×</span>
                    <span className="text-slate-400 text-sm pb-2">Faster Build</span>
                  </div>
                </div>
              </div>

              {/* Row 2: Cost Saving, Strength, Design Freedom */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-950/80 to-[#0a1628] p-6 hover:border-emerald-500/40 transition-all duration-500 hover:shadow-[0_0_40px_-12px_rgba(16,185,129,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <DollarSign className="w-6 h-6 text-emerald-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Cost Savings</h4>
                    <p className="text-slate-400 text-sm">30–40% less labor and material waste</p>
                    <div className="mt-3 text-3xl font-black text-emerald-400">40%</div>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/80 to-[#0a1628] p-6 hover:border-violet-500/40 transition-all duration-500 hover:shadow-[0_0_40px_-12px_rgba(139,92,246,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Shield className="w-6 h-6 text-violet-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Strength</h4>
                    <p className="text-slate-400 text-sm">Monolithic structure with fewer joints</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-amber-950/80 to-[#0a1628] p-6 hover:border-amber-500/40 transition-all duration-500 hover:shadow-[0_0_40px_-12px_rgba(245,158,11,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Layers className="w-6 h-6 text-amber-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Design Freedom</h4>
                    <p className="text-slate-400 text-sm">Complex curves and custom shapes easily built</p>
                  </div>
                </div>
              </div>

              {/* Row 3: Eco-Friendly, Durability, Quality */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-teal-950/80 to-[#0a1628] p-6 hover:border-teal-500/40 transition-all duration-500 hover:shadow-[0_0_40px_-12px_rgba(20,184,166,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Leaf className="w-6 h-6 text-teal-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Eco-Friendly</h4>
                    <p className="text-slate-400 text-sm">Lower carbon footprint, less cement and water</p>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-yellow-950/80 to-[#0a1628] p-6 hover:border-yellow-500/40 transition-all duration-500 hover:shadow-[0_0_40px_-12px_rgba(234,179,8,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Award className="w-6 h-6 text-yellow-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Durability</h4>
                    <p className="text-slate-400 text-sm">80–100 years lifespan</p>
                    <div className="mt-2 text-2xl font-black text-yellow-400">100yr</div>
                  </div>
                </div>
                <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sky-950/80 to-[#0a1628] p-6 hover:border-sky-500/40 transition-all duration-500 hover:shadow-[0_0_40px_-12px_rgba(14,165,233,0.3)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Gauge className="w-6 h-6 text-sky-400" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">Quality</h4>
                    <p className="text-slate-400 text-sm">Consistent, precision-controlled results</p>
                  </div>
                </div>
              </div>

              {/* Row 4: Precision - Full Width */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-rose-950/60 via-[#0a1628] to-pink-950/60 p-6 hover:border-rose-500/40 transition-all duration-500 hover:shadow-[0_0_40px_-12px_rgba(244,63,94,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-r from-rose-500/10 via-transparent to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10 flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center shrink-0 shadow-lg shadow-rose-500/20 group-hover:scale-110 transition-transform duration-300">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white mb-1">Precision</h4>
                    <p className="text-slate-400 text-sm">±2 mm print accuracy for flawless construction .3D printing in home construction achieves high precision through computer-controlled extrusion of concrete layers, typically within millimeters, enabling complex geometries without traditional formwork errors.   </p>
                  </div>
                  <span className="text-4xl font-black text-rose-400 hidden sm:block">±2mm</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 2: DESIGN & 3D MODEL CREATION */}
      <section className="py-20 bg-gradient-to-b from-accent/5 via-background to-primary/5 bg-slate-400">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-5xl md:text-7xl font-black mb-3 tracking-tight">
              Design — <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">Reality</span>
            </h3>
            <p className="text-lg md:text-2xl font-semibold tracking-[0.2em] uppercase text-foreground/60">
              Modern Tech Robotics Construction
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-8 text-primary">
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

            <div style={{ animationDelay: "0.1s" }} className="bg-gradient-to-br from-purple-500/10 via-background to-violet-500/10 border border-purple-500/20 rounded-3xl p-8 hover:shadow-2xl transition-all duration-500 animate-fade-in bg-slate-950">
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

          <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-yellow-500/10 border-l-4 border-amber-500 rounded-xl p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="flex flex-col items-center text-center gap-2">
              
              
              <p className="text-foreground/80 text-2xl font-semibold">
                Avoid sharp corners—curved walls print stronger and look futuristic!
              </p>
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
            {[{
            icon: Ruler,
            title: "Land Leveling",
            desc: "GPS and laser technology ensure perfect foundation alignment",
            color: "from-green-500 to-emerald-500",
            image: excavationGrading
          }, {
            icon: Layers,
            title: "Foundation Building",
            desc: "Advanced curing techniques and modular grid systems",
            color: "from-blue-500 to-cyan-500",
            image: foundationConcrete
          }, {
            icon: Building,
            title: "Printer Setup",
            desc: "Gantry, Robotic Arm, or Mobile printer types configured on-site",
            color: "from-purple-500 to-violet-500",
            image: wallPrintingRobot
          }].map((item, idx) => <div key={idx} style={{
            animationDelay: `${idx * 0.1}s`
          }} className="group bg-gradient-to-br from-muted/80 to-background border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in">
                <div className="h-48 overflow-hidden">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-8 bg-popover-foreground">
                  <div className={`bg-gradient-to-br ${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-3 transition-colors text-secondary-foreground">
                    {item.title}
                  </h4>
                  <p className="leading-relaxed text-primary-foreground">{item.desc}</p>
                </div>
              </div>)}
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

          <div className="max-w-6xl mx-auto space-y-8 mb-8">
            {[{
            icon: Droplet,
            title: "Prepare Special Concrete Mix",
            desc: "Cement, fly ash, and high-performance admixtures for optimal strength",
            step: "01",
            image: concreteMixingImg
          }, {
            icon: FileCheck,
            title: "Load Design & Calibrate",
            desc: "Digital blueprint loaded into printer with precision calibration",
            step: "02",
            image: designCalibrateImg
          }, {
            icon: Layers,
            title: "Layer-by-Layer Printing",
            desc: "Print with embedded conduits for electrical and plumbing systems",
            step: "03",
            image: layerPrintingImg
          }, {
            icon: Camera,
            title: "Real-Time Monitoring",
            desc: "Sensors and drones provide continuous quality oversight",
            step: "04",
            image: realtimeMonitoringImg
          }].map((step, idx) =>
          <div key={idx} style={{ animationDelay: `${idx * 0.1}s` }}
          className="group grid md:grid-cols-2 gap-6 bg-gradient-to-r from-muted/50 to-background border border-border/50 rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-500 animate-fade-in">
                <div className="flex items-center gap-6 h-full">
                  <div className="flex-shrink-0">
                    <div className="text-4xl font-bold mb-2 text-primary-foreground">{step.step}</div>
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 bg-neutral-950">
                      <step.icon className="w-7 h-7 text-primary" />
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <h4 className="font-bold mb-2 text-foreground group-hover:text-primary transition-colors text-4xl">
                      {step.title}
                    </h4>
                    <p className="leading-relaxed text-primary-foreground text-2xl">{step.desc}</p>
                  </div>
                </div>
                <div className="rounded-2xl overflow-hidden">
                  <img src={step.image} alt={step.title} className="w-full h-48 md:h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500" />
                </div>
              </div>
          )}
          </div>

          <div style={{
          animationDelay: "0.4s"
        }} className="text-center bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border border-primary/30 rounded-2xl p-6 animate-fade-in bg-primary-foreground">
            <p className="text-lg text-foreground leading-relaxed">
              Home is printed in days, not months—beautiful organic curves, integrated smart systems, lower energy bills, and a healthier, eco-friendly living environment.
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
            {[{
            icon: Home,
            title: "Roof Installation",
            desc: "Precast or printed roof panels with integrated insulation and waterproofing systems",
            image: rooftopSolar,
            color: "from-blue-500/20 to-cyan-500/20"
          }, {
            icon: Droplet,
            title: "Electrical & Plumbing",
            desc: "Embedded conduits allow for minimal cutting. Quick installation of water and power systems",
            image: robotElectricalPlumbing,
            color: "from-yellow-500/20 to-orange-500/20"
          }, {
            icon: Layers,
            title: "Finishing Works",
            desc: "Organic textures, polished concrete, vibrant eco-paints, and sustainable interior finishes",
            image: smartFinishing,
            color: "from-purple-500/20 to-violet-500/20"
          }].map((item, idx) => <div key={idx} className={`group bg-gradient-to-br ${item.color} backdrop-blur-sm border border-border/50 rounded-3xl p-8 hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 animate-fade-in`} style={{
            animationDelay: `${idx * 0.1}s`
          }}>
                <div className="rounded-2xl overflow-hidden mb-6">
                  <img src={item.image} alt={item.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 bg-card-foreground" />
                </div>
                <div className="bg-background/50 w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-xl font-bold mb-3 text-center text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-foreground/70 text-center leading-relaxed">{item.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {/* PHASE 6: SMART & SUSTAINABLE INTEGRATION */}
      <section className="py-20 bg-gradient-to-b from-primary/5 via-background to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(34,197,94,0.15),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.15),transparent_40%)] bg-emerald-700" />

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
            {[{
            icon: Wifi,
            title: "IoT Lighting",
            desc: "Smart automated lighting control",
            color: "from-blue-500 to-cyan-500"
          }, {
            icon: Shield,
            title: "Security",
            desc: "AI-powered surveillance systems",
            color: "from-purple-500 to-violet-500"
          }, {
            icon: Activity,
            title: "EMS",
            desc: "Energy management system",
            color: "from-green-500 to-emerald-500"
          }, {
            icon: Camera,
            title: "AI Cameras",
            desc: "Intelligent monitoring & analytics",
            color: "from-red-500 to-rose-500"
          }, {
            icon: Sun,
            title: "Solar Panels",
            desc: "Renewable energy generation",
            color: "from-yellow-500 to-orange-500"
          }, {
            icon: Droplet,
            title: "Rainwater",
            desc: "Harvesting & filtration system",
            color: "from-cyan-500 to-blue-500"
          }, {
            icon: Database,
            title: "Hybrid Inverter",
            desc: "Smart power management",
            color: "from-indigo-500 to-purple-500"
          }, {
            icon: Wind,
            title: "Vertical Garden",
            desc: "Living walls & air purification",
            color: "from-teal-500 to-green-500"
          }].map((feature, idx) => <div key={idx} style={{
            animationDelay: `${idx * 0.08}s`
          }} className="group bg-gradient-to-br from-muted/50 to-background border border-border/50 rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 animate-fade-in bg-stone-950">
                <div className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h4>
                <p className="text-sm text-foreground/70">{feature.desc}</p>
              </div>)}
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
                <img alt="3D Printed Interior" className="w-full h-[400px] object-cover" src="/lovable-uploads/6b1f3979-4a44-4146-821c-f5c6746cfcae.png" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[{
                icon: Brain,
                title: "Curved Organic Designs",
                desc: "Flowing architectural forms impossible with traditional methods"
              }, {
                icon: CheckCircle,
                title: "Monolithic Finish",
                desc: "Seamless surfaces with no visible joints"
              }, {
                icon: Zap,
                title: "Built-in Features",
                desc: "Integrated grooves for lights and shelving"
              }, {
                icon: Activity,
                title: "Textured Patterns",
                desc: "Custom surface finishes printed directly"
              }].map((item, idx) => <div key={idx} className="group bg-gradient-to-br from-background/80 to-muted/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-red-400">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h5 className="font-bold mb-2 text-foreground">{item.title}</h5>
                    <p className="text-sm text-foreground/70">{item.desc}</p>
                  </div>)}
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
              {[{
              image: modularKitchen,
              title: "Modular Kitchen Frames",
              desc: "Custom printed cabinetry structures",
              icon: Target
            }, {
              image: featureWallsFurniture,
              title: "Feature Walls",
              desc: "Integrated bedroom design elements",
              icon: Shield
            }, {
              image: builtinSeatingFurniture,
              title: "Built-in Seating",
              desc: "Organic sitting areas and niches",
              icon: Database
            }].map((item, idx) => <div key={idx} className="group bg-gradient-to-br from-muted/60 to-background/80 backdrop-blur-sm border border-border/50 rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <div className="bg-gradient-to-br from-primary/10 to-accent/10 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h5 className="text-xl font-bold mb-2 text-foreground">{item.title}</h5>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                </div>)}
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
              {[{
              icon: Zap,
              title: "LED in Grooves",
              desc: "Lighting embedded in printed channels",
              gradient: "from-yellow-500 to-amber-500"
            }, {
              icon: Sun,
              title: "Ambient Lighting",
              desc: "In-wall soft illumination systems",
              gradient: "from-orange-500 to-red-500"
            }, {
              icon: Wifi,
              title: "Motion Control",
              desc: "Smart sensors for automated lighting",
              gradient: "from-blue-500 to-cyan-500"
            }, {
              icon: Activity,
              title: "Strip Lighting",
              desc: "Concealed LED strip integration",
              gradient: "from-purple-500 to-pink-500"
            }].map((item, idx) => <div key={idx} className="group bg-gradient-to-br from-muted/50 to-background backdrop-blur-sm border border-border/30 rounded-2xl p-8 hover:border-primary/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center bg-yellow-500">
                  <div className={`bg-gradient-to-br ${item.gradient} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h5 className="text-lg font-bold mb-3 text-foreground">{item.title}</h5>
                  <p className="text-sm text-foreground/70 leading-relaxed">{item.desc}</p>
                </div>)}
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
              {[{
              title: "Polished Concrete",
              desc: "Smooth modern finish",
              icon: Award
            }, {
              title: "Texture Prints",
              desc: "Custom surface patterns",
              icon: Layers
            }, {
              title: "Matte Mineral",
              desc: "Premium coating",
              icon: Shield
            }, {
              title: "Micro-topping",
              desc: "Ultra-smooth finish",
              icon: CheckCircle
            }, {
              title: "Lime-plaster Effect",
              desc: "Natural aesthetic",
              icon: Leaf
            }].map((item, idx) => <div key={idx} className="group bg-gradient-to-br from-background/90 to-muted/40 backdrop-blur-sm border border-border/40 rounded-xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center bg-emerald-300">
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h5 className="font-bold mb-2 text-sm text-foreground">{item.title}</h5>
                  <p className="text-xs text-foreground/60">{item.desc}</p>
                </div>)}
            </div>
          </div>

          {/* E. Customizable Interior Themes */}
          














































        

          {/* Call to Action */}
          <div className="text-center animate-fade-in"></div>
        </div>
      </section>

      {/* PHASE 7: QUALITY CONTROL & COMPLETION */}
      <section className="py-20 bg-gradient-to-b from-accent/5 via-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h3 className="text-4xl md:text-5xl font-bold mb-4">
              Quality Control & <span className="text-secondary">Completion</span>
            </h3>
            <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
              Final testing, certification, and digital twin creation
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {[{
              icon: Shield,
              title: "Strength Testing",
              desc: "Wall strength tests, load-bearing verification, and structural integrity analysis"
            }, {
              icon: Droplet,
              title: "Waterproofing",
              desc: "Complete sealing and moisture protection for long-term durability"
            }, {
              icon: ThermometerSun,
              title: "Energy Certification",
              desc: "Green building certification and energy efficiency ratings"
            }].map((test, idx) => <div key={idx} style={{
              animationDelay: `${idx * 0.1}s`
            }} className="bg-gradient-to-br from-green-500/10 via-background to-emerald-500/10 border border-green-500/20 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 animate-fade-in bg-secondary">
                  <div className="bg-green-500/20 w-14 h-14 rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <test.icon className="w-7 h-7 text-green-400" />
                  </div>
                  <h4 className="text-lg font-bold mb-3 text-center text-foreground">{test.title}</h4>
                  <p className="text-sm text-foreground/70 text-center leading-relaxed">{test.desc}</p>
                </div>)}
            </div>

            <div style={{
            animationDelay: "0.3s"
          }} className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 border-2 rounded-3xl p-8 animate-fade-in border-secondary bg-blue-700">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="bg-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-2xl font-bold mb-4 text-foreground">Final Digital Twin & Cloud Monitoring</h4>
                  <ul className="space-y-3">
                    {["Complete 3D scan creates a digital twin of the home", "Municipal and structural approvals finalized", "Cloud-based monitoring system activated", "Comprehensive maintenance schedule provided", "Remote diagnostics and health tracking enabled"].map((item, idx) => <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{item}</span>
                      </li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12 animate-fade-in" style={{
          animationDelay: "0.4s"
        }}></div>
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

          {/* 3 Alternating Points with Images */}
          <div className="max-w-6xl mx-auto mb-16 space-y-20">
            {/* Point 1 - Image Right */}
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 animate-fade-in">
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-black text-white">01</span>
                  </div>
                  <div className="h-1 flex-1 bg-gradient-to-r from-emerald-500/60 to-transparent rounded-full" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary">
                  Eco-Friendly 3D Printed Structures
                </h3>
                <p className="text-lg leading-relaxed text-card-foreground">
                  Our Organic Homes combine the <span className="text-emerald-400 font-semibold">purity of natural materials</span> with the precision of advanced 3D printing technology. Using eco-friendly mixes, sustainable aggregates, and low-carbon additives, our machines print structures that are healthier, stronger, and far more energy-efficient.
                </p>
              </div>
              <div className="flex-1 w-full">
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20">
                  <img src={organicSmartHomeExterior} alt="Eco-friendly 3D printed home" className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
                </div>
              </div>
            </div>

            {/* Point 2 - Image Left */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12 animate-fade-in" style={{ animationDelay: '0.15s' }}>
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-teal-600 flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-black text-white">02</span>
                  </div>
                  <div className="h-1 flex-1 bg-gradient-to-r from-green-500/60 to-transparent rounded-full" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary">
                  Digitally Designed, Robotically Built
                </h3>
                <p className="text-lg leading-relaxed text-accent-foreground">
                  Every wall is <span className="text-emerald-400 font-semibold">digitally designed and robotically extruded</span> to create naturally breathable, temperature-balanced living spaces. This system reduces cement usage, eliminates construction waste, and delivers a toxin-free environment that supports long-term wellness.
                </p>
              </div>
              <div className="flex-1 w-full">
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20">
                  <img src={organic3dPrintingConstruction} alt="Robotic 3D printing construction" className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
                </div>
              </div>
            </div>

            {/* Point 3 - Image Right */}
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-black text-white">03</span>
                  </div>
                  <div className="h-1 flex-1 bg-gradient-to-r from-teal-500/60 to-transparent rounded-full" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-primary">
                  Nature-Inspired Organic Forms
                </h3>
                <p className="text-lg leading-relaxed text-accent-foreground">
                  3D printing lets us shape <span className="text-emerald-400 font-semibold">organic curves, open spaces, and nature-inspired forms</span> that aren't possible with traditional methods. The result is a home that's smart, sustainable, and beautifully aligned with nature—crafted by machines, made for healthy living.
                </p>
              </div>
              <div className="flex-1 w-full">
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20">
                  <img src={organicArchitectureDesign} alt="Nature-inspired organic architecture" className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/40 to-transparent" />
                </div>
              </div>
            </div>
          </div>

          {/* Image Carousel */}
          <div className="max-w-7xl mx-auto mb-12 animate-fade-in">
            <Carousel opts={{
            align: "center",
            loop: true
          }} plugins={[Autoplay({
            delay: 5000
          })]} className="w-full">
              <CarouselContent>
                {[{
                image: organicGardenCottage,
                title: "Garden Cottage Living",
                desc: "Traditional charm with organic landscaping"
              }, {
                image: mediterraneanTerraceHome,
                title: "Mediterranean Terrace",
                desc: "Classic terracotta style with lush greenery"
              }, {
                image: woodenInteriorLiving,
                title: "Natural Interior Warmth",
                desc: "Wooden interiors filled with natural light"
              }, {
                image: jungleBrickHome,
                title: "Jungle Retreat",
                desc: "Brick and nature in perfect harmony"
              }, {
                image: modernNatureHome,
                title: "Modern Nature Living",
                desc: "Contemporary design embracing natural surroundings"
              }, {
                image: timberDeckHouse,
                title: "Timber Deck Home",
                desc: "Outdoor living with sustainable materials"
              }].map((slide, idx) => <CarouselItem key={idx} className="md:basis-1/2 lg:basis-1/3">
                    <div className="group relative overflow-hidden rounded-3xl shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 hover:scale-[1.02] border border-emerald-500/10">
                      <div className="aspect-video overflow-hidden">
                        <img src={slide.image} alt={slide.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <h3 className="text-2xl font-bold mb-2 drop-shadow-lg">{slide.title}</h3>
                        <p className="text-sm text-white/90 drop-shadow-md">{slide.desc}</p>
                      </div>
                    </div>
                  </CarouselItem>)}
              </CarouselContent>
              <CarouselPrevious className="hidden md:flex -left-12 bg-emerald-600 hover:bg-emerald-700 border-emerald-600 text-white shadow-xl" />
              <CarouselNext className="hidden md:flex -right-12 bg-emerald-600 hover:bg-emerald-700 border-emerald-600 text-white shadow-xl" />
            </Carousel>
          </div>

          {/* CTA Button */}
          <div className="text-center animate-fade-in">
            <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white px-10 py-7 text-xl rounded-full shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 hover:scale-105" onClick={() => window.location.href = '/projects'}>
              Explore Organic Homes
            </Button>
          </div>
        </div>
      </section>

      {/* Section 6: Timeline */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5 bg-primary-foreground">
        <div className="container mx-auto px-4 bg-secondary-foreground">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-card-foreground">
              From Blueprint to <span className="text-emerald-500">Reality</span>
            </h2>
            <p className="text-xl max-w-3xl mx-auto text-card-foreground">Four Stages of Smart Construction</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[{
              num: "01",
              title: "Design & Planning",
              desc: "Digital models and 3D visualization"
            }, {
              num: "02",
              title: "Site Preparation",
              desc: "IoT and drone mapping setup"
            }, {
              num: "03",
              title: "3D Printing",
              desc: "Robotic arms execute automated building"
            }, {
              num: "04",
              title: "Smart Living Unveiled",
              desc: "Smart interiors and final inspection"
            }].map((stage, idx) => <div key={idx} className="relative animate-fade-in" style={{
              animationDelay: `${idx * 0.1}s`
            }}>
                  <div className="bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/30 rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-gray-950">
                    <div className="text-6xl font-bold text-primary/30 mb-4">{stage.num}</div>
                    <h3 className="text-2xl font-bold mb-3 text-zinc-50">{stage.title}</h3>
                    <p className="text-emerald-400">{stage.desc}</p>
                  </div>
                  {idx < 3 && <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30" />}
                </div>)}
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
    </div>;
};
export default ThreeDPrinting;