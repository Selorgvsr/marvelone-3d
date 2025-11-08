import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Calendar } from "lucide-react";
import { useState } from "react";

// Import images
import projectsHero from "@/assets/projects-hero.jpg";
import behindBuild from "@/assets/behind-build.jpg";
import projectSkyward from "@/assets/project-skyward.jpg";
import projectEconest from "@/assets/project-econest.jpg";
import projectPrintsphere from "@/assets/project-printsphere.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import highRise from "@/assets/high-rise.jpg";
import midRise from "@/assets/mid-rise.jpg";
import residentials from "@/assets/residentials.jpg";
import threeDPrintingHomes from "@/assets/3d-printing-homes.jpg";
import organicHomes from "@/assets/organic-homes.jpg";
import cityscapeBlur from "@/assets/cityscape-blur.jpg";

const Projects = () => {
  const heroSection = useScrollAnimation();
  const featuredSection = useScrollAnimation();
  const locationsSection = useScrollAnimation();
  const signatureSection = useScrollAnimation();
  const behindBuildSection = useScrollAnimation();
  const gallerySection = useScrollAnimation();
  const contactSection = useScrollAnimation();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", projectType: "", message: "" });
  };

  const featuredProjects = [
    {
      name: "SkyGrid Towers",
      description: "Next-gen high-rise featuring 3D concrete printing and smart energy systems",
      location: "Chennai",
      status: "Completed",
      image: projectSkyward,
    },
    {
      name: "EcoNest Villas",
      description: "Sustainable organic homes with solar roofing and smart automation",
      location: "Bengaluru",
      status: "Ongoing",
      image: projectEconest,
    },
    {
      name: "PrintSphere Residences",
      description: "AI-printed homes optimized for minimal environmental impact",
      location: "Hyderabad",
      status: "Completed",
      image: projectPrintsphere,
    },
    {
      name: "Azure Heights",
      description: "Modern luxury apartments with contemporary design and smart features",
      location: "Pune",
      status: "Ongoing",
      image: project1,
    },
    {
      name: "Curve Residences",
      description: "3D-printed villas with organic curved architecture",
      location: "Coimbatore",
      status: "Completed",
      image: project2,
    },
    {
      name: "Urban Living Townhouses",
      description: "Smart luxury townhouses with glass facades and modern amenities",
      location: "Chennai",
      status: "Ongoing",
      image: project3,
    },
  ];

  const galleryImages = [
    { image: highRise, title: "High-Rise Excellence", category: "High-Rise" },
    { image: midRise, title: "Mid-Rise Innovation", category: "Mid-Rise" },
    { image: residentials, title: "Residential Comfort", category: "Residential" },
    { image: threeDPrintingHomes, title: "3D Printing Revolution", category: "3D Printing" },
    { image: organicHomes, title: "Organic Living", category: "Organic Homes" },
    { image: projectSkyward, title: "Modern Architecture", category: "High-Rise" },
  ];

  const cities = [
    { name: "Chennai", projects: 8, image: project1 },
    { name: "Bengaluru", projects: 6, image: projectEconest },
    { name: "Hyderabad", projects: 5, image: projectPrintsphere },
    { name: "Coimbatore", projects: 4, image: project2 },
    { name: "Pune", projects: 3, image: project3 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section
        ref={heroSection.ref}
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={projectsHero}
            alt="Projects Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/50 to-background" />
        </div>
        
        <div
          className={`container mx-auto px-4 relative z-10 text-center transition-all duration-1000 ${
            heroSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            Our Landmark Projects
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Shaping the Future, One Build at a Time
          </p>
          <p className="text-lg text-primary-foreground/80 mb-12 max-w-4xl mx-auto">
            Explore our latest 3D-printed homes, residential towers, and organic living spaces built with precision, technology, and sustainability.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow">
              View Gallery
            </Button>
            <Button size="lg" variant="outline" className="bg-background/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-background/20">
              Enquire About a Project
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section
        ref={featuredSection.ref}
        className="py-20 bg-gradient-light"
      >
        <div
          className={`container mx-auto px-4 transition-all duration-1000 ${
            featuredSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Where Innovation Meets Architecture
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Each of our projects is a benchmark in construction excellence—combining smart design, advanced materials, and eco-conscious solutions. 
              Explore our latest creations that redefine the way communities live, grow, and connect. From 3D-printed homes that minimize environmental 
              impact to smart residential towers that adapt to modern lifestyles, we're building the future today. Our commitment to innovation ensures 
              every structure we create not only meets but exceeds industry standards in sustainability, efficiency, and design aesthetics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-border/50 hover:shadow-glow transition-all duration-500 hover:scale-[1.02]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <Badge
                    className={`absolute top-4 right-4 ${
                      project.status === "Completed"
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground"
                    }`}
                  >
                    {project.status}
                  </Badge>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-3">{project.name}</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{project.location}</span>
                  </div>
                  
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    View Details
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Locations Map Section */}
      <section
        ref={locationsSection.ref}
        className="py-20 bg-background"
      >
        <div
          className={`container mx-auto px-4 transition-all duration-1000 ${
            locationsSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Expanding Our Footprint
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Discover where technology meets lifestyle—across cities and regions where our innovation comes to life.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {cities.map((city, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-border/50 hover:shadow-glow transition-all duration-500 hover:scale-[1.05] cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-primary-foreground">
                    <h3 className="text-2xl font-bold mb-2">{city.name}</h3>
                    <p className="text-sm opacity-90">{city.projects} Projects</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Signature Projects Section */}
      <section
        ref={signatureSection.ref}
        className="py-20 bg-gradient-light"
      >
        <div
          className={`container mx-auto px-4 transition-all duration-1000 ${
            signatureSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Building Icons of Tomorrow
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our signature developments embody the fusion of technology and creativity—from eco-friendly homes to luxury towers designed for tomorrow's lifestyle.
            </p>
          </div>

          <div className="space-y-20">
            {/* Project 1 - SkyGrid Towers */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-3xl font-bold text-foreground mb-4">SkyGrid Towers</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Next-gen high-rise project featuring 3D concrete printing and smart energy systems. SkyGrid Towers represents the pinnacle 
                  of vertical living, incorporating cutting-edge construction technology with intelligent building management systems. Each floor 
                  is designed with energy efficiency in mind, featuring solar panels, rainwater harvesting systems, and smart climate control. 
                  The automated construction process reduces build time by 40% while ensuring superior structural integrity and design precision. 
                  Residents enjoy premium amenities including smart home automation, high-speed connectivity, and breathtaking panoramic views.
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow">
                  Explore This Project
                </Button>
              </div>
              <div className="order-1 md:order-2 relative aspect-video overflow-hidden rounded-lg shadow-lg">
                <img
                  src={projectSkyward}
                  alt="SkyGrid Towers"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Project 2 - EcoNest Villas */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="relative aspect-video overflow-hidden rounded-lg shadow-lg">
                <img
                  src={projectEconest}
                  alt="EcoNest Villas"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-4">EcoNest Villas</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Sustainable organic homes designed with solar roofing and smart automation. EcoNest Villas seamlessly blend modern luxury 
                  with environmental consciousness, creating a harmonious living experience. Each villa features green roofs, natural ventilation 
                  systems, and locally sourced sustainable materials that reduce carbon footprint by 60%. The integration of smart home technology 
                  allows residents to monitor and optimize energy consumption in real-time. Surrounded by lush gardens and outdoor living spaces, 
                  these villas offer a serene escape while maintaining connectivity to urban conveniences.
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow">
                  Explore This Project
                </Button>
              </div>
            </div>

            {/* Project 3 - PrintSphere Residences */}
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h3 className="text-3xl font-bold text-foreground mb-4">PrintSphere Residences</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  A community of AI-printed homes optimized for minimal environmental impact. PrintSphere Residences showcases the future 
                  of sustainable housing with its revolutionary 3D printing construction method. Each home is crafted using recycled materials 
                  and eco-friendly concrete mixtures, reducing construction waste by 75%. The organic curved designs not only create visually 
                  stunning aesthetics but also improve structural efficiency and thermal performance. This innovative community features shared 
                  green spaces, community gardens, and smart infrastructure that promotes sustainable living while fostering social connections 
                  among residents.
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow">
                  Explore This Project
                </Button>
              </div>
              <div className="order-1 md:order-2 relative aspect-video overflow-hidden rounded-lg shadow-lg">
                <img
                  src={projectPrintsphere}
                  alt="PrintSphere Residences"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Behind the Build Section */}
      <section
        ref={behindBuildSection.ref}
        className="py-20 bg-background"
      >
        <div
          className={`container mx-auto px-4 transition-all duration-1000 ${
            behindBuildSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Technology That Transforms Spaces
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Behind every project lies a foundation of AI, robotics, and sustainable engineering. We use advanced 3D modeling, 
                automated printing, and smart infrastructure systems to deliver homes faster, safer, and greener. Our cutting-edge 
                robotic construction systems work with precision accuracy, eliminating human error and ensuring consistent quality 
                across every build.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our proprietary AI algorithms optimize material usage, reduce construction time by up to 50%, and minimize waste 
                to near-zero levels. By integrating IoT sensors and real-time monitoring systems throughout the construction process, 
                we maintain complete transparency and quality control. This technological approach not only accelerates project delivery 
                but also significantly reduces costs while enhancing structural integrity and sustainability.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow">
                Learn About Our Technology
              </Button>
            </div>
            
            <div className="relative aspect-video overflow-hidden rounded-lg shadow-glow">
              <img
                src={behindBuild}
                alt="Construction Technology"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery Section */}
      <section
        ref={gallerySection.ref}
        className="py-20 bg-gradient-light"
      >
        <div
          className={`container mx-auto px-4 transition-all duration-1000 ${
            gallerySection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Experience Our Work Up Close
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Browse through the gallery of our completed and ongoing works—each telling a story of design, innovation, and craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((item, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-border/50 hover:shadow-glow transition-all duration-500 hover:scale-[1.02] cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-primary-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <Badge className="bg-primary text-primary-foreground mb-2">{item.category}</Badge>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Bar */}
      <section className="py-16 bg-gradient-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-5xl font-bold text-primary-foreground mb-2">30+</h3>
              <p className="text-primary-foreground/80">Projects Completed</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-primary-foreground mb-2">10+</h3>
              <p className="text-primary-foreground/80">Cities</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-primary-foreground mb-2">500+</h3>
              <p className="text-primary-foreground/80">Happy Families</p>
            </div>
            <div>
              <h3 className="text-5xl font-bold text-primary-foreground mb-2">75%</h3>
              <p className="text-primary-foreground/80">Waste Reduction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        ref={contactSection.ref}
        className="py-20 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src={cityscapeBlur}
            alt="Cityscape Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 to-foreground/90" />
        </div>

        <div
          className={`container mx-auto px-4 relative z-10 transition-all duration-1000 ${
            contactSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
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
                  <Input
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="border-border bg-background"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Email</label>
                  <Input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="border-border bg-background"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Phone Number</label>
                  <Input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="border-border bg-background"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Project Type</label>
                  <Select
                    value={formData.projectType}
                    onValueChange={(value) => setFormData({ ...formData, projectType: value })}
                  >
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
                <Textarea
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your project requirements..."
                  rows={5}
                  className="border-border bg-background"
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
              >
                Schedule a Consultation
              </Button>
            </form>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
