import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle2, Zap, Shield, Target } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import ecoHome from "@/assets/eco-home.jpg";
import greenFacade from "@/assets/green-facade.jpg";
import highRise from "@/assets/high-rise.jpg";
import ecoComm from "@/assets/eco-community.jpg";

const MidRise = () => {
  const hero = useScrollAnimation();
  const section1 = useScrollAnimation();
  const section2 = useScrollAnimation();
  const section3 = useScrollAnimation();
  const section4 = useScrollAnimation();
  const section5 = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1a2332] via-[#0f1923] to-[#1a2332]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzEwYjk4MSIgc3Ryb2tlLXdpZHRoPSIxIiBvcGFjaXR5PSIuMiIvPjwvZz48L3N2Zz4=')] bg-repeat"></div>
        </div>
        
        <div ref={hero.ref} className={`relative z-10 container mx-auto px-4 text-center transition-all duration-1000 ${hero.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Crafting Tomorrow's<br />Spaces
          </h1>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="text-primary">Smart</span>, <span className="text-secondary">Sustainable</span>,<br />
            and <span className="text-accent">Wellness-Driven</span>
          </h2>
          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Using advanced 3D printing technology and eco-conscious engineering to revolutionize modern living spaces with innovative, sustainable, and wellness-centered designs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Learn More
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              View Projects
            </Button>
          </div>
        </div>
      </section>

      {/* Building the Future of Living */}
      <section ref={section1.ref} className="py-20 bg-background">
        <div className={`container mx-auto px-4 transition-all duration-1000 delay-200 ${section1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-2">
                <span className="text-primary font-semibold text-sm">Our Mission</span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
                Building the<br />
                <span className="text-primary">Future of Living</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We are revolutionizing the construction industry by combining 3D printing technology with sustainable materials and smart design principles. Our mission is to create homes that are not only beautiful and functional but also environmentally responsible and technologically advanced.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every project we undertake is built with precision, care, and a commitment to innovation. From eco-friendly materials to automated construction processes, we're redefining what it means to build for tomorrow.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Advanced 3D printing for faster builds</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Sustainable materials and practices</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">Smart home technology built-in</span>
                </div>
              </div>
            </div>

            {/* Right Image Card */}
            <div className="relative">
              <Card className="overflow-hidden border-2 border-primary/20 shadow-lg hover:shadow-xl transition-shadow">
                <img 
                  src={greenFacade} 
                  alt="Smart Sustainable Wellness Living"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">Smart Sustainable Wellness Living</h3>
                  <p className="text-sm text-white/90">Integrating nature, technology, and thoughtful design</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Revolutionizing Construction */}
      <section ref={section2.ref} className="py-20 bg-muted/30">
        <div className={`container mx-auto px-4 transition-all duration-1000 delay-200 ${section2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-accent/10 rounded-full border border-accent/20 mb-4">
              <span className="text-accent font-semibold text-sm">Our Approach</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Revolutionizing Construction<br />
              <span className="text-primary">Through Innovation</span> & <span className="text-secondary">Purpose</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Zap className="w-8 h-8" />,
                title: "BIM & Digital Tools",
                desc: "Advanced Building Information Modeling (BIM) ensures precision in every phase. From design to delivery, we use digital twins and real-time analytics for seamless project management.",
                color: "from-blue-500 to-blue-600"
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "3-D Smart Analytics",
                desc: "Leverage AI-powered analytics and 3D modeling to predict outcomes, optimize resources, and enhance quality control throughout the construction lifecycle.",
                color: "from-primary to-accent"
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: "E.C.O - Engineers Certify Quality",
                desc: "Every project undergoes rigorous quality checks by certified engineers. Our E.C.O framework ensures compliance with international standards and sustainable practices.",
                color: "from-accent to-secondary"
              },
              {
                icon: <CheckCircle2 className="w-8 h-8" />,
                title: "KM#.ai Schedule Automation",
                desc: "Smart scheduling powered by AI optimizes timelines, reduces delays, and automates milestone tracking to deliver projects faster without compromising quality.",
                color: "from-yellow-500 to-orange-500"
              }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 text-center hover-scale bg-white border-2 border-border/50 shadow-md">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} text-white mb-4`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry-Leading Innovation */}
      <section ref={section3.ref} className="py-20 bg-background">
        <div className={`container mx-auto px-4 transition-all duration-1000 delay-200 ${section3.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="order-2 lg:order-1">
              <Card className="overflow-hidden border-2 border-secondary/20 shadow-lg">
                <img 
                  src={highRise} 
                  alt="Construction Innovation"
                  className="w-full h-[500px] object-cover"
                />
              </Card>
            </div>

            {/* Right Content */}
            <div className="order-1 lg:order-2 space-y-6">
              <div className="inline-block px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20 mb-2">
                <span className="text-secondary font-semibold text-sm">3-D Construction</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Industry-Leading<br />
                <span className="text-primary">Innovation</span> & <span className="text-accent">Expertise</span>
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Smart 3-Custom Designs</h4>
                    <p className="text-sm text-muted-foreground">Tailor-made 3D-printed structures designed to meet your unique vision while optimizing material efficiency and structural integrity.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Modular Test-Smart Systems</h4>
                    <p className="text-sm text-muted-foreground">Pre-tested modular components ensure rapid assembly, reduced waste, and consistent quality across all construction phases.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">AI-Driven Print Technology</h4>
                    <p className="text-sm text-muted-foreground">Cutting-edge AI algorithms optimize printing paths and material usage, reducing construction time by up to 50% compared to traditional methods.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Sustainable Concrete Innovation</h4>
                    <p className="text-sm text-muted-foreground">Eco-friendly concrete mixes with reduced carbon footprint, incorporating recycled materials without compromising strength or durability.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">End-to-End Safety Standards</h4>
                    <p className="text-sm text-muted-foreground">Comprehensive safety protocols certified by international bodies ensure worker safety and structural compliance at every stage.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Post-Delivery Site Training</h4>
                    <p className="text-sm text-muted-foreground">Comprehensive training programs for facility managers and residents on maintenance, smart systems, and sustainable living practices.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Vision to Reality */}
      <section ref={section4.ref} className="py-20 bg-muted/30">
        <div className={`container mx-auto px-4 transition-all duration-1000 delay-200 ${section4.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-4">
              <span className="text-primary font-semibold text-sm">Our Process</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              From Vision to Reality<br />
              <span className="text-secondary">In Five Strategic Phases</span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto space-y-6">
            {[
              {
                num: "01",
                title: "Consultation & Site Analysis",
                desc: "We start by understanding your vision, budget, and timeline. Our team conducts comprehensive site assessments, soil testing, and feasibility studies to ensure optimal project planning.",
                color: "from-blue-500 to-blue-600"
              },
              {
                num: "02",
                title: "3-D-M Visualization",
                desc: "Using advanced 3D modeling and BIM tools, we create detailed digital twins of your project. This allows for virtual walkthroughs, design refinements, and early clash detection before construction begins.",
                color: "from-primary to-accent"
              },
              {
                num: "03",
                title: "Smart & Sustainable Planning",
                desc: "Integration of smart home technology, sustainable materials selection, and energy-efficient systems. We develop eco-conscious strategies that minimize environmental impact while maximizing long-term value.",
                color: "from-accent to-secondary"
              },
              {
                num: "04",
                title: "Precision Printing & Construction",
                desc: "Our automated 3D printing systems and skilled construction teams work in harmony to build your project with unprecedented speed and accuracy. Real-time monitoring ensures quality at every layer.",
                color: "from-yellow-500 to-orange-500"
              },
              {
                num: "05",
                title: "Final Setup & Handover",
                desc: "Comprehensive quality inspections, smart system installations, and detailed documentation. We provide training and ongoing support to ensure you're fully equipped to enjoy your new space.",
                color: "from-purple-500 to-pink-500"
              }
            ].map((phase, idx) => (
              <Card key={idx} className="p-6 hover-scale bg-white border-2 border-border/50 shadow-md">
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${phase.color} flex items-center justify-center text-white font-bold text-xl`}>
                    {phase.num}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2 text-foreground">{phase.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{phase.desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Build Section */}
      <section ref={section5.ref} className="py-20 bg-background">
        <div className={`container mx-auto px-4 transition-all duration-1000 delay-200 ${section5.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Build Your<br />
                <span className="text-primary">Dream Project</span>?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Let's turn your vision into reality. Fill out the form below and our team will get back to you within 24 hours to discuss your project requirements and next steps.
              </p>
            </div>

            <Card className="p-8 shadow-xl border-2 border-primary/20">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Full Name</label>
                    <Input placeholder="John Doe" className="border-2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email</label>
                    <Input type="email" placeholder="john@example.com" className="border-2" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Phone Number</label>
                    <Input placeholder="+1 (555) 000-0000" className="border-2" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Project Type</label>
                    <Select>
                      <SelectTrigger className="border-2">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residential</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="midrise">Mid-Rise</SelectItem>
                        <SelectItem value="highrise">High-Rise</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Budget Range</label>
                  <Select>
                    <SelectTrigger className="border-2">
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="50k-100k">$50k - $100k</SelectItem>
                      <SelectItem value="100k-250k">$100k - $250k</SelectItem>
                      <SelectItem value="250k-500k">$250k - $500k</SelectItem>
                      <SelectItem value="500k+">$500k+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Project Details</label>
                  <Textarea 
                    placeholder="Tell us about your project requirements, timeline, and any specific features you'd like..."
                    rows={5}
                    className="border-2"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90 text-lg font-semibold"
                >
                  Submit Consultation Request
                </Button>
              </form>
            </Card>

            <div className="mt-12 grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">Quick Response</h4>
                <p className="text-sm text-muted-foreground">24-hour response time guaranteed</p>
              </div>
              <div className="p-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">Free Consultation</h4>
                <p className="text-sm text-muted-foreground">No-obligation initial meeting</p>
              </div>
              <div className="p-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-3">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">Custom Solutions</h4>
                <p className="text-sm text-muted-foreground">Tailored to your specific needs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MidRise;
