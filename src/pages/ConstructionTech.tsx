import { Cpu, Zap, Shield, Clock, DollarSign, Leaf, Database, ChevronRight, Building, Target, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useNavigate } from "react-router-dom";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import constructionTechHero from "@/assets/construction-tech-hero-new.jpg";
import droneSurveyMapping from "@/assets/drone-survey-mapping.jpg";
import roboticHighrise from "@/assets/robotic-highrise-construction.jpg";
import robotsDrones from "@/assets/robots-drones-construction.jpg";
import zeroErrorRobotics from "@/assets/zero-error-robotics.jpg";
import automatedConstruction247 from "@/assets/24-7-automated-construction.jpg";
import bimDigitalTwin from "@/assets/bim-digital-twin-monitoring.jpg";
import precision2mm from "@/assets/precision-2mm-construction.jpg";
import iotSafetySensors from "@/assets/iot-safety-sensors.jpg";
import sustainableRobotic from "@/assets/sustainable-robotic-building.jpg";
import droneAerialSurvey from "@/assets/drone-aerial-survey.jpg";
import excavationRobot from "@/assets/excavation-robot.jpg";
import excavationGrading from "@/assets/excavation-grading.jpg";
import foundationRobot from "@/assets/foundation-robot.jpg";
import bricklayingRobot from "@/assets/bricklaying-robot.jpg";
import wallPrintingRobot from "@/assets/3d-wall-printing-robot.jpg";
import agvMaterialHandling from "@/assets/agv-material-handling.jpg";
import roboticSlabInstallation from "@/assets/robotic-slab-installation.jpg";
import roboticWorkflowPlanning from "@/assets/robotic-workflow-planning.jpg";
import robotElectricalPlumbing from "@/assets/robot-electrical-plumbing.jpg";
import paintingDroneFinishing from "@/assets/painting-drone-finishing.jpg";
import aiInspectionDrone from "@/assets/ai-inspection-drone.jpg";
import digitalTwinHandover from "@/assets/digital-twin-handover.jpg";
import Autoplay from "embla-carousel-autoplay";
const ConstructionTech = () => {
  return <div className="min-h-screen bg-background">
      <Header />
      
      <section className="relative h-[600px] md:h-[700px] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${constructionTechHero})` }}>
          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />
        </div>
        <div className="relative z-10 container mx-auto px-4 pb-16 md:pb-20">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              We Expert in
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Robotic Construction Technology
              </span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl">
              Precision robotics, smart engineering, and advanced technology transforming the way buildings are created.
            </p>
            <div className="space-y-4 pt-4">
              {[
            { icon: "⚙️", text: "AI-Powered Construction Robots" },
            { icon: "🏗️", text: "Faster & Safer Building Process" },
            { icon: "📡", text: "Smart Automation & Digital Control" }].
            map((item, index) =>
            <div key={index} className="flex items-center gap-4 group">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg border border-primary/30 bg-primary/10 backdrop-blur-sm group-hover:bg-primary/20 group-hover:border-primary/50 transition-all duration-300">
                    <span className="text-lg">{item.icon}</span>
                  </div>
                  <span className="text-white/90 text-lg font-medium group-hover:text-primary transition-colors duration-300">
                    {item.text}
                  </span>
                </div>
            )}
            <div className="pt-4">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6" onClick={() => window.location.href = '/contact'}>
                Join With Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* Robotic Construction Process & Equipment */}
      <RoboticConstructionProcess />

      {/* Section 1: What We Do */}
      <WhatWeDo />

      {/* Section 2: Benefits */}
      <Benefits />

      {/* Section 3: Phase 1 */}
      <PhaseOne className="bg-destructive-foreground" />

      {/* Section 4: Phase 2 */}
      <PhaseTwo className="bg-emerald-100" />

      {/* Section 5: Phase 3 */}
      <PhaseThree />

      {/* Section 6: Phase 4 */}
      <PhaseFour />

      {/* Section 7: Phase 5 */}
      <PhaseFive className="bg-emerald-200" />

      {/* Section 8: Phase 6 */}
      <PhaseSix />

      {/* Section 9: Phase 7 */}
      <PhaseSeven />

      {/* Section 10: Site Plan */}
      <SitePlan />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>;
};
const WhatWeDo = () => {
  const items = [{
    text: "We build mid-rise and high-rise structures using fully automated robotic systems",
    highlight: "automated robotic systems",
    icon: Building,
    image: roboticHighrise
  }, {
    text: "We deploy bricklaying robots, concrete printing robots, and AI-driven drones",
    highlight: "AI-driven drones",
    icon: Cpu,
    image: robotsDrones
  }, {
    text: "We reduce manpower dependency and eliminate human error",
    highlight: "eliminate human error",
    icon: Shield,
    image: zeroErrorRobotics
  }, {
    text: "We accelerate construction timelines with 24/7 automated building capability",
    highlight: "24/7 automated",
    icon: Clock,
    image: automatedConstruction247
  }, {
    text: "We integrate BIM, digital twin systems, and real-time drone monitoring",
    highlight: "digital twin systems",
    icon: Database,
    image: bimDigitalTwin
  }, {
    text: "We deliver hyper-accurate structures with consistent ±2 mm precision",
    highlight: "±2 mm precision",
    icon: Target,
    image: precision2mm
  }, {
    text: "We use IoT, smart sensors, and AI to ensure maximum safety and efficiency",
    highlight: "IoT, smart sensors",
    icon: Wifi,
    image: iotSafetySensors
  }, {
    text: "We provide sustainable, faster, and cost-efficient construction solutions",
    highlight: "sustainable, faster",
    icon: Leaf,
    image: sustainableRobotic
  }];
  return <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-purple-900">
      {/* Glowing background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '1s'
      }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            What We Do in <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Advanced Robotic Construction</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {items.map((item, idx) => <div key={idx} className="flex flex-col md:flex-row items-stretch gap-0 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-emerald-400/50 transition-all duration-500 hover:scale-[1.02] animate-fade-in group overflow-hidden" style={{
          animationDelay: `${idx * 0.1}s`
        }}>
              <div className="w-full md:w-64 h-48 md:h-auto flex-shrink-0 overflow-hidden">
                <img src={item.image} alt={item.highlight} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="flex items-start gap-4 p-6 flex-1">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center shadow-lg shadow-emerald-500/50 group-hover:shadow-emerald-400/70 transition-shadow">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-lg md:text-xl font-semibold text-white leading-relaxed">
                  {item.text.split(item.highlight).map((part, i) => i === 0 ? <span key={i}>
                        {part}
                        <span className="relative inline-block">
                          <span className="relative z-10 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent font-bold">
                            {item.highlight}
                          </span>
                          <span className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-teal-300/20 to-cyan-400/20 blur-xl"></span>
                        </span>
                      </span> : part)}
                </p>
              </div>
            </div>)}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in" style={{
        animationDelay: '1s'
      }}>
          <Button size="lg" onClick={() => document.getElementById('digital-design')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })} className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white text-lg px-8 py-6 rounded-full shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-400/70 transition-all duration-300 hover:scale-105">
            Learn More About Robotic Construction →
          </Button>
        </div>
      </div>
    </section>;
};
const Benefits = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const benefits = [{
    icon: Clock,
    title: "Speed",
    description: "3-5x faster than human labor"
  }, {
    icon: Cpu,
    title: "Precision",
    description: "±2 mm accuracy in alignment"
  }, {
    icon: Shield,
    title: "Safety",
    description: "Minimal human accidents"
  }, {
    icon: DollarSign,
    title: "Cost Efficiency",
    description: "Lower rework and material waste"
  }, {
    icon: Zap,
    title: "Continuous Operation",
    description: "24/7 printing and building"
  }, {
    icon: Leaf,
    title: "Sustainability",
    description: "Low dust, low energy usage, eco-friendly"
  }, {
    icon: Database,
    title: "Data-Driven",
    description: "AI monitors and tracks every operation"
  }];
  return <section ref={ref} className="py-28 relative overflow-hidden bg-[#030712]">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-70">
          <source src="/videos/robot-construction.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[#030712]/30" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[150px]" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-sm font-semibold tracking-wider uppercase">Why Robotic Construction</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Benefits of <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Robotic Construction</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-primary-foreground">Transforming the construction industry with precision, speed, and sustainability</p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {/* Large featured card - Speed */}
          <div className={`lg:col-span-2 lg:row-span-2 group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8 overflow-hidden hover:border-emerald-500/40 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '100ms' }}>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/20 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform duration-500">
                  <Clock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-white mb-3">{benefits[0].title}</h3>
                <p className="text-lg leading-relaxed text-primary-foreground">{benefits[0].description}</p>
              </div>
              <div className="mt-8 flex items-end gap-4">
                <span className="text-7xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">3-5×</span>
                <span className="text-lg pb-3 text-primary-foreground">Faster Build</span>
              </div>
            </div>
          </div>

          {/* Precision */}
          <div className={`group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden hover:border-cyan-500/40 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform duration-500">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{benefits[1].title}</h3>
              <p className="text-sm text-primary-foreground">{benefits[1].description}</p>
              <div className="mt-4 text-3xl font-black text-cyan-400">±2mm</div>
            </div>
          </div>

          {/* Safety */}
          <div className={`group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden hover:border-amber-500/40 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '300ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 shadow-lg shadow-amber-500/20 group-hover:scale-110 transition-transform duration-500">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{benefits[2].title}</h3>
              <p className="text-sm text-primary-foreground">{benefits[2].description}</p>
            </div>
          </div>

          {/* Cost Efficiency - wide */}
          <div className={`lg:col-span-2 group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden hover:border-violet-500/40 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-110 transition-transform duration-500 shrink-0">
                <DollarSign className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{benefits[3].title}</h3>
                <p className="text-sm text-primary-foreground">{benefits[3].description}</p>
              </div>
              <div className="ml-auto text-4xl font-black bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent shrink-0 hidden md:block">40%</div>
            </div>
          </div>

          {/* Continuous Operation */}
          <div className={`group relative rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/20 to-teal-600/10 backdrop-blur-sm p-6 overflow-hidden hover:border-emerald-400/50 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '500ms' }}>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/20 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{benefits[4].title}</h3>
              <p className="text-sm text-primary-foreground">{benefits[4].description}</p>
              <div className="mt-3 text-2xl font-black text-emerald-400">24/7</div>
            </div>
          </div>

          {/* Sustainability */}
          <div className={`group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden hover:border-green-500/40 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-500">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{benefits[5].title}</h3>
              <p className="text-sm text-primary-foreground">{benefits[5].description}</p>
            </div>
          </div>

          {/* Data-Driven - wide */}
          <div className={`lg:col-span-2 group relative rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden hover:border-blue-500/40 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '700ms' }}>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10 flex items-center gap-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-500 shrink-0">
                <Database className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{benefits[6].title}</h3>
                <p className="text-sm text-primary-foreground">{benefits[6].description}</p>
              </div>
              <div className="ml-auto hidden md:flex items-center gap-1">
                {[...Array(5)].map((_, i) =>
              <div key={i} className="w-2 rounded-full bg-gradient-to-t from-blue-500 to-cyan-400" style={{ height: `${20 + i * 10}px` }} />
              )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
const PhaseOne = ({
  className


}: {className?: string;}) => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const items = [{
    title: "Define Project Scope",
    description: "Luxury villa, smart home, tech office, R&D facility"
  }, {
    title: "Feasibility Check",
    description: "Stable land, 10-15 ft clearance, power supply, 5G network readiness"
  }, {
    title: "Regulatory Requirements",
    description: "Building plan approval, structural certification, site safety permissions"
  }];
  return <section ref={ref} className="py-24 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 1</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Project Definition & <span className="text-emerald-500">Feasibility</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {items.map((item, index) => <Card key={index} className={`hover:shadow-glow transition-all duration-500 border-secondary/20 bg-card/80 backdrop-blur-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{
          transitionDelay: `${index * 150}ms`
        }}>
              <CardContent className="p-8 bg-slate-50">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-white font-bold text-xl mb-4 shadow-md">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-900">{item.title}</h3>
                <p className="leading-relaxed text-slate-500">{item.description}</p>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
const PhaseTwo = ({
  className


}: {className?: string;}) => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const plugin = React.useRef(Autoplay({
    delay: 5000,
    stopOnInteraction: true
  }));
  const workflowSteps = [{
    title: "BIM Modeling in Revit, SketchUp, Rhino",
    description: "Our digital twin design process integrates structure, electrical, plumbing, HVAC, and IoT layout in a single coordinated model, ensuring seamless collaboration and accuracy.",
    image: digitalTwinHandover
  }, {
    title: "Robotic Workflow Planning",
    description: "Robots, printers, and AGVs are algorithmically planned for optimal sequencing and reduced construction time, maximizing efficiency through smart automation.",
    image: roboticWorkflowPlanning
  }, {
    title: "Site Survey Drones – Aerial Mapping",
    description: "Drone-based land scanning creates accurate topographical maps and terrain models, providing precise data for planning and construction optimization.",
    image: droneAerialSurvey
  }, {
    title: "Excavation Robots – Grading",
    description: "Autonomous machines perform precise earthwork and leveling with millimeter accuracy, ensuring perfect foundation preparation for construction.",
    image: excavationGrading
  }, {
    title: "Bricklaying Robots – Automated Wall Construction",
    description: "Robotic brick placement delivers faster, more consistent masonry work with precision alignment, reducing construction time while improving quality.",
    image: bricklayingRobot
  }, {
    title: "Concrete Printing Robots – Wall Printing",
    description: "Layer-by-layer 3D printing technology creates organic and sustainable structures with minimal waste, revolutionizing traditional construction methods.",
    image: wallPrintingRobot
  }, {
    title: "Rebar Robots – Reinforcement Automation",
    description: "Robots tie rebar with pinpoint accuracy to improve structural quality and consistency, ensuring optimal reinforcement in every structure.",
    image: robotElectricalPlumbing
  }, {
    title: "AGVs – Material Movement",
    description: "Autonomous guided vehicles transport materials safely and efficiently across the construction site, eliminating delays and improving logistics.",
    image: agvMaterialHandling
  }, {
    title: "Inspection Drones – Quality Check",
    description: "Drone-based quality and safety inspection provides real-time monitoring and comprehensive coverage of the entire construction site.",
    image: aiInspectionDrone
  }, {
    title: "Painting & Plastering Robots – Finishing Work",
    description: "Robots execute smooth and efficient finishing with consistent quality, delivering perfect surfaces and professional results every time.",
    image: paintingDroneFinishing
  }];
  return <section id="digital-design" ref={ref} className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-4">
            <span className="text-blue-600 font-semibold text-sm">PHASE 2</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900">
            Digital Design & <span className="text-emerald-500">Robotic Planning</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Projects finish on time with 24/7 robotic workflows, fewer workers on risky tasks, ultra-clean finishes, automated QA reports, and a live digital twin your team can monitor from anywhere
          </p>
        </div>

        <div className={`max-w-6xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{
        transitionDelay: '200ms'
      }}>
          <Carousel plugins={[plugin.current]} className="w-full" onMouseEnter={plugin.current.stop} onMouseLeave={plugin.current.reset} opts={{
          align: "start",
          loop: true
        }}>
            <CarouselContent>
              {workflowSteps.map((step, index) => <CarouselItem key={index}>
                  <div className="p-1">
                    <Card className="border-0 shadow-2xl overflow-hidden bg-white">
                      <CardContent className="p-0">
                        <div className="grid md:grid-cols-2 gap-0">
                          {/* Image Section */}
                          <div className="relative h-[400px] md:h-[500px] overflow-hidden group">
                            <img src={step.image} alt={step.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6">
                              <div className="inline-block px-4 py-2 bg-emerald-500/90 backdrop-blur-sm rounded-full mb-3">
                                <span className="text-white font-bold text-sm">Step {index + 1} of {workflowSteps.length}</span>
                              </div>
                            </div>
                          </div>

                          {/* Content Section */}
                          <div className="p-8 md:p-12 flex flex-col justify-center bg-gradient-to-br from-white to-blue-50/30 bg-gray-950">
                            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 leading-tight">
                              {step.title}
                            </h3>
                            <p className="text-slate-600 text-lg leading-relaxed mb-8">
                              {step.description}
                            </p>
                            
                            {/* Progress Bar */}
                            <div className="mt-auto">
                              <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-semibold text-slate-500">Progress</span>
                                <span className="text-sm font-bold text-emerald-600">{Math.round((index + 1) / workflowSteps.length * 100)}%</span>
                              </div>
                              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all duration-500 rounded-full" style={{
                              width: `${(index + 1) / workflowSteps.length * 100}%`
                            }}></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>)}
            </CarouselContent>
            
            {/* Navigation Buttons */}
            <CarouselPrevious className="left-4 h-12 w-12 border-2 border-white bg-white/90 hover:bg-white shadow-xl hover:scale-110 transition-all" />
            <CarouselNext className="right-4 h-12 w-12 border-2 border-white bg-white/90 hover:bg-white shadow-xl hover:scale-110 transition-all" />
          </Carousel>

          {/* Dot Indicators */}
          
        </div>
      </div>
    </section>;
};
const PhaseThree = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const steps = ["Land leveling using robotic graders", "Temporary pathways for robot mobility", "Installation of control stations, charging docks, storage, fencing, and sensors", "Automated foundation marking using Total Station robots", "Precision concrete pouring using robotic arms with alignment sensors"];
  return <section ref={ref} className="py-24 bg-gradient-to-br from-[#1a2847] to-[#0a1628]">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 3</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Site <span className="text-emerald-400">Preparation</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {steps.map((step, index) => <div key={index} className={`p-6 bg-gradient-to-r from-secondary/10 to-accent/5 border border-secondary/30 rounded-xl hover:border-secondary/50 transition-all duration-500 hover:shadow-glow backdrop-blur-sm ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`} style={{
          transitionDelay: `${index * 100}ms`
        }}>
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-white font-bold shadow-glow">
                  {index + 1}
                </div>
                <p className="text-white/90 text-lg">{step}</p>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
const PhaseFour = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const activities = ["Superstructure building using robotic bricklayers or concrete printers", "Drone-based progress scanning with live BIM dashboard updates", "AGVs transporting materials", "Robotic rebar fastening for RCC frames", "Roof and slab installation using lifting robots and laser alignment systems"];
  return <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 4</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Robotic Construction <span className="text-emerald-500">Execution</span>
          </h2>
          <div className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-secondary to-accent rounded-full shadow-glow">
            <p className="text-white font-bold text-lg">⚡ Up to 3x faster than manual construction</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {activities.map((activity, index) => <Card key={index} className={`hover:shadow-glow transition-all duration-500 border-secondary/20 bg-card/80 backdrop-blur-sm hover:scale-105 ${index === activities.length - 1 ? 'md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:mx-auto' : ''} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{
          transitionDelay: `${index * 100}ms`
        }}>
              <CardContent className="p-6 bg-gray-950">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                    ✓
                  </div>
                  <p className="text-lg leading-relaxed text-slate-50">{activity}</p>
                </div>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
const PhaseFive = ({
  className


}: {className?: string;}) => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const systems = [{
    title: "Electrical & Plumbing",
    items: ["Robots placing electrical conduits", "3D vision for internal routing accuracy", "Smart connectors and digital layouts"]
  }, {
    title: "Interior Finishing",
    items: ["Robotic plastering and painting", "Automated tiling systems", "Cleaning robots"]
  }, {
    title: "Smart Integration",
    items: ["IoT device installation", "EMS systems setup", "AI-based automation sensors"]
  }];
  return <section ref={ref} className="py-24 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 5</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Systems <span className="text-emerald-500">Integration</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {systems.map((system, index) => <Card key={index} className={`hover:shadow-glow transition-all duration-500 border-secondary/20 bg-card/80 backdrop-blur-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{
          transitionDelay: `${index * 150}ms`
        }}>
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-foreground">{system.title}</h3>
                <ul className="space-y-3">
                  {system.items.map((item, i) => <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-secondary to-accent rounded-md flex items-center justify-center text-white text-xs font-bold mt-0.5">
                        {i + 1}
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>)}
                </ul>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
const PhaseSix = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const features = ["Live Digital Twin model updated by drones and robots", "AI detecting cracks, errors, misalignment", "Predictive analytics to forecast timeline and cost", "Automatic ultrasonic scanning and laser-based quality checks", "AI verifying design-to-reality accuracy", "Automated fire safety, electrical, and structural inspections"];
  return <section ref={ref} className="py-24 bg-gradient-to-br from-[#0a1628] via-[#1a2847] to-[#050b16] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 6</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            AI Monitoring & <span className="text-emerald-500">Quality Control</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => <div key={index} className={`p-6 bg-gradient-to-br from-secondary/10 via-accent/5 to-transparent border border-secondary/30 rounded-2xl hover:border-secondary/50 transition-all duration-500 hover:shadow-glow backdrop-blur-sm ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{
          transitionDelay: `${index * 100}ms`
        }}>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-white shadow-glow">
                  <Cpu className="w-5 h-5" />
                </div>
                <p className="text-white/90 leading-relaxed">{feature}</p>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
