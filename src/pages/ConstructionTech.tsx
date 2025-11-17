import { Cpu, Zap, Shield, Clock, DollarSign, Leaf, Database, ChevronRight, Building, Target, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ConstructionTech = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a1628] via-[#1a2847] to-[#0f1c35]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-transparent to-transparent" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-block mb-6 px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full">
            <span className="text-secondary font-semibold text-sm tracking-wider">ADVANCED ROBOTIC CONSTRUCTION</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight">
            Building the <span className="bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">Future</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 max-w-4xl mx-auto mb-8 leading-relaxed">
            Mid-rise and high-rise construction powered by robotics, AI, and automation
          </p>
          <Button className="bg-gradient-to-r from-secondary to-accent hover:shadow-glow transition-all duration-300 text-white font-semibold px-8 py-6 text-lg rounded-full">
            Explore Our Technology
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Section 1: What We Do */}
      <WhatWeDo />

      {/* Section 2: Benefits */}
      <Benefits />

      {/* Section 3: Phase 1 */}
      <PhaseOne />

      {/* Section 4: Phase 2 */}
      <PhaseTwo />

      {/* Section 5: Phase 3 */}
      <PhaseThree />

      {/* Section 6: Phase 4 */}
      <PhaseFour />

      {/* Section 7: Phase 5 */}
      <PhaseFive />

      {/* Section 8: Phase 6 */}
      <PhaseSix />

      {/* Section 9: Phase 7 */}
      <PhaseSeven />

      {/* Section 10: Site Plan */}
      <SitePlan />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </div>
  );
};

