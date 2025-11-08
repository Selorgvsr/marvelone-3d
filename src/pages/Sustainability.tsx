import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import heroImage from "@/assets/sustainability-hero.jpg";
import rooftopSolar from "@/assets/rooftop-solar.jpg";
import energyEfficiency from "@/assets/energy-efficiency.jpg";
import waterConservation from "@/assets/water-conservation.jpg";
import sustainableMaterials from "@/assets/sustainable-materials.jpg";
import greenCertification from "@/assets/green-certification.jpg";
import healthImpact from "@/assets/health-impact.jpg";

const Sustainability = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const section1 = useScrollAnimation();
  const section2 = useScrollAnimation();
  const section3 = useScrollAnimation();
  const section4 = useScrollAnimation();
  const section5 = useScrollAnimation();
  const section6 = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="inline-block bg-primary/20 backdrop-blur-sm border border-primary/30 px-4 py-2 rounded-full mb-6">
            <span className="text-primary font-semibold text-sm tracking-wide">OUR COMMITMENT</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Powering <span className="text-primary">Tomorrow's</span>
            <br />
            Sustainable Future
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Leading the transition to green real estate, we integrate next-generation renewable 
            technologies to minimize carbon impact and energy consumption.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold">
            LEARN MORE
          </Button>
        </div>
      </section>

      {/* Rooftop Solar Integration */}
      <section ref={section1.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            section1.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div>
              <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="text-primary font-semibold text-sm">SOLAR TECHNOLOGY</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Rooftop Solar Integration
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our rooftop solar integration systems deliver clean energy solutions tailored for residential 
                and commercial buildings. With over 25 years of expertise, we ensure reliable power generation 
                and cost savings through advanced solar panel technology. Each system is designed for optimal 
                efficiency and grid synchronization, empowering property owners to achieve long-term energy 
                independence. We handle everything from design and installation to maintenance, ensuring 
                seamless integration with your existing infrastructure. By harnessing the sun's renewable 
                energy, we help you reduce dependency on traditional power sources while contributing to a 
                cleaner, more sustainable future.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">25+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">$75,000</div>
                  <div className="text-sm text-muted-foreground">Avg. Savings</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Clean Energy</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={rooftopSolar} 
                alt="Rooftop Solar Integration" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Energy Efficiency */}
      <section ref={section2.ref} className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            section2.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="order-2 md:order-1 relative">
              <img 
                src={energyEfficiency} 
                alt="Energy Efficiency" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="text-primary font-semibold text-sm">SMART SYSTEMS</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Energy Efficiency
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Energy-efficient smart systems ensure minimal power usage and reduced carbon emissions across 
                all our developments. With AI-driven monitoring and IoT automation, our buildings adapt to 
                occupancy, lighting, and weather conditions in real time. These intelligent technologies 
                significantly reduce energy costs while promoting a sustainable and comfortable lifestyle. 
                Our comprehensive approach includes advanced HVAC systems, LED lighting with motion sensors, 
                and automated climate control that learns from user behavior. Through continuous monitoring 
                and optimization, we achieve energy savings of up to 60% compared to traditional buildings.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">60%</div>
                  <div className="text-sm text-muted-foreground">Energy Saved</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">AI Monitoring</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Automated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Water Conservation */}
      <section ref={section3.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            section3.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div>
              <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="text-primary font-semibold text-sm">WATER MANAGEMENT</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Water Conservation
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our integrated water conservation solutions include rainwater harvesting, greywater recycling, 
                and advanced low-flow fixtures. Every building is engineered to reduce water waste while 
                ensuring a consistent supply for daily use. Through automated monitoring, we maintain optimal 
                efficiency and encourage responsible resource consumption for long-term sustainability. Our 
                systems collect and filter rainwater for landscape irrigation and non-potable uses, while 
                greywater recycling systems treat water from showers and sinks for toilet flushing and outdoor 
                use. Smart meters and leak detection sensors provide real-time data to prevent water loss.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">1100%</div>
                  <div className="text-sm text-muted-foreground">Water Saved</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">5L</div>
                  <div className="text-sm text-muted-foreground">Per Flush</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Recycled</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={waterConservation} 
                alt="Water Conservation" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Materials */}
      <section ref={section4.ref} className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            section4.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="order-2 md:order-1 relative">
              <img 
                src={sustainableMaterials} 
                alt="Sustainable Materials" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="text-primary font-semibold text-sm">ECO-FRIENDLY CONSTRUCTION</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Sustainable Materials
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We utilize responsibly sourced and eco-friendly materials like recycled stone, bamboo, and 
                fly ash bricks in construction. These choices minimize emissions, enhance durability, and 
                promote healthier indoor environments. Every structure we build reflects a commitment to 
                sustainability without compromising on strength or aesthetic appeal. Our material selection 
                process prioritizes low embodied carbon, local sourcing to reduce transportation emissions, 
                and materials with high recycled content. We also use natural insulation materials, 
                low-VOC paints, and sustainably harvested timber to ensure both environmental responsibility 
                and occupant health.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">80%</div>
                  <div className="text-sm text-muted-foreground">Recycled Content</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">50%</div>
                  <div className="text-sm text-muted-foreground">Less Emissions</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Sustainable</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Green Building Certification */}
      <section ref={section5.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            section5.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div>
              <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="text-primary font-semibold text-sm">CERTIFICATIONS</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Green Building Certification
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our projects adhere to globally recognized certifications such as IGBC and GRIHA, ensuring 
                compliance with the highest sustainability benchmarks. These certifications validate our 
                dedication to energy conservation, indoor air quality, and green construction practices. 
                We take pride in creating eco-smart spaces that elevate occupant well-being and environmental 
                balance. Our rigorous certification process involves comprehensive design reviews, performance 
                testing, and ongoing monitoring to maintain certification standards. We work with independent 
                assessors to verify that every aspect of our buildings meets or exceeds certification requirements, 
                from site selection to post-occupancy evaluation.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">IGBC</div>
                  <div className="text-sm text-muted-foreground">Certified</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">GRIHA</div>
                  <div className="text-sm text-muted-foreground">5-Star Rating</div>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-lg">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Compliance</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src={greenCertification} 
                alt="Green Building Certification" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Social & Health Impact */}
      <section ref={section6.ref} className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${
            section6.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="order-2 md:order-1 relative">
              <img 
                src={healthImpact} 
                alt="Social & Health Impact" 
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="text-primary font-semibold text-sm">WELLNESS FOCUS</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Social & Health Impact
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our designs emphasize wellness through natural ventilation, abundant greenery, and biophilic 
                interiors. By merging sustainability with human comfort, we create spaces that nurture physical 
                and mental health. From natural lighting to toxin-free materials, every element enhances the 
                quality of life while maintaining environmental harmony. Our wellness-centered approach includes 
                maximizing daylight exposure to support circadian rhythms, integrating indoor plants to improve 
                air quality, and designing flexible spaces that encourage movement and social interaction. We 
                also prioritize acoustic comfort and thermal stability to create truly restorative environments.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">85%</div>
                  <div className="text-sm text-muted-foreground">Better Air Quality</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">90%</div>
                  <div className="text-sm text-muted-foreground">Natural Light</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg shadow-sm">
                  <div className="text-3xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Toxin-Free</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Start Your <span className="text-primary">Sustainable</span> Journey
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Join hands with our sustainability experts to explore innovative solutions that shape a greener 
            tomorrow. Together, we can create homes and workplaces that reflect responsibility toward people 
            and the planet. Discover how sustainable architecture can enhance your lifestyle and secure a 
            cleaner future for generations ahead.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-10">
            <div className="p-6 bg-background rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">300+</div>
              <div className="text-sm text-muted-foreground">Green Projects</div>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-muted-foreground">Energy Efficient</div>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground">Eco-Materials</div>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">10k+</div>
              <div className="text-sm text-muted-foreground">Happy Residents</div>
            </div>
          </div>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-8">
            START A PROJECT
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sustainability;