const PhaseSeven = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const items = [{
    title: "Solar Integration",
    description: "Solar panel installation by robotic cranes"
  }, {
    title: "Water Systems",
    description: "Rainwater harvesting and smart irrigation"
  }, {
    title: "Eco Materials",
    description: "Recycled materials and 3D-printed eco-bricks"
  }, {
    title: "Final Testing",
    description: "Drone scans and automated report generation"
  }];
  return <section ref={ref} className="py-24 bg-gradient-to-br from-green-900/20 via-background to-blue-900/20">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full mb-4">
            <span className="text-green-400 font-semibold text-sm">PHASE 7</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Sustainability & <span className="text-green-400">Finishing</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {items.map((item, index) => <Card key={index} className={`hover:shadow-glow transition-all duration-500 border-green-500/20 bg-card/80 backdrop-blur-sm hover:scale-105 hover:border-green-500/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{
          transitionDelay: `${index * 100}ms`
        }}>
              <CardContent className="p-6 text-center bg-slate-950">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-slate-50">{item.title}</h3>
                <p className="text-sm text-slate-400">{item.description}</p>
              </CardContent>
            </Card>)}
        </div>
      </div>
    </section>;
};
const RoboticConstructionProcess = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [api, setApi] = React.useState<any>();
  const constructionSteps = [{
    step: 1,
    title: "Site Survey & Mapping",
    equipment: "Survey Drones, LiDAR Drones",
    purpose: "3D terrain model, slope detection, digital mapping",
    image: droneSurveyMapping,
    description: "Advanced drones equipped with LiDAR technology scan the entire construction site, creating precise 3D terrain models and detecting slopes for optimal foundation planning."
  }, {
    step: 2,
    title: "Ground Preparation & Excavation",
    equipment: "Excavation Robots, Grading Robots",
    purpose: "Leveling, digging, trenching",
    image: excavationRobot,
    description: "Autonomous excavation robots perform precise ground preparation, leveling terrain with millimeter accuracy while AI-driven grading systems ensure optimal foundation conditions."
  }, {
    step: 3,
    title: "Foundation Construction",
    equipment: "Robotic Concrete Arm, ATS Laser Alignment",
    purpose: "Precise foundation pouring, markings",
    image: foundationRobot,
    description: "Robotic concrete arms with laser alignment systems pour foundations with unprecedented precision, ensuring structural integrity from the ground up with automated quality checks."
  }, {
    step: 4,
    title: "Wall Construction",
    equipment: "3D Concrete Printing Robot, Bricklaying Robot, Rebar Robot",
    purpose: "Fast construction with ±2 mm accuracy",
    image: wallPrintingRobot,
    description: "Advanced 3D printing robots and automated bricklaying systems construct walls at incredible speed while maintaining ±2mm precision, eliminating human error and material waste."
  }, {
    step: 5,
    title: "Material Handling",
    equipment: "AGVs, Material Handling Robots, Robotic Lifters",
    purpose: "Automatic movement of steel, panels, cement",
    image: agvMaterialHandling,
    description: "Autonomous Guided Vehicles (AGVs) and material handling robots efficiently transport construction materials across the site, optimizing logistics and reducing manual labor requirements."
  }, {
    step: 6,
    title: "Slab & Roof Installation",
    equipment: "Robotic Lifting Arms, Laser Alignment Bots",
    purpose: "Slab positioning, roof placement",
    image: roboticSlabInstallation,
    description: "Massive robotic cranes with laser-guided positioning systems install slabs and roofing components with precision, ensuring perfect alignment and structural integrity at every level."
  }, {
    step: 7,
    title: "Electrical & Plumbing",
    equipment: "Conduit Routing Robots, Pipe Laying Robots",
    purpose: "Utility installation with robots",
    image: robotElectricalPlumbing,
    description: "Specialized robots install electrical conduits and plumbing systems with AI-driven path planning, ensuring optimal routing and compliance with building codes."
  }, {
    step: 8,
    title: "Interior & Exterior Finishing",
    equipment: "Painting Drone, Plastering Robot, Tiling Robot",
    purpose: "Finishing surfaces at high speed",
    image: paintingDroneFinishing,
    description: "Automated painting drones and finishing robots complete interior and exterior surfaces with consistent quality, working continuously to deliver flawless results in record time."
  }, {
    step: 9,
    title: "AI Quality Inspection",
    equipment: "Inspection Drones, Ultrasonic Scan Robots, AI Digital Twin",
    purpose: "Detect cracks, check alignment, verify structure",
    image: aiInspectionDrone,
    description: "AI-powered inspection drones and ultrasonic scanners perform comprehensive quality checks, creating digital twins to detect structural issues and verify construction accuracy."
  }, {
    step: 10,
    title: "Final Handover",
    equipment: "3D Scanning Robot, AI Monitoring Dashboard",
    purpose: "Create as-built report + digital handover",
    image: digitalTwinHandover,
    description: "3D scanning robots create detailed as-built documentation while AI monitoring dashboards provide comprehensive project reports, enabling seamless digital handover to clients."
  }];
  React.useEffect(() => {
    if (!api) return;
    api.on("select", () => {
      setCurrentSlide(api.selectedScrollSnap());
    });
  }, [api]);
  const scrollToSlide = (index: number) => {
    api?.scrollTo(index);
  };
  return <section ref={ref} className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse" style={{
        animationDelay: '1.5s'
      }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-400"></div>
            <span className="text-cyan-400 font-bold text-sm tracking-wider uppercase">Automated Robotic Construction Workflow</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-400"></div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent">
              Robotic Construction Process & Equipment
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            From Start to Completion — Fully Automated with AI-Powered Precision
          </p>
        </div>

        {/* Carousel */}
        <div className={`max-w-7xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          <Carousel setApi={setApi} opts={{
          align: "start",
          loop: true
        }} plugins={[Autoplay({
          delay: 5000
        })]} className="w-full">
            <CarouselContent>
              {constructionSteps.map((step, index) => <CarouselItem key={index}>
                  <div className="p-4">
                    <div className="grid md:grid-cols-2 gap-8 items-center bg-gradient-to-br from-slate-800/40 via-slate-900/40 to-blue-900/40 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 shadow-2xl shadow-cyan-500/10 hover:border-cyan-400/40 transition-all duration-500">
                      {/* Image */}
                      <div className="relative group overflow-hidden rounded-2xl">
                        <img src={step.image} alt={step.title} className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <div className="absolute top-4 left-4 bg-cyan-500/90 backdrop-blur-sm px-4 py-2 rounded-full">
                          <span className="text-white font-bold text-sm">STEP {step.step}</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            {step.title}
                          </h3>
                          <div className="space-y-3">
                            <div className="flex items-start gap-3">
                              <div className="flex-shrink-0 w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                              <div>
                                <span className="text-cyan-300 font-semibold text-sm">Equipment:</span>
                                <p className="text-slate-200 text-lg">{step.equipment}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-3">
                              <div className="flex-shrink-0 w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                              <div>
                                <span className="text-blue-300 font-semibold text-sm">Purpose:</span>
                                <p className="text-slate-200 text-lg">{step.purpose}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        <p className="text-slate-300 text-base leading-relaxed">
                          {step.description}
                        </p>
                        <div className="flex items-center gap-2 pt-4">
                          <div className="h-1 flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"></div>
                          <span className="text-cyan-400 font-bold text-sm">{step.step}/10</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>)}
            </CarouselContent>
            
            {/* Navigation Arrows */}
            <CarouselPrevious className="left-4 bg-cyan-500/20 border-cyan-400/50 text-cyan-400 hover:bg-cyan-500/30 hover:border-cyan-400 backdrop-blur-sm" />
            <CarouselNext className="right-4 bg-cyan-500/20 border-cyan-400/50 text-cyan-400 hover:bg-cyan-500/30 hover:border-cyan-400 backdrop-blur-sm" />
          </Carousel>

          {/* Timeline Navigation */}
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            {constructionSteps.map((step, index) => <button key={index} onClick={() => scrollToSlide(index)} className={`group relative px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${currentSlide === index ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50 scale-105' : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50 hover:border-cyan-500/30 hover:text-cyan-400'}`}>
                <span className="relative z-10">{step.step}</span>
                {currentSlide === index && <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/20 to-blue-400/20 rounded-xl blur-xl"></div>}
              </button>)}
          </div>

          {/* Step Labels */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
            {constructionSteps.map((step, index) => <div key={index} className={`transition-all duration-300 ${currentSlide === index ? 'opacity-100 scale-105' : 'opacity-50 scale-100'}`}>
                <p className={`text-xs font-medium ${currentSlide === index ? 'text-cyan-400' : 'text-slate-500'}`}>
                  {step.title}
                </p>
              </div>)}
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </section>;
};
const SitePlan = () => {
  const {
    ref,
    isVisible
  } = useScrollAnimation();
  const planData = [{
    area: "3000 sq. ft.",
    purpose: "Robotic-constructed building (G+1)",
    tech: "Bricklaying & 3D printing robots"
  }, {
    area: "1000 sq. ft.",
    purpose: "Robot docking & charging bay",
    tech: "AGVs, robotic arms, control station"
  }, {
    area: "1000 sq. ft.",
    purpose: "Landscape & parking",
    tech: "Smart irrigation, solar canopy"
  }];
  return <section ref={ref} className="py-24 bg-background">
      
    </section>;
};
const CTASection = () => {
  const navigate = useNavigate();
  return <section className="py-24 bg-gradient-to-br from-[#0a1628] via-[#1a2847] to-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Ready to Build with <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-emerald-500">Robots?</span>
        </h2>
        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          If you’re planning your next villa, office, or R&amp;D facility, book a robotic construction consult today and see how automation can cut your build time by up to 3x
        </p>
        <Button onClick={() => navigate('/contact')} className="bg-gradient-to-r from-secondary to-accent hover:shadow-glow transition-all duration-300 text-white font-semibold px-10 py-6 text-lg rounded-full">
          Join With Us
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>;
};
export default ConstructionTech;