import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import organicHero from "@/assets/organic-hero-new.png";
import natureTechUnite from "@/assets/nature-tech-unite.jpg";
import energyDashboard from "@/assets/energy-dashboard.jpg";
import greenFacade from "@/assets/green-facade.jpg";
import solarAtrium from "@/assets/solar-atrium.jpg";
import wellnessInterior from "@/assets/wellness-interior.jpg";
import wellnessTech from "@/assets/wellness-tech.jpg";
import ecoCommunity from "@/assets/eco-community.jpg";
import sustainableExterior from "@/assets/sustainable-exterior.jpg";
import ecoPlanning from "@/assets/eco-planning.jpg";
import natureWorkspace from "@/assets/nature-workspace.jpg";
import organicInterior from "@/assets/organic-interior.jpg";
import organicLifestyle from "@/assets/organic-lifestyle.jpg";
import energyEfficiency from "@/assets/energy-efficiency.jpg";
import waterConservation from "@/assets/water-conservation.jpg";
import sustainableMaterials from "@/assets/sustainable-materials.jpg";
import greenCertification from "@/assets/green-certification.jpg";
import healthImpact from "@/assets/health-impact.jpg";
const OrganicHomes = () => {
  const natureAnimation = useScrollAnimation();
  const blendingAnimation = useScrollAnimation();
  const wellnessAnimation = useScrollAnimation();
  const differAnimation = useScrollAnimation();
  const processAnimation = useScrollAnimation();
  const experienceAnimation = useScrollAnimation();
  const solarSection = useScrollAnimation();
  const energySection = useScrollAnimation();
  const waterSection = useScrollAnimation();
  const materialsSection = useScrollAnimation();
  const certificationSection = useScrollAnimation();
  const healthSection = useScrollAnimation();
  return <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center overflow-hidden">
        <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${organicHero})` }}>
        
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-transparent to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-xl">
            <p className="text-lg mb-2 animate-fade-in md:text-4xl text-gray-950">
              we Specialize
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-4 animate-fade-in text-accent">
              Organic Home
              <br />
              <span className="text-primary-foreground">Construction</span>
            </h1>
            <p className="text-xl font-medium animate-fade-in text-left md:text-3xl text-gray-950">
              We Together Save the
              <br />
              Next Generation
            </p>
            <div className="mt-8 animate-fade-in">
              <Link to="/contact">
                <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                  Join with Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Where Nature and Technology Unite Section */}
      <section ref={natureAnimation.ref} className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-950/20 dark:via-emerald-950/20 dark:to-teal-950/20">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Where <span className="text-green-600 dark:text-green-400">Nature</span> and <span className="text-blue-600 dark:text-blue-400">Technology</span> Unite
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">We delivers a home that protects children’s health and future.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${natureAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Green Building with Solar Panels" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/56a162bd-057d-4370-97d8-c34b24fa0191.jpg" />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-blue-200 dark:border-blue-800 hover:shadow-glow transition-all duration-500 ${natureAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Smart Energy Dashboard" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/25b5a9eb-6577-4b47-8fad-6dfb9dc8513f.jpg" />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                A Streamlined Journey from Idea to Reality
              </h3>
              <p className="text-foreground/80 leading-relaxed">Organic Homes represent the future of sustainable architecture where environmental consciousness meets modern convenience. Our homes are built with renewable materials sourced from responsible suppliers, ensuring minimal environmental impact from the ground up. Bamboo structures provide strength and flexibility while maintaining a carbon-negative footprint.  Water conservation systems harvest rainwater and recycle greywater, dramatically reducing consumption. Smart home automation enhances comfort while optimizing energy efficiency, learning your habits to minimize waste.The result is a home that's not just built on the land, but exists as part of the ecosystem.</p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Collaboration with Our Expert Designers
              </h3>
              <p className="text-foreground/80 leading-relaxed">Our interdisciplinary team brings together environmental scientists, architects, and technology experts to create truly integrated organic living solutions. We believe sustainable living shouldn't require sacrifice—it should enhance your lifestyle. Advanced modeling software allows us to simulate energy flows, natural lighting patterns, and climate responses before breaking ground. We provide transparent sustainability metrics, showing exactly how your home will perform in terms of energy production, carbon offset, and resource conservation. Regular progress reviews ensure you're informed and involved at every stage.</p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-teal-700 dark:text-teal-400">
                Seamless Execution with On-Time Delivery
              </h3>
              <p className="text-foreground/80 leading-relaxed">Building an organic home requires specialized knowledge and meticulous attention to detail. Our construction teams are trained in sustainable building practices and work exclusively with certified eco-friendly materials.  Advanced project management systems track every milestone, from foundation to final inspection, ensuring accountability and transparency. Quality control extends beyond traditional construction standards to include environmental impact assessments at each phase. We conduct comprehensive testing of air quality, insulation efficiency, and system performance before handover. </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blending Nature, Science & Technology Section */}
      <section ref={blendingAnimation.ref} className="py-20 bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Blending <span className="text-green-600 dark:text-green-400">Nature</span>, <span className="text-yellow-600 dark:text-yellow-400">Science</span> & <span className="text-blue-600 dark:text-blue-400">Technology</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Where scientific design principles meet natural aesthetics
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${blendingAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Green Facade Architecture" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/e9370b4c-0449-45a7-8060-ba3d515b2970.jpg" />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-amber-200 dark:border-amber-800 hover:shadow-glow transition-all duration-500 ${blendingAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={solarAtrium} alt="Solar Atrium Design" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                Discover Your Unique Design Aesthetic
              </h3>
              <p className="text-foreground/80 leading-relaxed">Bio-climatic architecture forms the foundation of every Organic Home we design. This scientific approach considers your specific geographic location, local climate patterns, and seasonal variations to optimize natural heating and cooling. Cross-ventilation systems are strategically positioned to capture prevailing breezes, reducing or eliminating the need for mechanical cooling. Building orientation maximizes passive solar gain in winter while providing natural shade in summer. Thermal mass principles regulate indoor temperatures naturally, creating comfortable living spaces year-round without excessive energy consumption.</p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-yellow-700 dark:text-yellow-400">
                From Contemporary to Classic: Tailored for Every Lifestyle
              </h3>
              <p className="text-foreground/80 leading-relaxed">Living rooftops transform unused space into thriving ecosystems that provide insulation, manage stormwater, and support local biodiversity. These green roofs reduce urban heat island effects while creating private gardens in the sky. Solar atriums serve as the heart of the home, flooded with natural light and warmth that extends throughout adjacent spaces.Green facades do more than beautify—they actively improve air quality, provide natural insulation, and create habitats for beneficial insects and birds. Native plant species are selected for minimal water requirements and maximum environmental benefit. The result is architecture that doesn't just sit in nature but becomes part of it, creating symbiotic relationships between built environment and natural ecosystem.</p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Visualize Your Space in Every Style
              </h3>
              <p className="text-foreground/80 leading-relaxed">Advanced environmental modeling allows us to predict and optimize every aspect of your home's performance. Using sophisticated software, we simulate sunlight patterns throughout the year, airflow dynamics, thermal behavior, and moisture management. These insights inform design decisions that maximize comfort while minimizing environmental impact. Virtual reality walkthroughs let you experience your organic home before construction begins, understanding how natural light will play across surfaces, how spaces will feel at different times of day, and how the integration of natural elements creates harmony. </p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Wellness Systems Section */}
      <section ref={wellnessAnimation.ref} className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-green-950/20 dark:via-blue-950/20 dark:to-purple-950/20 bg-slate-600">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Smart <span className="text-green-600 dark:text-green-400">Wellness</span> Systems
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Technology that actively supports your health and well-being
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${wellnessAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Wellness Interior Space" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/90dcaf8c-0fee-42a1-9141-183c63299c4c.jpg" />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-blue-200 dark:border-blue-800 hover:shadow-glow transition-all duration-500 ${wellnessAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={wellnessTech} alt="Wellness Technology Devices" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                Smart Design for Every Inch of Space
              </h3>
              <p className="text-foreground/80 leading-relaxed">Health-centric design begins with the air you breathe. Our advanced air purification systems go beyond standard filters to actively remove pollutants, allergens, and volatile organic compounds. Integration with indoor plants creates natural air cleaning that's both effective and beautiful. Smart climate control systems maintain optimal temperature and humidity levels automatically, learning your preferences while prioritizing energy efficiency. These systems respond to occupancy, outdoor conditions, and time of day to create perfectly comfortable environments. Medical-grade water filtration ensures every tap delivers pure, healthy water free from contaminants, chlorine, and heavy metals. Real-time monitoring displays water quality metrics, giving you confidence in what you're drinking. </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Creative Storage Without Compromise
              </h3>
              <p className="text-foreground/80 leading-relaxed">Smart wellness technology seamlessly integrates into daily life without intrusion. Automated systems work quietly in the background, constantly optimizing your environment for health and comfort. Biometric sensors can track sleep quality, activity levels, and stress indicators, providing insights to help you live healthier. These systems can be controlled intuitively through voice commands, smartphone apps, or simply allowed to function autonomously. Health dashboards consolidate data from various systems, showing air quality trends, water consumption, energy use, and wellness metrics in easy-to-understand formats. Integration with personal health devices creates a comprehensive wellness ecosystem.</p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-purple-700 dark:text-purple-400">
                Compact Living with Maximum Comfort
              </h3>
              <p className="text-foreground/80 leading-relaxed">Physical and mental well-being are inseparable, which is why our wellness systems address both. Dedicated meditation and yoga spaces are designed with acoustic optimization and natural lighting conducive to mindfulness practices. Materials are selected not just for sustainability but for their positive impact on occupant health—natural wood that regulates humidity, stone that provides thermal stability, and fabrics free from harmful chemicals. The cumulative effect is a home that actively supports your well-being, reducing stress, improving sleep quality, and promoting overall health through thoughtful integration of technology and nature.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How Organic Homes Differ Section */}
      <section ref={differAnimation.ref} className="py-20 bg-gradient-to-br from-background via-green-50 to-emerald-50 dark:via-green-950/10 dark:to-emerald-950/10">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How <span className="text-green-600 dark:text-green-400">Organic Homes</span> Differ
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Setting new standards in sustainable, healthy living
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${differAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Eco Community Living" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/ccf9602c-dff8-4a9b-a914-959b1f0606a2.jpg" />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-emerald-200 dark:border-emerald-800 hover:shadow-glow transition-all duration-500 ${differAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Sustainable Home Exterior" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/d2766892-720f-4eea-a5b8-aac67df8978c.jpg" />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                The Heart of Every Home
              </h3>
              <p className="text-foreground/80 leading-relaxed">Energy efficiency isn't a feature—it's the foundation of every Organic Home. Our homes are designed to achieve net-zero or net-positive energy consumption, producing as much or more power than they use. Solar panel systems are optimized for your location and roof orientation, with battery storage ensuring power availability 24/7. Smart energy management systems automatically balance consumption with generation, selling excess power back to the grid when beneficial. High-performance insulation, triple-pane windows, and strategic thermal mass work together to dramatically reduce heating and cooling needs. The result is significantly lower utility costs and a reduced carbon footprint that makes a real difference for the planet. </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700 dark:text-emerald-400">
                Make a Lasting Impression
              </h3>
              <p className="text-foreground/80 leading-relaxed">Locally sourced materials reduce transportation emissions while supporting regional economies and preserving traditional building techniques. We partner with local artisans, craftspeople, and suppliers who share our commitment to sustainability. This approach ensures fresher materials with lower embodied energy and strengthens community connections.  Every material is vetted for environmental impact, durability, and health safety. Eco-communities surrounding Organic Homes create neighborhoods where sustainability becomes a shared lifestyle, with community gardens, shared renewable energy systems, and collective commitment to environmental stewardship.</p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-teal-700 dark:text-teal-400">
                Modern Living Spaces that Reflect You
              </h3>
              <p className="text-foreground/80 leading-relaxed">Sustainable lifestyle integration extends beyond the physical structure to encompass daily living practices. Home design facilitates composting, recycling, and waste reduction through dedicated spaces and systems. Edible landscaping and food gardens transform yards into productive ecosystems that provide fresh, organic produce while supporting pollinators and beneficial insects. SEducation and support help residents maximize the sustainable features of their homes. We provide detailed guides on everything from maintaining green roofs to optimizing solar production, ensuring you get maximum benefit from every eco-friendly feature. Living in an Organic Home means joining a community committed to environmental responsibility and healthy living.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Process from Vision to Wellness Section */}
      <section ref={processAnimation.ref} className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-teal-50 dark:from-green-950/20 dark:via-blue-950/20 dark:to-teal-950/20">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Seamless Process from <span className="text-green-600 dark:text-green-400">Vision</span> to <span className="text-blue-600 dark:text-blue-400">Wellness</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              A guided journey to your sustainable dream home
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${processAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Eco Design Planning" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/99a61e33-892b-45e7-8a7f-6995af387160.jpg" />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-teal-200 dark:border-teal-800 hover:shadow-glow transition-all duration-500 ${processAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={natureWorkspace} alt="Nature-Connected Workspace" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                A Streamlined Journey from Idea to Reality
              </h3>
              <p className="text-foreground/80 leading-relaxed">Your Organic Home journey begins with comprehensive wellness consultation where we explore not just your housing needs but your health goals, lifestyle aspirations, and environmental values. This holistic understanding ensures your home supports every aspect of your well-being. Environmental site analysis evaluates your property's unique characteristics—solar exposure, wind patterns, soil composition, existing vegetation, and microclimate factors. This data informs every design decision, ensuring your home works in harmony with its natural setting.We present multiple design options, each optimized for sustainability and wellness, allowing you to choose the approach that best resonates with your vision. </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Collaboration with Our Expert Designers
              </h3>
              <p className="text-foreground/80 leading-relaxed">On-site execution follows sustainable construction practices with minimal environmental disruption. We schedule work to protect nesting birds and other wildlife, implement erosion control measures, and minimize noise and dust impacts on neighbors. Throughout the build, we maintain open communication with regular site visits, photo updates, and progress reports. Material selection happens in collaboration with you, with samples of eco-materials available for review. We explain the environmental and health benefits of each option, empowering informed decisions. Installation of smart systems is handled by certified technicians who ensure perfect integration and operation. </p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <h3 className="text-2xl font-bold mb-4 text-teal-700 dark:text-teal-400">
                Seamless Execution with On-Time Delivery
              </h3>
              <p className="text-foreground/80 leading-relaxed">Personalized optimization occurs after construction as we fine-tune systems based on your actual usage patterns. Smart systems learn from your behaviors, automatically adjusting to maximize efficiency and comfort. We monitor performance remotely, identifying opportunities for improvement and addressing any issues proactively.Educational support continues long after move-in, with resources helping you make the most of your sustainable features. Annual wellness reviews assess how your home is supporting your health goals, with recommendations for adjustments or additions that could further enhance your well-being. </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience the Organic Difference Section */}
      <section ref={experienceAnimation.ref} className="py-20 bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 dark:from-green-950/30 dark:via-emerald-950/30 dark:to-teal-950/30 bg-gray-700">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${experienceAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experience the <span className="text-green-600 dark:text-green-400">Organic Difference</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Where sustainability, beauty, and wellness converge
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${experienceAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img src={organicInterior} alt="Organic Interior Living Space" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-emerald-200 dark:border-emerald-800 hover:shadow-glow transition-all duration-500 ${experienceAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img alt="Organic Lifestyle Community" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="/lovable-uploads/5a73abed-6398-4213-bf4c-6fd4ca9275d2.jpg" />
              </div>
            </Card>
          </div>

          <div className={`transition-all duration-700 delay-200 ${experienceAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="leading-relaxed text-lg text-center max-w-4xl mx-auto text-card-foreground">
              It promises living in a smart organic home with clean air, clean water, nutritious food, tech support, and rental income, plus commercial spaces that generate cash flow, cut energy bills, and attract premium tenants.​
It also shows a vision where children grow up in a toxin‑free, longevity‑optimized environment.​
            </p>
          </div>
        </div>
      </section>

      {/* Rooftop Solar Integration */}
      <section ref={solarSection.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${solarSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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
              <img alt="Rooftop Solar Integration" className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" src="/lovable-uploads/61d4ebca-28f7-49fc-9685-901b27718866.jpg" />
            </div>
          </div>
        </div>
      </section>

      {/* Energy Efficiency */}
      <section ref={energySection.ref} className="py-20 bg-lime-200">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${energySection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="order-2 md:order-1 relative">
              <img src={energyEfficiency} alt="Energy Efficiency" className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" />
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
      <section ref={waterSection.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${waterSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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
              <img src={waterConservation} alt="Water Conservation" className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Materials */}
      <section ref={materialsSection.ref} className="py-20 bg-lime-200">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${materialsSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="order-2 md:order-1 relative">
              <img src={sustainableMaterials} alt="Sustainable Materials" className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" />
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
      <section ref={certificationSection.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${certificationSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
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
              <img src={greenCertification} alt="Green Building Certification" className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Social & Health Impact */}
      <section ref={healthSection.ref} className="py-20 bg-lime-200">
        <div className="container mx-auto px-4">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${healthSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="order-2 md:order-1 relative">
              <img src={healthImpact} alt="Social & Health Impact" className="rounded-2xl shadow-2xl w-full h-[500px] object-cover" />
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

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Living Experience?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
             If you care about your family's health and future,Marvelone 3D is your next move                                                                                                                                                    
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="bg-white text-green-700 hover:bg-green-50" onClick={() => window.location.href = '/projects'}>
              Schedule Consultation
            </Button>
            
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default OrganicHomes;