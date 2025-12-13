import { Building2, Clock, Shield, TrendingUp, Check, Zap, Leaf, Award, Users, LineChart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import highRiseImage from "@/assets/highrise-hero.jpg";
import midRiseImage from "@/assets/mid-rise.jpg";
import apartmentExterior from "@/assets/apartment-exterior.jpg";
import foundationConcrete from "@/assets/foundation-concrete.jpg";
import precastPrefabSystem from "@/assets/precast-prefab-system.jpg";
import foundationTesting from "@/assets/foundation-testing.jpg";
import printingProcess from "@/assets/printing-process.jpg";
import mivanTechnology from "@/assets/mivan-technology.jpg";
import glassFacades from "@/assets/glass-facades.jpg";
import digitalSurveying from "@/assets/digital-surveying.png";
const HighRise = () => {
  const constructionSection = useScrollAnimation();
  const sustainabilitySection = useScrollAnimation();
  const institutionalSection = useScrollAnimation();
  const lcaSection = useScrollAnimation();
  return <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: `url(${highRiseImage})`
      }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-background"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            Reaching New Heights
          </h1>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text mb-8 animate-fade-in text-teal-300">
            In Urban Architecture
          </h2>
          
        </div>
      </section>

      {/* Cutting-Edge Construction Solutions */}
      <section className="py-24 px-4 bg-gradient-to-b from-muted/30 to-background bg-teal-500">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12 animate-fade-in">
            <span className="font-semibold uppercase tracking-wider text-red-600">Our Expertise</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Cutting-Edge Construction Solutions</h2>
            <p className="max-w-3xl mx-auto text-lg text-primary-foreground">
              Leveraging advanced technologies and innovative methodologies to deliver exceptional high-rise structures that redefine urban skylines with precision and sustainability.
            </p>
          </div>

          <div ref={constructionSection.ref} className={`grid md:grid-cols-3 gap-8 transition-all duration-700 ${constructionSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            {/* Card 1: Next-Gen Tech */}
            <Card style={{
            transitionDelay: '0ms'
          }} className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-primary/20 hover:border-primary/50 bg-slate-50">
              <div className="aspect-video overflow-hidden">
                <img alt="High-rise building" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/b0b58539-dabc-4547-bcf6-b39cbf8959cb.jpg" />
              </div>
              <CardContent className="p-6 bg-accent-foreground">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-lg">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-foreground">Next-Gen Tech</h3>
                </div>
                <p className="mb-4 leading-relaxed text-gray-300">
                  Implementing AI-driven planning systems, drone surveying technology, and IoT-enabled smart construction management to optimize every phase of high-rise development. Our advanced modeling ensures structural integrity while reducing construction timelines by up to 30%.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-foreground">AI Integration</span>
                    <span className="font-semibold text-primary">95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Card 2: Modular Systems */}
            <Card style={{
            transitionDelay: '100ms'
          }} className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-secondary/20 hover:border-secondary/50 bg-accent-foreground">
              <div className="aspect-video overflow-hidden">
                <img src={mivanTechnology} alt="Mivan Technology" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <CardContent className="p-6 bg-accent-foreground">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-gradient-to-br from-secondary to-primary rounded-lg">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-foreground">​Mivan Technology </h3>
                </div>
                <p className="mb-4 leading-relaxed text-gray-300">Mivan Technology uses aluminum formwork for rapid monolithic construction, pouring walls and slabs in one go for enhanced strength.​ Reusable up to 250 times, it cuts construction time by 30-50% over timber/steel methods while providing smooth finishes that reduce plastering and labor.​              </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-foreground">Efficiency Gain</span>
                    <span className="font-semibold text-secondary">92%</span>
                  </div>
                  <Progress value={92} className="h-2 bg-secondary/20" />
                </div>
              </CardContent>
            </Card>

            {/* Card 3: Smart Materials */}
            <Card style={{
            transitionDelay: '200ms'
          }} className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-accent/20 hover:border-accent/50 bg-accent-foreground">
              <div className="aspect-video overflow-hidden">
                <img alt="Modern materials" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/9a7bca3b-304a-4e49-82e1-89985e745922.jpg" />
              </div>
              <CardContent className="p-6 bg-accent-foreground">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-gradient-to-br from-accent to-primary rounded-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-foreground">Smart Materials</h3>
                </div>
                <p className="mb-4 leading-relaxed text-gray-300">
                  Utilizing high-performance concrete blends, ultra-strong steel alloys, and self-healing materials that adapt to environmental conditions. Our innovative material science ensures structures withstand extreme weather, seismic activities, and time while maintaining aesthetic excellence.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Durability Index</span>
                    <span className="font-semibold text-accent">98%</span>
                  </div>
                  <Progress value={98} className="h-2 bg-accent/20" />
                </div>
              </CardContent>
            </Card>

            {/* Card 4: Steel Innovation */}
            <Card className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-primary/20 hover:border-primary/50" style={{
            transitionDelay: '300ms'
          }}>
              <div className="aspect-video overflow-hidden">
                <img src={precastPrefabSystem} alt="Precast & Prefab System" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <CardContent className="p-6 bg-accent-foreground">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-foreground">Precast &amp; Prefab System</h3>
                </div>
                <p className="mb-4 leading-relaxed text-gray-300">
                   Systems involve factory-manufactured concrete components, cast in reusable molds and cured in controlled environments for precise quality and durability.​
These systems enable rapid on-site assembly, slashing construction timelines from weeks to days while minimizing weather delays and labor needs.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-foreground">Structural Safety</span>
                    <span className="font-semibold text-primary">99%</span>
                  </div>
                  <Progress value={99} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Card 5: Glass Façades */}
            <Card style={{
            transitionDelay: '400ms'
          }} className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-secondary/20 hover:border-secondary/50 bg-accent-foreground">
              <div className="aspect-video overflow-hidden">
                <img src={glassFacades} alt="Glass Façades" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <CardContent className="p-6 bg-accent-foreground">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-gradient-to-br from-secondary to-accent rounded-lg">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-foreground">Glass Façades</h3>
                </div>
                <p className="mb-4 leading-relaxed text-slate-300">
                  Engineering energy-efficient glass curtain walls with triple-glazing technology, solar heat rejection, and dynamic tinting systems. Our façade solutions maximize natural light, reduce energy consumption by 45%, and create stunning architectural statements.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-foreground">Energy Efficiency</span>
                    <span className="font-semibold text-secondary">94%</span>
                  </div>
                  <Progress value={94} className="h-2 bg-secondary/20" />
                </div>
              </CardContent>
            </Card>

            {/* Card 6: Digital Surveying */}
            <Card style={{
            transitionDelay: '500ms'
          }} className="group overflow-hidden hover:shadow-xl transition-all duration-500 border-accent/20 hover:border-accent/50 bg-accent-foreground">
              <div className="aspect-video overflow-hidden">
                <img src={digitalSurveying} alt="Digital Surveying" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <CardContent className="p-6 bg-accent-foreground">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 bg-gradient-to-br from-accent to-secondary rounded-lg">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-primary-foreground">Digital Surveying</h3>
                </div>
                <p className="mb-4 leading-relaxed text-gray-300">
                  Leveraging LiDAR scanning, 3D mapping, and real-time site monitoring through aerial drones and ground-based sensors. Our digital precision ensures millimeter-accurate measurements, clash detection, and seamless coordination across all construction phases.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-foreground">Precision Level</span>
                    <span className="font-semibold text-accent">97%</span>
                  </div>
                  <Progress value={97} className="h-2 bg-accent/20" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technical Profile Stats */}
      <section className="py-20 bg-gradient-to-br from-[hsl(217,91%,15%)] to-[hsl(210,100%,12%)] text-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-5xl font-bold text-primary mb-2">48%</div>
              <p className="text-slate-300">Cost Reduction</p>
            </div>
            <div className="animate-fade-in" style={{
            animationDelay: "0.1s"
          }}>
              <div className="text-5xl font-bold text-accent mb-2">30%</div>
              <p className="text-slate-300">Faster Delivery</p>
            </div>
            <div className="animate-fade-in" style={{
            animationDelay: "0.2s"
          }}>
              <div className="text-5xl font-bold text-secondary mb-2">95%</div>
              <p className="text-slate-300">Client Satisfaction</p>
            </div>
            <div className="animate-fade-in" style={{
            animationDelay: "0.3s"
          }}>
              <div className="text-5xl font-bold text-primary mb-2">99%</div>
              <p className="text-slate-300">Safety Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Building Tomorrow's Sustainable Skylines */}
      <section className="py-24 px-4 bg-gradient-to-b from-[hsl(180,50%,97%)] to-background">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12 animate-fade-in">
            <span className="font-semibold uppercase tracking-wider text-red-600">Sustainability First</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Building Tomorrow's Sustainable Skylines</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              Pioneering eco-conscious architecture that harmonizes urban growth with environmental responsibility, creating structures that benefit communities and the planet for generations.
            </p>
          </div>

          {/* Hero Card */}
          <div className="mb-12 relative rounded-2xl overflow-hidden shadow-2xl group">
            <div className="aspect-[21/9] relative">
              <img src={highRiseImage} alt="Sustainable skyline" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(217,91%,15%)] via-[hsl(217,91%,15%)]/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-bold mb-2">Carbon-Smart Buildings</h3>
                <p className="text-slate-200 max-w-2xl text-lg">
                  An iconic, energy‑smart tower with 45% lower consumption, near‑zero downtime, and a waitlist of buyers who want to live and invest there.
                </p>
              </div>
            </div>
          </div>

          {/* Sustainability Cards */}
          <div ref={sustainabilitySection.ref} className={`grid md:grid-cols-4 gap-6 transition-all duration-700 ${sustainabilitySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <Card className="relative overflow-hidden bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border-primary/30 hover:border-primary/60 hover:shadow-2xl transition-all duration-500 group" style={{
            transitionDelay: '0ms'
          }}>
              {/* Decorative gradient orbs */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-700" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
              
              <CardContent className="p-8 relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-primary via-accent to-primary rounded-xl shadow-lg shadow-primary/20">
                    <Leaf className="w-7 h-7 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-primary/20 border border-primary/40 rounded-full text-xs font-bold text-primary">
                    PLATINUM
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white">LEED Certified Excellence</h3>
                
                <p className="text-slate-200 mb-6 leading-relaxed">
                  Achieving Platinum LEED certification through innovative sustainable design, advanced energy-efficient systems, water conservation strategies, and renewable material sourcing. Our comprehensive approach reduces environmental impact by 65% while creating healthier living and working environments. We integrate cutting-edge green building technologies with proven sustainability practices to exceed the highest environmental standards.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">Energy optimization systems</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">Sustainable material sourcing</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">65% carbon footprint reduction</span>
                  </div>
                </div>
                
                <div className="space-y-2 pt-4 border-t border-slate-700/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Certification Score</span>
                    <span className="font-bold text-primary text-lg">98%</span>
                  </div>
                  <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />
                    <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full shadow-lg shadow-primary/50 transition-all duration-1000" style={{
                    width: '98%'
                  }} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border-secondary/30 hover:border-secondary/60 hover:shadow-2xl transition-all duration-500 group" style={{
            transitionDelay: '100ms'
          }}>
              {/* Decorative gradient orbs */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/20 rounded-full blur-3xl group-hover:bg-secondary/30 transition-all duration-700" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary/20 rounded-full blur-2xl" />
              
              <CardContent className="p-8 relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-secondary via-primary to-secondary rounded-xl shadow-lg shadow-secondary/20">
                    <Zap className="w-7 h-7 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-secondary/20 border border-secondary/40 rounded-full text-xs font-bold text-secondary">
                    RENEWABLE
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white">Solar Power Integration</h3>
                
                <p className="text-slate-200 mb-6 leading-relaxed">
                  Integrating state-of-the-art rooftop solar arrays and building-integrated photovoltaic (BIPV) systems that generate 40% of building energy needs with seamless smart grid connectivity. Our advanced solar solutions feature high-efficiency panels, intelligent energy storage systems, and real-time monitoring dashboards. The integration reduces utility costs, ensures energy independence, and contributes to carbon-neutral operations.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-secondary shrink-0" />
                    <span className="text-sm">40% building energy generation</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-secondary shrink-0" />
                    <span className="text-sm">Smart grid connectivity</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-secondary shrink-0" />
                    <span className="text-sm">Energy storage systems</span>
                  </div>
                </div>
                
                <div className="space-y-2 pt-4 border-t border-slate-700/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Energy Generation</span>
                    <span className="font-bold text-secondary text-lg">91%</span>
                  </div>
                  <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-secondary via-primary to-secondary opacity-20" />
                    <div className="h-full bg-gradient-to-r from-secondary to-primary rounded-full shadow-lg shadow-secondary/50 transition-all duration-1000" style={{
                    width: '91%'
                  }} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border-accent/30 hover:border-accent/60 hover:shadow-2xl transition-all duration-500 group" style={{
            transitionDelay: '200ms'
          }}>
              {/* Decorative gradient orbs */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/30 transition-all duration-700" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/20 rounded-full blur-2xl" />
              
              <CardContent className="p-8 relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-accent via-secondary to-accent rounded-xl shadow-lg shadow-accent/20">
                    <TrendingUp className="w-7 h-7 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-accent/20 border border-accent/40 rounded-full text-xs font-bold text-accent">
                    ECO-SMART
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white">Green Roofs & Gardens</h3>
                
                <p className="text-slate-200 mb-6 leading-relaxed">
                  Designing expansive vegetated rooftops and vertical gardens that reduce urban heat island effect by up to 5°C, manage stormwater runoff, and provide valuable community green spaces. Our living roof systems feature native plant species, automated irrigation, and biodiversity habitats. These sustainable spaces improve air quality, extend roof lifespan by 2-3x, and create recreational areas that enhance urban well-being.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-sm">Urban heat island mitigation</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-sm">Stormwater management</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-accent shrink-0" />
                    <span className="text-sm">Community green spaces</span>
                  </div>
                </div>
                
                <div className="space-y-2 pt-4 border-t border-slate-700/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Green Coverage</span>
                    <span className="font-bold text-accent text-lg">87%</span>
                  </div>
                  <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-accent via-secondary to-accent opacity-20" />
                    <div className="h-full bg-gradient-to-r from-accent to-secondary rounded-full shadow-lg shadow-accent/50 transition-all duration-1000" style={{
                    width: '87%'
                  }} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border-primary/30 hover:border-primary/60 hover:shadow-2xl transition-all duration-500 group" style={{
            transitionDelay: '300ms'
          }}>
              {/* Decorative gradient orbs */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-all duration-700" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
              
              <CardContent className="p-8 relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-to-br from-primary via-accent to-primary rounded-xl shadow-lg shadow-primary/20">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <span className="px-3 py-1 bg-primary/20 border border-primary/40 rounded-full text-xs font-bold text-primary">
                    CERTIFIED
                  </span>
                </div>
                
                <h3 className="text-2xl font-bold mb-3 text-white">ESG Compliance Excellence</h3>
                
                <p className="text-slate-200 mb-6 leading-relaxed">
                  Maintaining rigorous Environmental, Social, and Governance (ESG) standards with comprehensive transparent reporting and third-party auditing across all construction projects. Our ESG framework encompasses carbon tracking, ethical labor practices, community engagement programs, and long-term sustainability goals. We ensure full compliance with international standards while delivering measurable positive impact on society and the environment.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">Third-party ESG auditing</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">Transparent impact reporting</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-sm">International compliance</span>
                  </div>
                </div>
                
                <div className="space-y-2 pt-4 border-t border-slate-700/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Standards Met</span>
                    <span className="font-bold text-primary text-lg">96%</span>
                  </div>
                  <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />
                    <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full shadow-lg shadow-primary/50 transition-all duration-1000" style={{
                    width: '96%'
                  }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* LCA Performance Excellence */}
      <section className="py-24 px-4 bg-neutral-950">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-primary-foreground">LCA Performance Excellence</h2>
            <p className="text-lg text-gray-300">
              Life Cycle Assessment metrics demonstrating our commitment to sustainable construction practices.
            </p>
          </div>

          <div ref={lcaSection.ref} className={`grid md:grid-cols-3 gap-8 transition-all duration-700 ${lcaSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <Card style={{
            transitionDelay: '0ms'
          }}>
              <CardContent className="p-8">
                <h3 className="font-bold mb-6 text-center text-xl">Construction Phase</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Material Efficiency</span>
                      <span className="text-sm font-semibold text-primary">94%</span>
                    </div>
                    <Progress value={94} />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Waste Reduction</span>
                      <span className="text-sm font-semibold text-secondary">89%</span>
                    </div>
                    <Progress value={89} className="bg-secondary/20" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Energy Optimization</span>
                      <span className="text-sm font-semibold text-accent">92%</span>
                    </div>
                    <Progress value={92} className="bg-accent/20" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card style={{
            transitionDelay: '100ms'
          }}>
              <CardContent className="p-8">
                <h3 className="font-bold mb-6 text-center text-xl">Operational Phase</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Energy Savings</span>
                      <span className="text-sm font-semibold text-primary">88%</span>
                    </div>
                    <Progress value={88} />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Water Conservation</span>
                      <span className="text-sm font-semibold text-secondary">91%</span>
                    </div>
                    <Progress value={91} className="bg-secondary/20" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Carbon Reduction</span>
                      <span className="text-sm font-semibold text-accent">85%</span>
                    </div>
                    <Progress value={85} className="bg-accent/20" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card style={{
            transitionDelay: '200ms'
          }}>
              <CardContent className="p-8">
                <h3 className="font-bold mb-6 text-center text-xl">End-of-Life</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Recyclability</span>
                      <span className="text-sm font-semibold text-primary">96%</span>
                    </div>
                    <Progress value={96} />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Material Recovery</span>
                      <span className="text-sm font-semibold text-secondary">93%</span>
                    </div>
                    <Progress value={93} className="bg-secondary/20" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Circular Economy</span>
                      <span className="text-sm font-semibold text-accent">90%</span>
                    </div>
                    <Progress value={90} className="bg-accent/20" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Sustainability Impact */}
      <section className="py-20 bg-gradient-to-r from-primary via-secondary to-accent text-white">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">2.5M</div>
              <p className="text-slate-100">Tons CO₂ Saved</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">45%</div>
              <p className="text-slate-100">Energy Reduction</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">1.8M</div>
              <p className="text-slate-100">Sq Ft Green Space</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">25+</div>
              <p className="text-slate-100">LEED Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional-Grade Excellence */}
      <section className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12 animate-fade-in">
            <span className="font-semibold uppercase tracking-wider text-red-600">Premium Standards</span>
            <h2 className="text-4xl font-bold mt-2 mb-4">Institutional-Grade Excellence</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
              Delivering world-class construction standards that meet the most demanding institutional requirements with uncompromising quality and precision.
            </p>
          </div>

          <div ref={institutionalSection.ref} className={`grid md:grid-cols-3 gap-8 transition-all duration-700 ${institutionalSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            {/* Excellence Card 1 */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/50" style={{
            transitionDelay: '0ms'
          }}>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Scalable Engineering</h3>
                    <span className="text-xs text-primary font-semibold">CLASS A+</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Implementing modular construction frameworks that scale from 20-story mid-rises to 80+ story skyscrapers.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Vertical construction expertise up to 100 floors</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Advanced load calculation systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">BIM-integrated planning workflows</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Excellence Card 2 */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-secondary/50" style={{
            transitionDelay: '100ms'
          }}>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-secondary to-primary rounded-xl">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Safety Certifications</h3>
                    <span className="text-xs text-secondary font-semibold">ISO 45001</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Maintaining industry-leading safety protocols certified by international standards bodies.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm">ISO 45001 occupational health & safety</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm">OSHA compliance and audits</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm">24/7 safety monitoring systems</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Excellence Card 3 */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-accent/50" style={{
            transitionDelay: '200ms'
          }}>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-accent to-secondary rounded-xl">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Project Management</h3>
                    <span className="text-xs text-accent font-semibold">PMI CERTIFIED</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Deploying PMI-certified project managers with decades of high-rise experience. Our integrated project delivery method combines real-time tracking, stakeholder communication, budget optimization, and milestone management.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Agile construction methodology</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Real-time progress dashboards</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Integrated stakeholder portals</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Excellence Card 4 */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-primary/50" style={{
            transitionDelay: '300ms'
          }}>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-xl">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Smart Integration</h3>
                    <span className="text-xs text-primary font-semibold">IoT ENABLED</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Embedding IoT sensors, smart building systems, and automation throughout construction and operation to create intelligent, responsive high-rise buildings.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Building automation systems (BAS)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">Predictive maintenance AI</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">5G infrastructure readiness</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Excellence Card 5 */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-secondary/50" style={{
            transitionDelay: '400ms'
          }}>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-secondary to-accent rounded-xl">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Quality Assurance</h3>
                    <span className="text-xs text-secondary font-semibold">ISO 9001</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Operating under ISO 9001 quality management systems with rigorous inspection protocols at every construction phase.                 
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm">100% material traceability</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm">Independent third-party testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                    <span className="text-sm">Digital twin verification systems</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Excellence Card 6 */}
            <Card className="group hover:shadow-2xl transition-all duration-500 border-2 hover:border-accent/50" style={{
            transitionDelay: '500ms'
          }}>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-br from-accent to-primary rounded-xl">
                    <LineChart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Financial Excellence</h3>
                    <span className="text-xs text-accent font-semibold">AAA RATED</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Maintaining AAA financial ratings with transparent budget management, cost optimization strategies, and value engineering that ensures maximum return on investment.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Real-time budget tracking systems</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Value engineering optimization</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">Lifecycle cost analysis</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-16 px-4 bg-gradient-to-b from-muted/30 to-background bg-destructive">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-lg text-primary-foreground">
              A systematic approach to high-rise excellence.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            <Card className="text-center hover:shadow-lg transition-all duration-300 bg-sidebar-foreground">
              <CardContent className="p-8 bg-zinc-700">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center bg-red-600">
                  <span className="text-2xl font-bold text-white">1</span>
                </div>
                <h3 className="font-bold mb-2 text-slate-50">Strategic Planning</h3>
                <p className="text-slate-300 text-sm">Comprehensive site analysis, feasibility studies, and stakeholder alignment to establish project vision and objectives.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300 bg-sidebar-foreground">
              <CardContent className="p-8 bg-zinc-700">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-secondary to-primary rounded-full flex items-center justify-center bg-red-600">
                  <span className="text-2xl font-bold text-white">2</span>
                </div>
                <h3 className="font-bold mb-2 text-zinc-50">Engineering Design</h3>
                <p className="text-slate-300 text-sm">Advanced BIM modeling, structural optimization, and integrated MEP design ensuring maximum efficiency and safety compliance.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8 bg-zinc-700">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent to-secondary rounded-full flex items-center justify-center bg-red-600">
                  <span className="text-2xl font-bold text-white">3</span>
                </div>
                <h3 className="font-bold mb-2 text-zinc-50">Smart Construction</h3>
                <p className="text-slate-300 text-sm">IoT-enabled execution with real-time monitoring, automated quality control, and sustainable construction practices throughout the build phase.</p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all duration-300">
              <CardContent className="p-8 bg-zinc-700">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center bg-red-600">
                  <span className="text-2xl font-bold text-white">4</span>
                </div>
                <h3 className="font-bold mb-2 text-zinc-50">Delivery & Support</h3>
                <p className="text-slate-300 text-sm">Seamless handover with comprehensive documentation, training programs, and ongoing maintenance support for long-term operational excellence.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Ready to Build <br />Your Dream <br />Project?
            </h2>
            <p className="text-muted-foreground text-lg">
              Let's discuss your high-rise vision and turn it into reality.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>;
};
export default HighRise;