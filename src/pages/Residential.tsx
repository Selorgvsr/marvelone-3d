import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import residentialHero from "@/assets/residential-hero.jpg";
import ecoHome from "@/assets/eco-home.jpg";
import smartInterior from "@/assets/smart-interior.jpg";
import apartmentExterior from "@/assets/apartment-exterior.jpg";
import familyHome from "@/assets/family-home.jpg";
import smartAutomation from "@/assets/smart-automation.jpg";
import { Home, Leaf, Building2, Lightbulb, Heart, Shield } from "lucide-react";

const Residential = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={residentialHero} 
            alt="Luxury Modern Villa" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/90" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            <span className="block text-foreground">Engineering Dream Homes</span>
            <span className="block bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mt-2">
              For Modern Living
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Build your dream with innovative design, sustainable materials, and smart technology that adapts to your lifestyle
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-full shadow-glow">
            Get Started Today
          </Button>
        </div>
      </section>

      {/* Elegant Residential Living Spaces */}
      <section className="py-24 bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-primary to-primary rounded-full" />
              <Home className="w-6 h-6 text-primary" />
              <div className="h-[2px] w-12 bg-gradient-to-l from-transparent via-primary to-primary rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Elegant Residential Living Spaces
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Experience luxurious living with our premium villas and apartments designed for comfort, style, and sophistication
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-3xl font-bold text-foreground">Premium Villas & Apartments</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our residential properties redefine luxury living with meticulously crafted spaces that blend contemporary architecture with timeless elegance. Each home features spacious layouts, premium finishes, and thoughtful design elements that create an atmosphere of refined comfort.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From exclusive villas with private gardens to sophisticated apartments with panoramic views, we deliver residential excellence that exceeds expectations. Every detail is carefully considered to enhance your lifestyle and provide lasting value.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <div className="flex items-center gap-2 text-primary">
                  <Shield className="w-5 h-5" />
                  <span className="font-semibold">Premium Quality</span>
                </div>
                <div className="flex items-center gap-2 text-primary">
                  <Heart className="w-5 h-5" />
                  <span className="font-semibold">Lifestyle Focus</span>
                </div>
              </div>
            </div>
            <div className="relative group animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <img 
                src={apartmentExterior} 
                alt="Modern Apartment Building" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable & Eco-Friendly Homes */}
      <section className="py-24 bg-gradient-to-br from-accent/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-accent to-accent rounded-full" />
              <Leaf className="w-6 h-6 text-accent" />
              <div className="h-[2px] w-12 bg-gradient-to-l from-transparent via-accent to-accent rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
                Sustainable & Eco-Friendly Homes
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Building a greener future with solar energy, natural materials, and innovative green architecture
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative group animate-fade-in order-2 md:order-1">
              <img 
                src={ecoHome} 
                alt="Eco-Friendly Home" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="space-y-6 animate-fade-in order-1 md:order-2" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-3xl font-bold text-foreground">Green Living for a Better Tomorrow</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our eco-friendly homes are designed to harmonize with nature while reducing environmental impact. Each property incorporates solar panels for renewable energy, rainwater harvesting systems, and energy-efficient insulation that significantly lowers carbon footprint.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We use sustainable, locally-sourced materials and integrate green walls, natural ventilation, and passive cooling techniques. These homes not only benefit the environment but also create healthier living spaces that promote wellness and reduce utility costs.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <Card className="bg-card/60 border-accent/30">
                  <CardContent className="p-4 text-center">
                    <p className="text-3xl font-bold text-accent mb-1">40%</p>
                    <p className="text-sm text-muted-foreground">Energy Savings</p>
                  </CardContent>
                </Card>
                <Card className="bg-card/60 border-accent/30">
                  <CardContent className="p-4 text-center">
                    <p className="text-3xl font-bold text-accent mb-1">100%</p>
                    <p className="text-sm text-muted-foreground">Eco Materials</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern Architecture & Interior Design */}
      <section className="py-24 bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-primary to-primary rounded-full" />
              <Building2 className="w-6 h-6 text-primary" />
              <div className="h-[2px] w-12 bg-gradient-to-l from-transparent via-primary to-primary rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Modern Architecture & Interior Design
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Stunning interiors and exteriors that blend aesthetics with functionality and innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 animate-fade-in">
              <h3 className="text-3xl font-bold text-foreground">Timeless Design Meets Innovation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our architectural philosophy combines contemporary aesthetics with functional excellence. Every space is designed to maximize natural light, optimize flow, and create an inviting atmosphere that feels both modern and timeless.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From minimalist interiors with clean lines to bold architectural statements, we craft spaces that reflect your personality and lifestyle. Premium materials, sophisticated color palettes, and custom finishes ensure your home is truly one-of-a-kind.
              </p>
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground">Open-concept layouts for seamless living</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground">Floor-to-ceiling windows for natural light</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground">Custom finishes and premium materials</p>
                </div>
              </div>
            </div>
            <div className="relative group animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <img 
                src={smartInterior} 
                alt="Modern Interior Design" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Smart Living Solutions */}
      <section className="py-24 bg-gradient-to-br from-accent/5 via-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-primary to-primary rounded-full" />
              <Lightbulb className="w-6 h-6 text-primary" />
              <div className="h-[2px] w-12 bg-gradient-to-l from-transparent via-primary to-primary rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                Smart Living Solutions
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Experience homes that adapt to your lifestyle with intelligent automation and cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative group animate-fade-in order-2 md:order-1">
              <img 
                src={smartAutomation} 
                alt="Smart Home Automation" 
                className="w-full h-[500px] object-cover rounded-2xl shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="space-y-6 animate-fade-in order-1 md:order-2" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-3xl font-bold text-foreground">Technology That Thinks For You</h3>
              <p className="text-muted-foreground leading-relaxed">
                Transform your living experience with intelligent home automation systems that provide seamless control over lighting, climate, security, and entertainment. Voice-activated controls and smartphone integration make managing your home effortless.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our smart homes learn your preferences and adapt automatically, creating the perfect ambiance for every moment. Advanced security systems, energy monitoring, and automated schedules ensure peace of mind while optimizing efficiency.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <Card className="bg-card/60 border-primary/30 hover:shadow-glow transition-shadow duration-300">
                  <CardContent className="p-4">
                    <Lightbulb className="w-8 h-8 text-primary mb-2" />
                    <p className="font-semibold text-foreground">Smart Lighting</p>
                    <p className="text-sm text-muted-foreground">Automated ambiance</p>
                  </CardContent>
                </Card>
                <Card className="bg-card/60 border-primary/30 hover:shadow-glow transition-shadow duration-300">
                  <CardContent className="p-4">
                    <Shield className="w-8 h-8 text-primary mb-2" />
                    <p className="font-semibold text-foreground">Security</p>
                    <p className="text-sm text-muted-foreground">24/7 protection</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Stories & Lifestyle Gallery */}
      <section className="py-24 bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-gradient-to-r from-transparent via-accent to-accent rounded-full" />
              <Heart className="w-6 h-6 text-accent" />
              <div className="h-[2px] w-12 bg-gradient-to-l from-transparent via-accent to-accent rounded-full" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent">
                Happy Families, Beautiful Homes
              </span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Real stories from families who found their dream homes with us
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="group overflow-hidden border-border/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fade-in">
              <div className="aspect-square overflow-hidden">
                <img 
                  src={familyHome} 
                  alt="Happy Family" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-2 text-foreground">The Johnson Family</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  "Our dream home became reality. The attention to detail and quality exceeded all expectations. We're finally living the lifestyle we always wanted."
                </p>
                <div className="mt-4 flex items-center gap-1 text-primary">
                  <span className="text-xl">★★★★★</span>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-border/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="aspect-square overflow-hidden">
                <img 
                  src={residentialHero} 
                  alt="Luxury Villa" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-2 text-foreground">Modern Living at Its Best</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  "The smart home features and sustainable design make every day feel special. It's not just a house, it's a lifestyle upgrade."
                </p>
                <div className="mt-4 flex items-center gap-1 text-primary">
                  <span className="text-xl">★★★★★</span>
                </div>
              </CardContent>
            </Card>

            <Card className="group overflow-hidden border-border/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="aspect-square overflow-hidden">
                <img 
                  src={ecoHome} 
                  alt="Eco-Friendly Home" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <h4 className="font-bold text-lg mb-2 text-foreground">Sustainable Excellence</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  "Living in an eco-friendly home that's beautiful and efficient is amazing. Our energy bills are down 40% and we love the natural materials."
                </p>
                <div className="mt-4 flex items-center gap-1 text-primary">
                  <span className="text-xl">★★★★★</span>
                </div>
              </CardContent>
            </Card>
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

export default Residential;
