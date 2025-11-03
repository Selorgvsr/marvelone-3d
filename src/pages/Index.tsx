import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import ProcessTimeline from "@/components/ProcessTimeline";
import WhyChooseUs from "@/components/WhyChooseUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import printing3d from "@/assets/3d-printing-homes.jpg";
import residentials from "@/assets/residentials.jpg";
import midRise from "@/assets/mid-rise.jpg";
import highRise from "@/assets/high-rise.jpg";
import smartInteriors from "@/assets/smart-interiors.jpg";
import organicHomes from "@/assets/organic-homes.jpg";

const Index = () => {
  const services = [
    {
      title: "3D Printing Homes 🏠",
      description: "Step into the future of housing with 3D-printed homes that combine speed, sustainability, and design freedom. Our robotic systems print durable structures in record time, using eco-friendly materials with minimal waste. From concept to creation, we deliver cost-effective, high-precision homes that redefine modern architecture. Future-ready living begins here.",
      image: printing3d
    },
    {
      title: "Residentials 🏡",
      description: "Our residential spaces are designed to offer ultimate comfort, elegance, and long-term value. From modern villas to serene apartments, we balance aesthetic beauty with structural integrity. Each project is built using sustainable materials and natural lighting concepts, creating homes that truly feel alive and welcoming.",
      image: residentials
    },
    {
      title: "Mid-Rise Buildings 🏢",
      description: "We create mid-rise structures that merge contemporary design with functional urban living. Our approach emphasizes space optimization, natural ventilation, and sustainability. Each project reflects innovation in structure and design — delivering modern homes that connect communities with style and comfort.",
      image: midRise
    },
    {
      title: "High-Rise Buildings 🌆",
      description: "Our high-rise buildings define skylines and elevate lifestyles. Designed for resilience and luxury, they integrate advanced engineering, smart systems, and world-class aesthetics. From energy-efficient designs to panoramic city views, our high-rise projects symbolize excellence, innovation, and timeless beauty.",
      image: highRise
    },
    {
      title: "Smart Interiors 🛋️",
      description: "Experience living spaces that think for you. Our smart interiors integrate automation, lighting control, and ergonomic design to enhance your comfort. We combine artistic design with technology to create interiors that adapt to your mood and routine — stylish, sustainable, and supremely functional.",
      image: smartInteriors
    },
    {
      title: "Organic Homes 🌿",
      description: "Discover homes that breathe with nature. Built using natural materials, green walls, and energy-efficient systems, our organic homes blend architecture with ecology. They promote wellness, reduce carbon footprint, and create a peaceful, natural living experience. Sustainability meets elegance in every design.",
      image: organicHomes
    }
  ];

  const featuredProjects = [
    {
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      title: "Skyline Residences",
      location: "Downtown Metro"
    },
    {
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
      title: "Heritage Plaza",
      location: "Historic District"
    },
    {
      image: "https://images.unsplash.com/photo-1600607686501-9b50f3e5d5e6?w=800&q=80",
      title: "Green Valley Complex",
      location: "Suburban Heights"
    },
    {
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      title: "Modern Towers",
      location: "Business District"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
      title: "Coastal Villas",
      location: "Seaside"
    }
  ];

  const projectGallery = [
    "https://images.unsplash.com/photo-1600607687644-aac4c119fe4b?w=600&q=80",
    "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=600&q=80",
    "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=600&q=80",
    "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=600&q=80",
    "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=600&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600&q=80",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80"
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      
      {/* Our Core Services */}
      <section id="services" className="relative py-24 bg-gradient-to-br from-background via-accent/5 to-background overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02]" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20 animate-fade-in">
            {/* Top Decorative Line */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-primary to-primary rounded-full" />
              <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <div className="h-[2px] w-12 bg-gradient-to-l from-transparent via-primary to-primary rounded-full" />
            </div>
            
            {/* Main Heading with Gradient */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Our Core Services
              </span>
            </h2>
            
            {/* Subtitle with Enhanced Styling */}
            <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Comprehensive solutions for all your architectural and construction needs, 
              <span className="text-primary font-semibold"> crafted with precision and innovation</span>
            </p>
            
            {/* Bottom Accent */}
            <div className="mt-8 flex justify-center">
              <div className="h-1 w-24 bg-gradient-primary rounded-full shadow-glow" />
            </div>
          </div>
          
          {/* Services Grid with Stagger Animation */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {services.map((service, index) => (
              <div 
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  image={service.image}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-6 rounded-full" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Showcasing our excellence in delivering transformative spaces
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={index}
                image={project.image}
                title={project.title}
                location={project.location}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Our Projects Gallery */}
      <section id="projects" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A portfolio of exceptional developments that define excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectGallery.map((image, index) => (
              <ProjectCard
                key={index}
                image={image}
                title={`Project ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactForm />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