const WhatWeDo = () => {
  const items = [
    {
      text: "We build mid-rise and high-rise structures using fully automated robotic systems",
      highlight: "automated robotic systems",
      icon: Building
    },
    {
      text: "We deploy bricklaying robots, concrete printing robots, and AI-driven drones",
      highlight: "AI-driven drones",
      icon: Cpu
    },
    {
      text: "We reduce manpower dependency and eliminate human error",
      highlight: "eliminate human error",
      icon: Shield
    },
    {
      text: "We accelerate construction timelines with 24/7 automated building capability",
      highlight: "24/7 automated",
      icon: Clock
    },
    {
      text: "We integrate BIM, digital twin systems, and real-time drone monitoring",
      highlight: "digital twin systems",
      icon: Database
    },
    {
      text: "We deliver hyper-accurate structures with consistent ±2 mm precision",
      highlight: "±2 mm precision",
      icon: Target
    },
    {
      text: "We use IoT, smart sensors, and AI to ensure maximum safety and efficiency",
      highlight: "IoT, smart sensors",
      icon: Wifi
    },
    {
      text: "We provide sustainable, faster, and cost-efficient construction solutions",
      highlight: "sustainable, faster",
      icon: Leaf
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-br from-slate-900 via-teal-900 to-purple-900">
      {/* Glowing background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            What We Do in <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Advanced Robotic Construction</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-cyan-400 mx-auto rounded-full mt-6"></div>
        </div>

        <div className="max-w-6xl mx-auto space-y-8">
          {items.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-6 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 hover:border-emerald-400/50 transition-all duration-500 hover:scale-[1.02] animate-fade-in group"
              style={{ animationDelay: `${idx * 0.1}s` }}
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
                  )
                )}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '1s' }}>
          <Button
            size="lg"
            onClick={() => document.getElementById('digital-design')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white text-lg px-8 py-6 rounded-full shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-400/70 transition-all duration-300 hover:scale-105"
          >
            Learn More About Robotic Construction →
          </Button>
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const benefits = [
    { icon: Clock, title: "Speed", description: "3-5x faster than human labor", color: "from-blue-500 to-cyan-500" },
    { icon: Cpu, title: "Precision", description: "±2 mm accuracy in alignment", color: "from-purple-500 to-pink-500" },
    { icon: Shield, title: "Safety", description: "Minimal human accidents", color: "from-green-500 to-emerald-500" },
    { icon: DollarSign, title: "Cost Efficiency", description: "Lower rework and material waste", color: "from-yellow-500 to-orange-500" },
    { icon: Zap, title: "Continuous Operation", description: "24/7 printing and building", color: "from-red-500 to-pink-500" },
    { icon: Leaf, title: "Sustainability", description: "Low dust, low energy usage, eco-friendly", color: "from-teal-500 to-green-500" },
    { icon: Database, title: "Data-Driven", description: "AI monitors and tracks every operation", color: "from-indigo-500 to-blue-500" },
  ];

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Benefits of <span className="text-secondary">Robotic Construction</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className={`group hover:scale-105 transition-all duration-500 border-secondary/20 bg-card/50 backdrop-blur-sm hover:shadow-glow hover:border-secondary/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className={`inline-block p-4 bg-gradient-to-br ${benefit.color} rounded-2xl mb-4 shadow-lg group-hover:shadow-glow transition-shadow duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseOne = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const items = [
    {
      title: "Define Project Scope",
      description: "Luxury villa, smart home, tech office, R&D facility"
    },
    {
      title: "Feasibility Check",
      description: "Stable land, 10-15 ft clearance, power supply, 5G network readiness"
    },
    {
      title: "Regulatory Requirements",
      description: "Building plan approval, structural certification, site safety permissions"
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 1</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Project Definition & <span className="text-secondary">Feasibility</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <Card 
              key={index}
              className={`hover:shadow-glow transition-all duration-500 border-secondary/20 bg-card/80 backdrop-blur-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-white font-bold text-xl mb-4 shadow-md">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseTwo = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const robots = [
    { name: "Site Survey Drones", task: "Aerial mapping" },
    { name: "Excavation Robots", task: "Grading" },
    { name: "Bricklaying Robots", task: "Automated wall construction" },
    { name: "Concrete Printing Robots", task: "Wall printing" },
    { name: "Rebar Robots", task: "Reinforcement" },
    { name: "AGVs", task: "Material movement" },
    { name: "Inspection Drones", task: "Quality check" },
    { name: "Painting/Plastering Robots", task: "Finishing work" }
  ];

  return (
    <section id="digital-design" ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 2</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Digital Design & <span className="text-secondary">Robotic Planning</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            BIM modeling in Revit, SketchUp, Rhino — Integrating structure, walls, electrical, plumbing, and IoT
          </p>
        </div>

        <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
          <h3 className="text-2xl font-bold mb-6 text-center">Robotic Workflow Planning</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {robots.map((robot, index) => (
              <div 
                key={index}
                className="p-4 bg-gradient-to-br from-secondary/10 to-accent/10 border border-secondary/20 rounded-xl hover:border-secondary/50 transition-all duration-300 hover:shadow-glow"
              >
                <h4 className="font-bold text-foreground mb-2">{robot.name}</h4>
                <p className="text-sm text-muted-foreground">{robot.task}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const PhaseThree = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const steps = [
    "Land leveling using robotic graders",
    "Temporary pathways for robot mobility",
    "Installation of control stations, charging docks, storage, fencing, and sensors",
    "Automated foundation marking using Total Station robots",
    "Precision concrete pouring using robotic arms with alignment sensors"
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-[#1a2847] to-[#0a1628]">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 3</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Site <span className="text-secondary">Preparation</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {steps.map((step, index) => (
            <div 
              key={index}
              className={`p-6 bg-gradient-to-r from-secondary/10 to-accent/5 border border-secondary/30 rounded-xl hover:border-secondary/50 transition-all duration-500 hover:shadow-glow backdrop-blur-sm ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center text-white font-bold shadow-glow">
                  {index + 1}
                </div>
                <p className="text-white/90 text-lg">{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseFour = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const activities = [
    "Superstructure building using robotic bricklayers or concrete printers",
    "Drone-based progress scanning with live BIM dashboard updates",
    "AGVs transporting materials",
    "Robotic rebar fastening for RCC frames",
    "Roof and slab installation using lifting robots and laser alignment systems"
  ];

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 4</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Robotic Construction <span className="text-secondary">Execution</span>
          </h2>
          <div className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-secondary to-accent rounded-full shadow-glow">
            <p className="text-white font-bold text-lg">⚡ Up to 3x faster than manual construction</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {activities.map((activity, index) => (
            <Card 
              key={index}
              className={`hover:shadow-glow transition-all duration-500 border-secondary/20 bg-card/80 backdrop-blur-sm hover:scale-105 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center text-white font-bold shadow-md">
                    ✓
                  </div>
                  <p className="text-foreground text-lg leading-relaxed">{activity}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseFive = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const systems = [
    {
      title: "Electrical & Plumbing",
      items: ["Robots placing electrical conduits", "3D vision for internal routing accuracy", "Smart connectors and digital layouts"]
    },
    {
      title: "Interior Finishing",
      items: ["Robotic plastering and painting", "Automated tiling systems", "Cleaning robots"]
    },
    {
      title: "Smart Integration",
      items: ["IoT device installation", "EMS systems setup", "AI-based automation sensors"]
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-muted/30 to-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/10 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 5</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Systems <span className="text-secondary">Integration</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {systems.map((system, index) => (
            <Card 
              key={index}
              className={`hover:shadow-glow transition-all duration-500 border-secondary/20 bg-card/80 backdrop-blur-sm ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-foreground">{system.title}</h3>
                <ul className="space-y-3">
                  {system.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-secondary to-accent rounded-md flex items-center justify-center text-white text-xs font-bold mt-0.5">
                        {i + 1}
                      </div>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseSix = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const features = [
    "Live Digital Twin model updated by drones and robots",
    "AI detecting cracks, errors, misalignment",
    "Predictive analytics to forecast timeline and cost",
    "Automatic ultrasonic scanning and laser-based quality checks",
    "AI verifying design-to-reality accuracy",
    "Automated fire safety, electrical, and structural inspections"
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-[#0a1628] via-[#1a2847] to-[#050b16] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px]" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block px-4 py-2 bg-secondary/20 border border-secondary/30 rounded-full mb-4">
            <span className="text-secondary font-semibold text-sm">PHASE 6</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            AI Monitoring & <span className="text-secondary">Quality Control</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`p-6 bg-gradient-to-br from-secondary/10 via-accent/5 to-transparent border border-secondary/30 rounded-2xl hover:border-secondary/50 transition-all duration-500 hover:shadow-glow backdrop-blur-sm ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-xl flex items-center justify-center text-white shadow-glow">
                  <Cpu className="w-5 h-5" />
                </div>
                <p className="text-white/90 leading-relaxed">{feature}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PhaseSeven = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const items = [
    { title: "Solar Integration", description: "Solar panel installation by robotic cranes" },
    { title: "Water Systems", description: "Rainwater harvesting and smart irrigation" },
    { title: "Eco Materials", description: "Recycled materials and 3D-printed eco-bricks" },
    { title: "Final Testing", description: "Drone scans and automated report generation" }
  ];

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-green-900/20 via-background to-blue-900/20">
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
          {items.map((item, index) => (
            <Card 
              key={index}
              className={`hover:shadow-glow transition-all duration-500 border-green-500/20 bg-card/80 backdrop-blur-sm hover:scale-105 hover:border-green-500/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const SitePlan = () => {
  const { ref, isVisible } = useScrollAnimation();
  
  const planData = [
    { area: "3000 sq. ft.", purpose: "Robotic-constructed building (G+1)", tech: "Bricklaying & 3D printing robots" },
    { area: "1000 sq. ft.", purpose: "Robot docking & charging bay", tech: "AGVs, robotic arms, control station" },
    { area: "1000 sq. ft.", purpose: "Landscape & parking", tech: "Smart irrigation, solar canopy" }
  ];

  return (
    <section ref={ref} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Example Site Plan <span className="text-secondary">(5000 sq. ft.)</span>
          </h2>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="overflow-hidden rounded-2xl border border-secondary/20 shadow-glow">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-secondary to-accent">
                <tr>
                  <th className="px-6 py-4 text-left text-white font-bold">Area</th>
                  <th className="px-6 py-4 text-left text-white font-bold">Purpose</th>
                  <th className="px-6 py-4 text-left text-white font-bold">Technology</th>
                </tr>
              </thead>
              <tbody className={`bg-card/50 backdrop-blur-sm ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                {planData.map((row, index) => (
                  <tr 
                    key={index} 
                    className="border-t border-secondary/10 hover:bg-secondary/5 transition-colors duration-300"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <td className="px-6 py-4 font-semibold text-secondary">{row.area}</td>
                    <td className="px-6 py-4 text-foreground">{row.purpose}</td>
                    <td className="px-6 py-4 text-muted-foreground">{row.tech}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-to-br from-[#0a1628] via-[#1a2847] to-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Ready to Build with <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Robots?</span>
        </h2>
        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Experience the future of construction with our advanced robotic systems
        </p>
        <Button className="bg-gradient-to-r from-secondary to-accent hover:shadow-glow transition-all duration-300 text-white font-semibold px-10 py-6 text-lg rounded-full">
          Explore Our Robotic Projects
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
};

export default ConstructionTech;
