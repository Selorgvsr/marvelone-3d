import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

// Import images
import projectsHero from "@/assets/projects-hero.jpg";
import cityscapeBlur from "@/assets/cityscape-blur.jpg";

// 3D Printed Projects images
import threeDPrinted1 from "@/assets/3d-printed-1.png";
import threeDPrinted2 from "@/assets/3d-printed-2.png";
import threeDPrinted3 from "@/assets/3d-printed-3.png";

// Commercial Projects images
import commercialBuilding1 from "@/assets/commercial-building-1.jpg";
import commercialBuilding2 from "@/assets/commercial-building-2.png";
import commercialBuilding3 from "@/assets/commercial-building-3.jpg";

// Residential Projects images
import residential1 from "@/assets/residential-1.png";
import residential2 from "@/assets/residential-2.png";
import residential3 from "@/assets/residential-3.png";

// Organic Projects images
import organic1 from "@/assets/organic-1.png";
import organic2 from "@/assets/organic-2.png";
import organic3 from "@/assets/organic-3.jpg";
const Projects = () => {
  const heroSection = useScrollAnimation();
  const printedSection = useScrollAnimation();
  const commercialSection = useScrollAnimation();
  const residentialSection = useScrollAnimation();
  const organicSection = useScrollAnimation();
  const contactSection = useScrollAnimation();
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: ""
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours."
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      message: ""
    });
  };

  // 3D Printed Projects Gallery
  const printedProjects = [{
    image: threeDPrinted1,
    title: "Modern 3D Printed Villa",
    description: "Two-story 3D printed home with curved architectural elements and elegant finishes"
  }, {
    image: threeDPrinted2,
    title: "Organic Sculptural Home",
    description: "Futuristic 3D printed structure with flowing organic towers and warm interior lighting"
  }, {
    image: threeDPrinted3,
    title: "Contemporary Smart Home",
    description: "Modern 3D printed residence with layered facade and integrated smart features"
  }];

  // Commercial Projects Gallery
  const commercialProjects = [{
    image: commercialBuilding1,
    title: "High-Rise Construction",
    description: "Multi-story commercial building with advanced steel framework construction"
  }, {
    image: commercialBuilding2,
    title: "Modern Commercial Complex",
    description: "Contemporary commercial building with premium architectural design"
  }, {
    image: commercialBuilding3,
    title: "Glass Facade Office Building",
    description: "Completed commercial structure with modern glass and steel finishing"
  }];

  // Residential Projects Gallery
  const residentialProjects = [{
    image: residential1,
    title: "Classic Balcony Apartments",
    description: "Elegant multi-story residential with distinctive curved balconies and warm terracotta facade"
  }, {
    image: residential2,
    title: "Modern High-Rise Tower",
    description: "Contemporary twin-tower design with colorful facade and landscaped grounds"
  }, {
    image: residential3,
    title: "Golden Heritage Residence",
    description: "Charming mid-rise building with traditional design elements and warm yellow exterior"
  }];

  // Organic Projects Gallery
  const organicProjects = [{
    image: organic1,
    title: "Modern Forest Retreat",
    description: "Contemporary multi-level residence with glass facades nestled among mature trees"
  }, {
    image: organic2,
    title: "Brick Garden Villa",
    description: "Warm brick architecture with decorative screen and lush garden courtyard"
  }, {
    image: organic3,
    title: "Nature-Integrated Living",
    description: "Warm living space with natural materials, plants, and earthy textures"
  }];
  return <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section ref={heroSection.ref} className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{
        backgroundImage: `url(${projectsHero})`
      }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-background"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 transition-all duration-1000 ${heroSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            Our Projects
          </h1>
          <p className={`text-xl md:text-2xl text-white/90 max-w-3xl mx-auto transition-all duration-1000 delay-200 ${heroSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            Shaping the Future, One Build at a Time
          </p>
        </div>
      </section>

      {/* 3D Printed Projects Section */}
      <section ref={printedSection.ref} className="py-24 relative overflow-hidden">
        {/* Futuristic dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent"></div>
          {/* Subtle grid pattern */}
          <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
        </div>

        <div className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${printedSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Section Header with glowing underline */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">3D Printed Homes</h2>
            <div className="w-32 h-1 mx-auto bg-gradient-to-r from-primary via-accent to-primary rounded-full shadow-[0_0_20px_rgba(var(--primary),0.5)]"></div>
            <p className="text-lg text-white/80 mt-6 max-w-2xl mx-auto">
              Revolutionary construction through advanced 3D printing technology, creating homes with unmatched precision and futuristic design
            </p>
          </div>

          {/* 3-Column Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {printedProjects.map((project, index) => <div key={index} className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-primary/50 transition-all duration-500" style={{
            animationDelay: `${index * 150}ms`
          }}>
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                  {/* Glass morphism overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500"></div>
                </div>
                
                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-white/70 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    {project.description}
                  </p>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none shadow-[inset_0_0_30px_rgba(var(--primary),0.2)]"></div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Commercial Projects Section */}
      <section ref={commercialSection.ref} className="py-24 relative overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800">
        {/* Geometric grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px)
          `,
        backgroundSize: '60px 60px'
      }}></div>

        <div className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${commercialSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Commercial Buildings</h2>
            <div className="w-32 h-1 mx-auto bg-gradient-to-r from-slate-400 via-slate-600 to-slate-400 rounded-full"></div>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Precision-engineered commercial buildings constructed with cutting-edge robotics and advanced automation systems
            </p>
          </div>

          {/* 3-Column Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {commercialProjects.map((project, index) => <Card key={index} className="group overflow-hidden border border-border/50 bg-background/80 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2" style={{
            animationDelay: `${index * 150}ms`
          }}>
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
                </div>
                
                {/* Content */}
                <div className="p-6 border-t border-border/30">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Residential Buildings Section */}
      <section ref={residentialSection.ref} className="py-24 relative overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900">
        {/* Geometric grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px)
          `,
        backgroundSize: '60px 60px'
      }}></div>

        <div className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${residentialSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Residential Buildings</h2>
            <div className="w-32 h-1 mx-auto bg-gradient-to-r from-amber-400 via-orange-500 to-amber-400 rounded-full"></div>
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Thoughtfully designed residential spaces combining modern architecture with comfortable living
            </p>
          </div>

          {/* 3-Column Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {residentialProjects.map((project, index) => <Card key={index} className="group overflow-hidden border border-border/50 bg-background/80 backdrop-blur-sm hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 hover:-translate-y-2" style={{
            animationDelay: `${index * 150}ms`
          }}>
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500"></div>
                </div>
                
                {/* Content */}
                <div className="p-6 border-t border-border/30">
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </Card>)}
          </div>
        </div>
      </section>

      {/* Organic Projects Section */}
      <section ref={organicSection.ref} className="py-24 relative overflow-hidden">
        {/* Earthy gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-amber-900/80 to-stone-900">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-800/30 via-transparent to-transparent"></div>
          {/* Leaf-textured pattern overlay */}
          <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0C30 16.569 16.569 30 0 30c16.569 0 30 13.431 30 30 0-16.569 13.431-30 30-30C43.431 30 30 16.569 30 0z' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px'
        }}></div>
        </div>

        <div className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${organicSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Organic Homes</h2>
            <div className="w-32 h-1 mx-auto bg-gradient-to-r from-emerald-400 via-amber-400 to-emerald-400 rounded-full shadow-[0_0_15px_rgba(52,211,153,0.4)]"></div>
            <p className="text-lg text-white/80 mt-6 max-w-2xl mx-auto">
              Eco-friendly, nature-integrated construction harmonizing sustainable living with innovative design
            </p>
          </div>

          {/* 3-Column Gallery Grid with organic rounded cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {organicProjects.map((project, index) => <div key={index} className="group relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 hover:border-emerald-400/50 transition-all duration-500 hover:shadow-[0_20px_50px_-15px_rgba(52,211,153,0.3)]" style={{
            animationDelay: `${index * 150}ms`
          }}>
                <div className="aspect-[4/3] overflow-hidden rounded-t-3xl">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                  {/* Warm natural gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-emerald-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                </div>
                
                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-white/70 text-sm transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {project.description}
                  </p>
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactSection.ref} className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={cityscapeBlur} alt="Cityscape Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 to-foreground/90" />
        </div>

        <div className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${contactSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              Let's Build Together
            </h2>
            <p className="text-lg text-primary-foreground/90 max-w-3xl mx-auto">
              Join hands with our team to bring your vision to life—whether it's a residential space, 3D-printed home, or sustainable township.
            </p>
          </div>

          <Card className="max-w-3xl mx-auto p-8 bg-background/95 backdrop-blur-sm shadow-glow">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Full Name</label>
                  <Input required value={formData.name} onChange={e => setFormData({
                  ...formData,
                  name: e.target.value
                })} placeholder="Your name" className="border-border bg-background" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input type="email" required value={formData.email} onChange={e => setFormData({
                  ...formData,
                  email: e.target.value
                })} placeholder="your.email@example.com" className="border-border bg-background" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <Input type="tel" required value={formData.phone} onChange={e => setFormData({
                  ...formData,
                  phone: e.target.value
                })} className="border-border bg-background" placeholder="+91 " />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Project Type</label>
                  <Select value={formData.projectType} onValueChange={value => setFormData({
                  ...formData,
                  projectType: value
                })}>
                    <SelectTrigger className="border-border bg-background">
                      <SelectValue placeholder="Select project type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3d-printing">3D Printing Home</SelectItem>
                      <SelectItem value="residential">Residential</SelectItem>
                      <SelectItem value="mid-rise">Mid-Rise</SelectItem>
                      <SelectItem value="high-rise">High-Rise</SelectItem>
                      <SelectItem value="interior">Interior Design</SelectItem>
                      <SelectItem value="organic">Organic Homes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Project Details</label>
                <Textarea required value={formData.message} onChange={e => setFormData({
                ...formData,
                message: e.target.value
              })} placeholder="Tell us about your project requirements..." rows={5} className="border-border bg-background" />
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow">
                Schedule a Consultation
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <Footer />
    </div>;
};
export default Projects;