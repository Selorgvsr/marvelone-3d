import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import foundationConcrete from "@/assets/foundation-concrete.jpg";
import foundationTesting from "@/assets/foundation-testing.jpg";
import sitPreparation from "@/assets/site-preparation.jpg";
import midRiseBuilding from "@/assets/mid-rise.jpg";
import printingProcess from "@/assets/printing-process.jpg";
import smartAutomation from "@/assets/smart-automation.jpg";
import smartInterior from "@/assets/smart-interior.jpg";
import smartInteriors from "@/assets/smart-interiors.jpg";

const MidRise = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${midRiseBuilding})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in">
            Building Tomorrow's
          </h1>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-8 animate-fade-in">
            Urban Landscapes
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 animate-fade-in">
            Innovative mid-rise construction solutions combining cutting-edge technology, 
            sustainable practices, and architectural excellence for modern urban living.
          </p>
        </div>
      </section>

      {/* Advanced Foundation Systems */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Advanced Foundation Systems
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Engineering excellence from the ground up
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { img: foundationConcrete, title: "Deep Foundation Technology" },
              { img: foundationTesting, title: "Structural Testing" },
              { img: sitPreparation, title: "Site Preparation" }
            ].map((item, idx) => (
              <Card key={idx} className="overflow-hidden group hover-scale animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-bold text-xl">{item.title}</h3>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-10 bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 border-2 border-primary/30 shadow-2xl animate-fade-in relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
            
            <div className="grid md:grid-cols-2 gap-10 relative z-10">
              <div className="space-y-5">
                <div className="inline-block px-4 py-2 bg-primary/20 rounded-full border border-primary/30 mb-2">
                  <span className="text-primary font-semibold text-sm">Core Technology</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 leading-tight">Foundation Excellence</h3>
                <p className="text-slate-200 leading-relaxed text-base">
                  Our advanced foundation systems utilize state-of-the-art deep piling technology, 
                  engineered to provide unparalleled stability for mid-rise structures. Through comprehensive 
                  soil stabilization techniques and geotechnical analysis, we ensure optimal load distribution 
                  and long-term structural integrity.
                </p>
                <p className="text-slate-200 leading-relaxed text-base">
                  Each foundation is designed with earthquake-resistant capabilities, incorporating seismic 
                  isolation systems and flexible connection points that allow controlled movement during ground 
                  motion. Advanced waterproofing membranes and drainage systems protect against moisture 
                  intrusion and groundwater pressure.
                </p>
                <div className="flex items-center gap-3 pt-4">
                  <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                  <span className="text-primary font-semibold text-sm">Industry Leading</span>
                </div>
              </div>
              <div className="space-y-5">
                <div className="inline-block px-4 py-2 bg-accent/20 rounded-full border border-accent/30 mb-2">
                  <span className="text-accent font-semibold text-sm">Innovation</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-4 leading-tight">Technical Innovation</h3>
                <p className="text-slate-200 leading-relaxed text-base">
                  We employ cutting-edge monitoring systems that continuously assess foundation performance, 
                  including settlement sensors and load cells that provide real-time data throughout the 
                  building's lifecycle. Our concrete mix designs incorporate high-performance additives for 
                  enhanced durability and resistance to environmental factors.
                </p>
                <p className="text-slate-200 leading-relaxed text-base">
                  Pre-construction soil testing and computer-aided foundation design ensure that every project 
                  meets or exceeds local building codes and international standards. Our commitment to quality 
                  includes comprehensive quality control procedures and third-party verification at every stage 
                  of foundation construction.
                </p>
                <div className="flex items-center gap-3 pt-4">
                  <div className="w-12 h-1 bg-gradient-to-r from-accent to-primary rounded-full"></div>
                  <span className="text-accent font-semibold text-sm">Certified Quality</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Advanced Structural Framework Solutions */}
      <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Advanced Structural Framework Solutions
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Building strength, stability, and architectural beauty
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="overflow-hidden group hover-scale animate-fade-in">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={printingProcess} 
                  alt="Structural Framework"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-white font-bold text-2xl">Modern Construction</h3>
              </div>
            </Card>
            <Card className="overflow-hidden group hover-scale animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={smartAutomation} 
                  alt="Smart Construction"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <h3 className="absolute bottom-4 left-4 text-white font-bold text-2xl">Automated Systems</h3>
              </div>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                title: "Hybrid Steel-RCC Design",
                desc: "Advanced combination of reinforced concrete and structural steel for optimal strength-to-weight ratio",
                icon: "🏗️"
              },
              {
                title: "Seismic Safety Systems",
                desc: "Engineered dampers and flexible joints that absorb and dissipate earthquake energy effectively",
                icon: "🛡️"
              },
              {
                title: "Modular Components",
                desc: "Prefabricated structural elements that reduce construction time by up to 40% while ensuring precision",
                icon: "⚡"
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 hover-scale animate-fade-in bg-gradient-to-br from-card to-muted/30" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>

          <Card className="p-10 bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border-2 border-accent/30 shadow-2xl animate-fade-in relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="inline-block px-4 py-2 bg-accent/20 rounded-full border border-accent/30">
                  <span className="text-accent font-semibold text-sm">Structural Innovation</span>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-accent/50 to-transparent"></div>
              </div>
              
              <h3 className="text-3xl font-bold mb-8 text-white leading-tight">Structural Engineering Excellence</h3>
              
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <p className="text-slate-200 leading-relaxed text-base">
                      Our structural framework solutions employ modern RCC and steel hybrid structures that combine 
                      the compressive strength of concrete with the tensile capabilities of steel, creating buildings 
                      that are both robust and flexible. Each structural element is precisely engineered using advanced 
                      computational modeling to optimize material usage while maintaining superior safety margins.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                    <p className="text-slate-200 leading-relaxed text-base">
                      Seismic safety is integrated into every aspect of our framework design, with base isolators, 
                      moment-resisting frames, and energy dissipation systems that protect occupants and property 
                      during seismic events. Our structures meet and exceed international earthquake resistance standards.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <p className="text-slate-200 leading-relaxed text-base">
                      The use of modular structural components enables faster construction timelines without compromising 
                      quality. These prefabricated elements are manufactured in controlled environments, ensuring consistent 
                      quality and reducing on-site construction waste by up to 60%.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                    <p className="text-slate-200 leading-relaxed text-base">
                      Sustainable materials are at the core of our framework solutions, incorporating recycled steel, 
                      low-carbon concrete alternatives, and eco-friendly additives that reduce the carbon footprint 
                      of each project by up to 35%. We prioritize materials with Environmental Product Declarations 
                      and third-party sustainability certifications.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                    <p className="text-slate-200 leading-relaxed text-base">
                      Advanced connection systems between structural elements ensure load transfer efficiency and 
                      structural continuity throughout the building. These connections are designed for ease of 
                      assembly while maintaining the highest standards of structural performance and long-term durability.
                    </p>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                    <p className="text-slate-200 leading-relaxed text-base">
                      Regular structural health monitoring systems can be integrated into the framework, providing 
                      continuous assessment of building performance and early detection of any structural concerns, 
                      ensuring peace of mind for building owners and occupants throughout the structure's lifespan.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
                <div className="w-16 h-1 bg-gradient-to-r from-accent via-primary to-accent rounded-full"></div>
                <span className="text-white/90 font-semibold text-sm">Certified & Tested Solutions</span>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Advanced Construction Technologies */}
      <section className="py-20 bg-gradient-to-b from-background via-muted/10 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Advanced Construction Technologies
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Leveraging innovation for superior construction outcomes
            </p>
          </div>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mb-12">
            {[
              {
                title: "BIM Modeling",
                desc: "Complete 3D digital twins for precise planning and clash detection",
                gradient: "from-blue-500/20 to-cyan-500/20"
              },
              {
                title: "Smart Analytics",
                desc: "Real-time data monitoring and predictive maintenance systems",
                gradient: "from-purple-500/20 to-pink-500/20"
              },
              {
                title: "Robotic Construction",
                desc: "Automated machinery for precision and efficiency in every task",
                gradient: "from-green-500/20 to-emerald-500/20"
              },
              {
                title: "Drone Surveillance",
                desc: "Aerial monitoring and progress tracking with AI-powered insights",
                gradient: "from-orange-500/20 to-red-500/20"
              }
            ].map((item, idx) => (
              <Card key={idx} className={`p-6 hover-scale animate-fade-in bg-gradient-to-br ${item.gradient} backdrop-blur-sm border-2`} style={{ animationDelay: `${idx * 0.1}s` }}>
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="overflow-hidden group hover-scale animate-fade-in">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={smartAutomation} 
                  alt="Construction Technology"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-2xl mb-2">Digital Construction</h3>
                  <p className="text-white/80 text-sm">Technology-driven precision at every stage</p>
                </div>
              </div>
            </Card>
            <Card className="overflow-hidden group hover-scale animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={smartInterior} 
                  alt="Smart Integration"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-white font-bold text-2xl mb-2">Intelligent Systems</h3>
                  <p className="text-white/80 text-sm">Smart building integration from day one</p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-8 bg-gradient-to-br from-card via-primary/5 to-accent/5 border-2 animate-fade-in">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Technology-Driven Construction Excellence</h3>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Building Information Modeling (BIM) is at the heart of our construction process, creating comprehensive 
                digital representations that allow for virtual construction before breaking ground. This technology enables 
                clash detection, cost optimization, and seamless coordination between architectural, structural, and MEP 
                systems, reducing costly errors and rework by up to 75%.
              </p>
              <p className="text-muted-foreground">
                Our smart construction analytics platform collects and analyzes data from multiple sources including IoT 
                sensors, equipment telematics, and progress tracking systems. Machine learning algorithms identify patterns 
                and predict potential delays or quality issues before they occur, enabling proactive management and ensuring 
                projects stay on schedule and within budget.
              </p>
              <p className="text-muted-foreground">
                Robotic machinery and automated construction equipment deliver unprecedented precision and consistency in 
                tasks ranging from concrete placement to finishing work. These systems work continuously with minimal 
                supervision, dramatically improving productivity while maintaining the highest quality standards. Automated 
                quality control systems using computer vision verify work quality in real-time.
              </p>
              <p className="text-muted-foreground">
                Energy-efficient wall systems incorporating advanced insulation materials and thermal break technology 
                minimize heat transfer, reducing heating and cooling costs by up to 40%. These walls also integrate 
                acoustic insulation that exceeds industry standards, creating peaceful living environments even in dense 
                urban settings with noise reduction ratings of STC 60+.
              </p>
              <p className="text-muted-foreground">
                Green building certifications including LEED, BREEAM, and local environmental standards are integrated 
                into every project from conception. Our sustainable construction practices include waste reduction strategies, 
                water conservation systems, renewable energy preparation, and the use of low-VOC materials that contribute 
                to superior indoor air quality and occupant health.
              </p>
              <p className="text-muted-foreground">
                Drone technology provides unprecedented visibility into construction progress with daily or weekly aerial 
                surveys that create detailed 3D models. These models are compared against BIM plans using AI algorithms to 
                automatically identify deviations, ensuring construction accuracy and providing stakeholders with transparent, 
                real-time project updates through intuitive web dashboards.
              </p>
            </div>
          </Card>
        </div>
      </section>

      {/* Urban Living Excellence */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Urban Living Excellence
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Modern lifestyle amenities meet architectural sophistication
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { img: smartInteriors, title: "Smart Interiors", desc: "Intelligent home automation and climate control" },
              { img: smartInterior, title: "Premium Finishes", desc: "Luxury materials and contemporary design" },
              { img: midRiseBuilding, title: "Skyline Views", desc: "Panoramic urban vistas from every unit" }
            ].map((item, idx) => (
              <Card key={idx} className="overflow-hidden group hover-scale animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-xl mb-2">{item.title}</h3>
                    <p className="text-white/80 text-sm">{item.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-10 bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 border-2 border-primary/30 shadow-2xl animate-fade-in relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="inline-block px-4 py-2 bg-primary/20 rounded-full border border-primary/30">
                  <span className="text-primary font-semibold text-sm">Premium Living</span>
                </div>
                <div className="flex-1 h-px bg-gradient-to-r from-primary/50 to-transparent"></div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-1 bg-gradient-to-r from-accent to-primary rounded-full"></div>
                    <h3 className="text-2xl font-bold text-white">Lifestyle Amenities</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                      <p className="text-slate-200 leading-relaxed text-base">
                        Our mid-rise developments redefine urban living with thoughtfully curated amenities that cater to modern 
                        lifestyles. Rooftop gardens and green terraces provide serene outdoor spaces where residents can relax, 
                        socialize, and enjoy stunning city views. These spaces feature sustainable landscaping, comfortable seating 
                        areas, and often include outdoor kitchens and entertainment zones perfect for gatherings.
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <p className="text-slate-200 leading-relaxed text-base">
                        Smart home technology is seamlessly integrated into every residence, offering residents complete control 
                        over lighting, climate, security, and entertainment systems through intuitive mobile apps. Voice-activated 
                        controls, automated blinds, and energy monitoring systems provide convenience while optimizing energy 
                        efficiency and reducing utility costs.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                    <h3 className="text-2xl font-bold text-white">Modern Interior Design</h3>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <p className="text-slate-200 leading-relaxed text-base">
                        Interior spaces feature open-concept layouts with floor-to-ceiling windows that maximize natural light 
                        and create a sense of spaciousness. Premium finishes include engineered hardwood floors, quartz countertops, 
                        designer fixtures, and custom cabinetry that blend aesthetic appeal with functional durability. Neutral 
                        color palettes provide a sophisticated backdrop for personalization.
                      </p>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0"></div>
                      <p className="text-slate-200 leading-relaxed text-base">
                        Each building includes modern amenities such as state-of-the-art fitness centers, co-working spaces, 
                        resident lounges, and secure package rooms. Energy-efficient HVAC systems maintain optimal comfort while 
                        triple-glazed windows provide superior insulation and noise reduction, creating tranquil living environments 
                        in the heart of the city. Dedicated storage and convenient parking complete the exceptional living experience.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
                <div className="w-16 h-1 bg-gradient-to-r from-primary via-accent to-primary rounded-full"></div>
                <span className="text-white/90 font-semibold text-sm">Luxury Urban Living Redefined</span>
              </div>
            </div>
          </Card>

          <div className="grid md:grid-cols-4 gap-6 mt-12">
            {[
              { 
                icon: "🏋️", 
                title: "Fitness Center", 
                desc: "Modern equipment & wellness facilities",
                gradient: "from-orange-500/20 via-red-500/20 to-pink-500/20",
                iconBg: "bg-gradient-to-br from-orange-500 to-red-500"
              },
              { 
                icon: "🌿", 
                title: "Rooftop Gardens", 
                desc: "Green spaces with panoramic views",
                gradient: "from-green-500/20 via-emerald-500/20 to-teal-500/20",
                iconBg: "bg-gradient-to-br from-green-500 to-emerald-500"
              },
              { 
                icon: "💼", 
                title: "Co-Working Spaces", 
                desc: "Professional work environments",
                gradient: "from-blue-500/20 via-indigo-500/20 to-purple-500/20",
                iconBg: "bg-gradient-to-br from-blue-500 to-indigo-500"
              },
              { 
                icon: "🎯", 
                title: "Smart Technology", 
                desc: "Integrated home automation systems",
                gradient: "from-purple-500/20 via-fuchsia-500/20 to-pink-500/20",
                iconBg: "bg-gradient-to-br from-purple-500 to-fuchsia-500"
              }
            ].map((item, idx) => (
              <Card 
                key={idx} 
                className={`p-8 text-center hover-scale animate-fade-in bg-gradient-to-br ${item.gradient} backdrop-blur-sm border-2 border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden`} 
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className={`relative inline-flex items-center justify-center w-20 h-20 rounded-2xl ${item.iconBg} shadow-lg mb-4 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <span className="text-4xl">{item.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground relative">{item.title}</h3>
                <p className="text-muted-foreground relative">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center bg-gradient-to-br from-primary/10 via-accent/10 to-primary/5 border-2 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Ready to Build Your Urban Vision?</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Partner with us to create exceptional mid-rise developments that set new standards in urban living.
            </p>
            <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-4 rounded-lg transition-all hover-scale">
              Start Your Project
            </button>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MidRise;
