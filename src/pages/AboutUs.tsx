import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Phone, Mail } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import aboutHero from "@/assets/about-hero.jpg";
import futureLiving from "@/assets/future-living.jpg";
import innovationExpertise from "@/assets/innovation-expertise.jpg";

const AboutUs = () => {
  const heroAnimation = useScrollAnimation();
  const buildingAnimation = useScrollAnimation();
  const revolutionAnimation = useScrollAnimation();
  const industryAnimation = useScrollAnimation();
  const visionAnimation = useScrollAnimation();
  const contactAnimation = useScrollAnimation();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    city: "",
    projectType: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section 
        ref={heroAnimation.ref}
        className={`relative h-[500px] flex items-center justify-center overflow-hidden transition-all duration-1000 ${
          heroAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${aboutHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a1f2e]/95 to-[#1a1f2e]/80"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Crafting Tomorrow's Spaces
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-2">
            <span className="text-[#10b981]">Smart</span>
            <span className="text-white">, </span>
            <span className="text-[#3b82f6]">Sustainable</span>
            <span className="text-white">,</span>
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-4">
            <span className="text-white">and </span>
            <span className="text-[#10b981]">Wellness-Driven</span>
          </p>
          <p className="text-sm md:text-base text-white/80 max-w-2xl mx-auto mb-8">
            We're at the forefront of transforming living spaces into smart, sustainable environments that enrich lives.<br />
            Our innovative approaches merge technology with eco-conscious designs for better communities.
          </p>
          <Button className="bg-[#10b981] hover:bg-[#059669] text-white px-8 py-6 text-lg rounded-lg">
            Learn More →
          </Button>
        </div>
      </section>

      {/* Building the Future of Living */}
      <section 
        ref={buildingAnimation.ref}
        className={`py-20 transition-all duration-1000 ${
          buildingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <div className="inline-block bg-[#10b981]/10 text-[#10b981] px-4 py-2 rounded-full text-sm font-medium mb-4">
                Our Vision
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Building the <span className="text-[#10b981]">Future of Living</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                At the intersection of architecture and innovation, we specialize in creating smart, sustainable structures using cutting-edge 3D printing technology. Our mission is to revolutionize the construction industry by delivering eco-friendly, cost-effective, and aesthetically stunning homes and buildings. We believe that modern living spaces should not only meet today's demands but also anticipate tomorrow's challenges, integrating wellness-driven designs that enhance quality of life while minimizing environmental impact.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    We focus on eco-friendly 3D printed structures
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    Designed with integrated smart home functionality
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <p className="text-muted-foreground">
                    Champion of affordable and sustainable living
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <Card className="overflow-hidden shadow-xl">
                <img 
                  src={futureLiving} 
                  alt="Smart sustainable home with wellness design" 
                  className="w-full h-[400px] object-cover"
                />
                <div className="p-6 bg-white">
                  <h3 className="font-semibold text-lg mb-2">
                    Smart, Sustainable, Wellness-Driven
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Our 3D-printed homes combine innovative technology with environmental consciousness to create living spaces that promote health, efficiency, and sustainability.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Revolutionizing Construction */}
      <section 
        ref={revolutionAnimation.ref}
        className={`py-20 bg-muted/30 transition-all duration-1000 ${
          revolutionAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block bg-[#f59e0b]/10 text-[#f59e0b] px-4 py-2 rounded-full text-sm font-medium mb-4">
              Our Values
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Revolutionizing Construction
            </h2>
            <p className="text-xl">
              Through <span className="text-[#10b981]">Innovation</span> & <span className="text-[#3b82f6]">Purpose</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="group relative p-8 text-center bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border/50 hover:border-primary/30 hover:shadow-glow hover:scale-[1.02] transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-[#3b82f6] to-[#2563eb] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors duration-300">BIM-Ready Technology</h3>
                <p className="text-sm leading-relaxed text-foreground/80">
                  Advanced Building Information Modeling integration ensures flawless precision, real-time collaboration, and seamless execution across all construction phases—from concept to completion.
                </p>
              </div>
            </Card>

            <Card className="group relative p-8 text-center bg-gradient-to-br from-card via-card to-accent/5 border-2 border-border/50 hover:border-accent/30 hover:shadow-glow hover:scale-[1.02] transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-[#10b981] to-[#059669] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors duration-300">AI-Powered Smart Design</h3>
                <p className="text-sm leading-relaxed text-foreground/80">
                  Cutting-edge artificial intelligence and predictive analytics optimize every design decision, creating intelligent, sustainable living spaces tailored to modern lifestyle needs.
                </p>
              </div>
            </Card>

            <Card className="group relative p-8 text-center bg-gradient-to-br from-card via-card to-primary/5 border-2 border-border/50 hover:border-primary/30 hover:shadow-glow hover:scale-[1.02] transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-[#10b981] to-[#059669] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors duration-300">ROI Multiplier</h3>
                <p className="text-sm leading-relaxed text-foreground/80">
                  Engineered for maximum profitability—our streamlined construction methodology delivers 40% faster completion times and 30% cost reduction, ensuring exceptional return on investment.
                </p>
              </div>
            </Card>

            <Card className="group relative p-8 text-center bg-gradient-to-br from-card via-card to-accent/5 border-2 border-border/50 hover:border-accent/30 hover:shadow-glow hover:scale-[1.02] transition-all duration-500 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-[#f59e0b] to-[#d97706] rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-500">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground group-hover:text-primary transition-colors duration-300">Cloud-Based Structure</h3>
                <p className="text-sm leading-relaxed text-foreground/80">
                  Enterprise-grade cloud infrastructure enables real-time collaboration, instant updates, and complete project transparency—accessible anywhere, anytime for maximum efficiency.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Industry-Leading Innovation */}
      <section 
        ref={industryAnimation.ref}
        className={`py-20 transition-all duration-1000 ${
          industryAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img 
                src={innovationExpertise} 
                alt="3D printing construction technology" 
                className="w-full h-[500px] object-cover rounded-lg shadow-xl"
              />
            </div>

            <div className="lg:w-1/2">
              <div className="inline-block bg-[#10b981]/10 text-[#10b981] px-4 py-2 rounded-full text-sm font-medium mb-4">
                Our Commitment
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Industry-Leading<br />
                <span className="text-[#10b981]">Innovation</span> & <span className="text-[#3b82f6]">Expertise</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Award-Winning Designs</h4>
                    <p className="text-sm text-muted-foreground">
                      Recognized globally for innovative and sustainable architectural excellence in 3D-printed construction.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Modular 3D-Printed Designs</h4>
                    <p className="text-sm text-muted-foreground">
                      Flexible, customizable structures that adapt to diverse needs while maintaining structural integrity and aesthetic appeal.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">End-to-End Project Support</h4>
                    <p className="text-sm text-muted-foreground">
                      From initial concept to final delivery, we provide comprehensive support ensuring seamless project execution and client satisfaction.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Multi-Scale Capabilities</h4>
                    <p className="text-sm text-muted-foreground">
                      Expertise spanning residential homes, mid-rise apartments, to high-rise commercial buildings with cutting-edge technology.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Accelerated Construction</h4>
                    <p className="text-sm text-muted-foreground">
                      3D printing technology reduces construction time by up to 70% compared to traditional methods without compromising quality.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#10b981] flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold mb-1">Eco-Centric & ROI-Driven</h4>
                    <p className="text-sm text-muted-foreground">
                      Sustainable building practices that minimize waste and energy consumption while maximizing long-term investment returns.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Vision to Reality */}
      <section 
        ref={visionAnimation.ref}
        className={`py-20 bg-muted/30 transition-all duration-1000 ${
          visionAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-block bg-[#3b82f6]/10 text-[#3b82f6] px-4 py-2 rounded-full text-sm font-medium mb-4">
              Our Process
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              From Vision to Reality
            </h2>
            <p className="text-xl">
              In <span className="text-[#3b82f6]">Five Strategic Phases</span>
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {/* Phase 1 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#3b82f6] text-white rounded-lg flex items-center justify-center flex-shrink-0 font-bold">
                  01
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Consultation & Requirement Mapping</h3>
                  <p className="text-muted-foreground">
                    We begin by understanding your vision, budget, and site specifications. Our team conducts comprehensive consultations to map out every detail and requirement, ensuring alignment with your goals and expectations from day one.
                  </p>
                </div>
              </div>
            </Card>

            {/* Phase 2 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#10b981] text-white rounded-lg flex items-center justify-center flex-shrink-0 font-bold">
                  02
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Design Visualization</h3>
                  <p className="text-muted-foreground">
                    Leveraging BIM and AI-powered design tools, we create detailed 3D models and immersive visualizations. You'll see exactly how your project will look and function before construction even begins, allowing for informed decisions and adjustments.
                  </p>
                </div>
              </div>
            </Card>

            {/* Phase 3 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#10b981] text-white rounded-lg flex items-center justify-center flex-shrink-0 font-bold">
                  03
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Smart & Sustainable Planning</h3>
                  <p className="text-muted-foreground">
                    Our team integrates sustainable materials, energy-efficient systems, and smart home technologies into the blueprint. Every element is optimized for environmental impact, cost efficiency, and long-term durability.
                  </p>
                </div>
              </div>
            </Card>

            {/* Phase 4 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#f59e0b] text-white rounded-lg flex items-center justify-center flex-shrink-0 font-bold">
                  04
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Modular Fabrication</h3>
                  <p className="text-muted-foreground">
                    Using state-of-the-art 3D printing and prefabrication techniques, we construct modular components with precision and speed. This approach reduces on-site construction time dramatically while ensuring consistent quality and minimal waste.
                  </p>
                </div>
              </div>
            </Card>

            {/* Phase 5 */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#8b5cf6] text-white rounded-lg flex items-center justify-center flex-shrink-0 font-bold">
                  05
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Final Setup & Handover</h3>
                  <p className="text-muted-foreground">
                    After installation and quality checks, we conduct final walkthroughs, provide comprehensive documentation, and ensure all systems are operational. We remain available for ongoing support to guarantee your complete satisfaction.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        ref={contactAnimation.ref}
        className={`py-20 transition-all duration-1000 ${
          contactAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-block bg-[#10b981]/10 text-[#10b981] px-4 py-2 rounded-full text-sm font-medium mb-4">
                Get In Touch
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Build Your Dream Project?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Whether you're envisioning a modern residential home, a commercial complex, or an entire eco-community, we're here to bring your vision to life with cutting-edge 3D printing technology and sustainable design principles.
              </p>
            </div>

            <Card className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name</label>
                    <Input 
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <Input 
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">City</label>
                    <Input 
                      placeholder="Your city"
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Type</label>
                    <Select 
                      value={formData.projectType}
                      onValueChange={(value) => setFormData({...formData, projectType: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select project type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="residential">Residential</SelectItem>
                        <SelectItem value="commercial">Commercial</SelectItem>
                        <SelectItem value="mid-rise">Mid-Rise</SelectItem>
                        <SelectItem value="high-rise">High-Rise</SelectItem>
                        <SelectItem value="organic">Organic Homes</SelectItem>
                        <SelectItem value="interior">Interior Design</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Project Details</label>
                  <Textarea 
                    placeholder="Tell us about your project vision, requirements, and timeline..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                  />
                </div>

                <Button 
                  type="submit"
                  className="w-full bg-[#10b981] hover:bg-[#059669] text-white py-6 text-lg"
                >
                  Submit Your Inquiry →
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#10b981]/10 rounded-lg flex items-center justify-center">
                    <Phone className="w-5 h-5 text-[#10b981]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Call Us</p>
                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#3b82f6]/10 rounded-lg flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#3b82f6]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Email Us</p>
                    <p className="text-sm text-muted-foreground">hello@marvelone3d.com</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
