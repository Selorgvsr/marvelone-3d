import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import organicHero from "@/assets/organic-hero.jpg";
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

const OrganicHomes = () => {
  const natureAnimation = useScrollAnimation();
  const blendingAnimation = useScrollAnimation();
  const wellnessAnimation = useScrollAnimation();
  const differAnimation = useScrollAnimation();
  const processAnimation = useScrollAnimation();
  const experienceAnimation = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={organicHero} 
            alt="Organic Homes: Where Wellness Meets Sustainable Living" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/85 via-foreground/75 to-foreground/85" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-24 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in">
            Organic Homes: Where <span className="text-green-400">Wellness</span><br />
            Meets <span className="text-emerald-400">Sustainable Living</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto animate-slide-up leading-relaxed">
            Experience the perfect harmony of nature and modern technology. Our organic homes blend eco-friendly architecture 
            with cutting-edge smart systems to create living spaces that nurture both you and the environment.
          </p>
          <Button variant="hero" size="lg" className="animate-scale-in bg-green-600 hover:bg-green-700 text-white">
            Explore Organic Living
          </Button>
        </div>
      </section>

      {/* Where Nature and Technology Unite Section */}
      <section ref={natureAnimation.ref} className="py-20 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 dark:from-green-950/20 dark:via-emerald-950/20 dark:to-teal-950/20">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${
            natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Where <span className="text-green-600 dark:text-green-400">Nature</span> and <span className="text-blue-600 dark:text-blue-400">Technology</span> Unite
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Creating smarter, greener homes through sustainable innovation
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${
              natureAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={natureTechUnite} 
                  alt="Green Building with Solar Panels" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-blue-200 dark:border-blue-800 hover:shadow-glow transition-all duration-500 ${
              natureAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={energyDashboard} 
                  alt="Smart Energy Dashboard" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${
              natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                A Streamlined Journey from Idea to Reality
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Organic Homes represent the future of sustainable architecture where environmental consciousness meets modern convenience. 
                Our homes are built with renewable materials sourced from responsible suppliers, ensuring minimal environmental impact from 
                the ground up. Bamboo structures provide strength and flexibility while maintaining a carbon-negative footprint. Solar 
                integration isn't an afterthought—it's seamlessly woven into the architectural design, with photovoltaic panels becoming 
                part of the aesthetic appeal. Water conservation systems harvest rainwater and recycle greywater, dramatically reducing 
                consumption. Smart home automation enhances comfort while optimizing energy efficiency, learning your habits to minimize 
                waste. Every element works in harmony to create living spaces that actively contribute to planetary health while elevating 
                your quality of life. The result is a home that's not just built on the land, but exists as part of the ecosystem.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${
              natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Collaboration with Our Expert Designers
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Our interdisciplinary team brings together environmental scientists, architects, and technology experts to create truly 
                integrated organic living solutions. We believe sustainable living shouldn't require sacrifice—it should enhance your 
                lifestyle. Through comprehensive consultation, we understand your daily routines, wellness goals, and environmental values. 
                Our designers then craft personalized solutions that align with your vision while maximizing ecological benefits. Advanced 
                modeling software allows us to simulate energy flows, natural lighting patterns, and climate responses before breaking ground. 
                We provide transparent sustainability metrics, showing exactly how your home will perform in terms of energy production, 
                carbon offset, and resource conservation. Regular progress reviews ensure you're informed and involved at every stage.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${
              natureAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-teal-700 dark:text-teal-400">
                Seamless Execution with On-Time Delivery
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Building an organic home requires specialized knowledge and meticulous attention to detail. Our construction teams are 
                trained in sustainable building practices and work exclusively with certified eco-friendly materials. We maintain strict 
                timelines without compromising on quality or environmental standards. Advanced project management systems track every 
                milestone, from foundation to final inspection, ensuring accountability and transparency. Quality control extends beyond 
                traditional construction standards to include environmental impact assessments at each phase. We conduct comprehensive 
                testing of air quality, insulation efficiency, and system performance before handover. Post-construction support includes 
                detailed guidance on maximizing your home's sustainable features and ongoing maintenance assistance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Blending Nature, Science & Technology Section */}
      <section ref={blendingAnimation.ref} className="py-20 bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${
            blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Blending <span className="text-green-600 dark:text-green-400">Nature</span>, <span className="text-yellow-600 dark:text-yellow-400">Science</span> & <span className="text-blue-600 dark:text-blue-400">Technology</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Where scientific design principles meet natural aesthetics
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${
              blendingAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={greenFacade} 
                  alt="Green Facade Architecture" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-amber-200 dark:border-amber-800 hover:shadow-glow transition-all duration-500 ${
              blendingAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={solarAtrium} 
                  alt="Solar Atrium Design" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${
              blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                Discover Your Unique Design Aesthetic
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Bio-climatic architecture forms the foundation of every Organic Home we design. This scientific approach considers your 
                specific geographic location, local climate patterns, and seasonal variations to optimize natural heating and cooling. 
                Cross-ventilation systems are strategically positioned to capture prevailing breezes, reducing or eliminating the need for 
                mechanical cooling. Building orientation maximizes passive solar gain in winter while providing natural shade in summer. 
                Natural lighting is choreographed through the day, with strategically placed windows and skylights reducing artificial 
                lighting needs by up to 70%. Recycled construction materials undergo rigorous testing to ensure they meet both structural 
                and environmental standards. From reclaimed timber that adds character to recycled steel that provides strength, every 
                material tells a story of responsible resource management. Thermal mass principles regulate indoor temperatures naturally, 
                creating comfortable living spaces year-round without excessive energy consumption.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${
              blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-yellow-700 dark:text-yellow-400">
                From Contemporary to Classic: Tailored for Every Lifestyle
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Living rooftops transform unused space into thriving ecosystems that provide insulation, manage stormwater, and support 
                local biodiversity. These green roofs reduce urban heat island effects while creating private gardens in the sky. Solar 
                atriums serve as the heart of the home, flooded with natural light and warmth that extends throughout adjacent spaces. 
                These multi-functional areas work as passive solar collectors in winter and can be opened for natural ventilation in summer. 
                Green facades do more than beautify—they actively improve air quality, provide natural insulation, and create habitats for 
                beneficial insects and birds. Native plant species are selected for minimal water requirements and maximum environmental 
                benefit. The result is architecture that doesn't just sit in nature but becomes part of it, creating symbiotic relationships 
                between built environment and natural ecosystem.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${
              blendingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Visualize Your Space in Every Style
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Advanced environmental modeling allows us to predict and optimize every aspect of your home's performance. Using sophisticated 
                software, we simulate sunlight patterns throughout the year, airflow dynamics, thermal behavior, and moisture management. 
                These insights inform design decisions that maximize comfort while minimizing environmental impact. Virtual reality 
                walkthroughs let you experience your organic home before construction begins, understanding how natural light will play 
                across surfaces, how spaces will feel at different times of day, and how the integration of natural elements creates 
                harmony. We provide detailed performance projections including estimated energy production, consumption patterns, and 
                long-term sustainability metrics, giving you complete confidence in your investment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Wellness Systems Section */}
      <section ref={wellnessAnimation.ref} className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-green-950/20 dark:via-blue-950/20 dark:to-purple-950/20">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${
            wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Smart <span className="text-green-600 dark:text-green-400">Wellness</span> Systems
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Technology that actively supports your health and well-being
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${
              wellnessAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={wellnessInterior} 
                  alt="Wellness Interior Space" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-blue-200 dark:border-blue-800 hover:shadow-glow transition-all duration-500 ${
              wellnessAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={wellnessTech} 
                  alt="Wellness Technology Devices" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${
              wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                Smart Design for Every Inch of Space
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Health-centric design begins with the air you breathe. Our advanced air purification systems go beyond standard filters to 
                actively remove pollutants, allergens, and volatile organic compounds. Integration with indoor plants creates natural air 
                cleaning that's both effective and beautiful. Smart climate control systems maintain optimal temperature and humidity levels 
                automatically, learning your preferences while prioritizing energy efficiency. These systems respond to occupancy, outdoor 
                conditions, and time of day to create perfectly comfortable environments. Medical-grade water filtration ensures every tap 
                delivers pure, healthy water free from contaminants, chlorine, and heavy metals. Real-time monitoring displays water quality 
                metrics, giving you confidence in what you're drinking. Noise-reduction architecture employs strategic material selection, 
                room positioning, and soundproofing techniques to create peaceful sanctuaries. Natural sound barriers using vegetation further 
                insulate your home from urban noise, promoting better sleep and reduced stress.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${
              wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Creative Storage Without Compromise
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Smart wellness technology seamlessly integrates into daily life without intrusion. Automated systems work quietly in the 
                background, constantly optimizing your environment for health and comfort. Biometric sensors can track sleep quality, activity 
                levels, and stress indicators, providing insights to help you live healthier. Circadian lighting systems adjust color 
                temperature throughout the day, supporting your natural rhythms and promoting better sleep at night. These systems can be 
                controlled intuitively through voice commands, smartphone apps, or simply allowed to function autonomously. Health dashboards 
                consolidate data from various systems, showing air quality trends, water consumption, energy use, and wellness metrics in 
                easy-to-understand formats. Integration with personal health devices creates a comprehensive wellness ecosystem.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${
              wellnessAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-purple-700 dark:text-purple-400">
                Compact Living with Maximum Comfort
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Physical and mental well-being are inseparable, which is why our wellness systems address both. Dedicated meditation and yoga 
                spaces are designed with acoustic optimization and natural lighting conducive to mindfulness practices. Biophilic design 
                principles ensure constant connection with nature through living walls, indoor gardens, and views of natural landscapes. 
                Materials are selected not just for sustainability but for their positive impact on occupant health—natural wood that regulates 
                humidity, stone that provides thermal stability, and fabrics free from harmful chemicals. The cumulative effect is a home that 
                actively supports your well-being, reducing stress, improving sleep quality, and promoting overall health through thoughtful 
                integration of technology and nature.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Organic Homes Differ Section */}
      <section ref={differAnimation.ref} className="py-20 bg-gradient-to-br from-background via-green-50 to-emerald-50 dark:via-green-950/10 dark:to-emerald-950/10">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${
            differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How <span className="text-green-600 dark:text-green-400">Organic Homes</span> Differ
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Setting new standards in sustainable, healthy living
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${
              differAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={ecoCommunity} 
                  alt="Eco Community Living" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-emerald-200 dark:border-emerald-800 hover:shadow-glow transition-all duration-500 ${
              differAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={sustainableExterior} 
                  alt="Sustainable Home Exterior" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${
              differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                The Heart of Every Home
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Energy efficiency isn't a feature—it's the foundation of every Organic Home. Our homes are designed to achieve net-zero or 
                net-positive energy consumption, producing as much or more power than they use. Solar panel systems are optimized for your 
                location and roof orientation, with battery storage ensuring power availability 24/7. Smart energy management systems 
                automatically balance consumption with generation, selling excess power back to the grid when beneficial. High-performance 
                insulation, triple-pane windows, and strategic thermal mass work together to dramatically reduce heating and cooling needs. 
                The result is significantly lower utility costs and a reduced carbon footprint that makes a real difference for the planet. 
                Real-time energy monitoring shows exactly how your home performs, gamifying conservation and helping you make informed decisions 
                about usage patterns.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${
              differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700 dark:text-emerald-400">
                Make a Lasting Impression
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Locally sourced materials reduce transportation emissions while supporting regional economies and preserving traditional 
                building techniques. We partner with local artisans, craftspeople, and suppliers who share our commitment to sustainability. 
                This approach ensures fresher materials with lower embodied energy and strengthens community connections. Material selection 
                prioritizes renewable, rapidly regenerating resources like bamboo, which grows to full height in just 3-5 years, cork that's 
                harvested without harming trees, and reclaimed materials that give new life to existing resources. Every material is vetted 
                for environmental impact, durability, and health safety. Eco-communities surrounding Organic Homes create neighborhoods where 
                sustainability becomes a shared lifestyle, with community gardens, shared renewable energy systems, and collective commitment 
                to environmental stewardship.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${
              differAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-teal-700 dark:text-teal-400">
                Modern Living Spaces that Reflect You
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Sustainable lifestyle integration extends beyond the physical structure to encompass daily living practices. Home design 
                facilitates composting, recycling, and waste reduction through dedicated spaces and systems. Edible landscaping and food 
                gardens transform yards into productive ecosystems that provide fresh, organic produce while supporting pollinators and 
                beneficial insects. Smart irrigation systems use weather data and soil moisture sensors to optimize water use for gardens. 
                Education and support help residents maximize the sustainable features of their homes. We provide detailed guides on everything 
                from maintaining green roofs to optimizing solar production, ensuring you get maximum benefit from every eco-friendly feature. 
                Living in an Organic Home means joining a community committed to environmental responsibility and healthy living.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Process from Vision to Wellness Section */}
      <section ref={processAnimation.ref} className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-teal-50 dark:from-green-950/20 dark:via-blue-950/20 dark:to-teal-950/20">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${
            processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Seamless Process from <span className="text-green-600 dark:text-green-400">Vision</span> to <span className="text-blue-600 dark:text-blue-400">Wellness</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              A guided journey to your sustainable dream home
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${
              processAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={ecoPlanning} 
                  alt="Eco Design Planning" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-teal-200 dark:border-teal-800 hover:shadow-glow transition-all duration-500 ${
              processAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={natureWorkspace} 
                  alt="Nature-Connected Workspace" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-12">
            <div className={`transition-all duration-700 delay-200 ${
              processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-green-700 dark:text-green-400">
                A Streamlined Journey from Idea to Reality
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Your Organic Home journey begins with comprehensive wellness consultation where we explore not just your housing needs but 
                your health goals, lifestyle aspirations, and environmental values. We discuss everything from daily routines and activity 
                levels to dietary preferences and wellness priorities. This holistic understanding ensures your home supports every aspect of 
                your well-being. Environmental site analysis evaluates your property's unique characteristics—solar exposure, wind patterns, 
                soil composition, existing vegetation, and microclimate factors. This data informs every design decision, ensuring your home 
                works in harmony with its natural setting. Eco-design development translates consultation insights and site analysis into 
                detailed architectural plans. We present multiple design options, each optimized for sustainability and wellness, allowing you 
                to choose the approach that best resonates with your vision. Every plan includes sustainability metrics showing projected 
                energy performance, water savings, and environmental impact.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-300 ${
              processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-blue-700 dark:text-blue-400">
                Collaboration with Our Expert Designers
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                On-site execution follows sustainable construction practices with minimal environmental disruption. We schedule work to 
                protect nesting birds and other wildlife, implement erosion control measures, and minimize noise and dust impacts on neighbors. 
                Construction waste is sorted for recycling and reuse, with less than 10% typically going to landfills. Throughout the build, 
                we maintain open communication with regular site visits, photo updates, and progress reports. Material selection happens in 
                collaboration with you, with samples of eco-materials available for review. We explain the environmental and health benefits 
                of each option, empowering informed decisions. Installation of smart systems is handled by certified technicians who ensure 
                perfect integration and operation. Comprehensive training is provided on all systems, from solar management to wellness 
                technology, ensuring you're confident in using every feature.
              </p>
            </div>

            <div className={`transition-all duration-700 delay-400 ${
              processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}>
              <h3 className="text-2xl font-bold mb-4 text-teal-700 dark:text-teal-400">
                Seamless Execution with On-Time Delivery
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                Personalized optimization occurs after construction as we fine-tune systems based on your actual usage patterns. Smart systems 
                learn from your behaviors, automatically adjusting to maximize efficiency and comfort. We monitor performance remotely, 
                identifying opportunities for improvement and addressing any issues proactively. Seasonal checkups ensure your home continues 
                performing optimally throughout the year, with adjustments made for changing weather patterns. Educational support continues 
                long after move-in, with resources helping you make the most of your sustainable features. Annual wellness reviews assess how 
                your home is supporting your health goals, with recommendations for adjustments or additions that could further enhance your 
                well-being. The result is a home that continuously evolves to better serve you and the environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience the Organic Difference Section */}
      <section ref={experienceAnimation.ref} className="py-20 bg-gradient-to-br from-green-100 via-emerald-100 to-teal-100 dark:from-green-950/30 dark:via-emerald-950/30 dark:to-teal-950/30">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${
            experienceAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experience the <span className="text-green-600 dark:text-green-400">Organic Difference</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Where sustainability, beauty, and wellness converge
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <Card className={`group overflow-hidden border-green-200 dark:border-green-800 hover:shadow-glow transition-all duration-500 ${
              experienceAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={organicInterior} 
                  alt="Organic Interior Living Space" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>

            <Card className={`group overflow-hidden border-emerald-200 dark:border-emerald-800 hover:shadow-glow transition-all duration-500 ${
              experienceAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}>
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={organicLifestyle} 
                  alt="Organic Lifestyle Community" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            </Card>
          </div>

          <div className={`transition-all duration-700 delay-200 ${
            experienceAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <p className="text-foreground/80 leading-relaxed text-lg text-center max-w-4xl mx-auto">
              Organic Homes represent a fundamental shift in how we think about living spaces. These aren't just houses—they're living 
              ecosystems that support your health, reduce your environmental impact, and reconnect you with nature. Every morning begins 
              with natural light gently waking you, fresh air circulating through your home, and the knowledge that your lifestyle is 
              contributing to planetary healing rather than harm. Urban living no longer means disconnection from nature; it means reimagining 
              how cities can exist in harmony with the environment. Organic Homes prove that luxury and sustainability aren't mutually 
              exclusive—they're complementary. High-end finishes, cutting-edge technology, and exceptional comfort coexist with environmental 
              responsibility. This is conscious living without compromise, where every day you enjoy beauty, comfort, and the peace of mind 
              that comes from living in alignment with your values. Welcome to the future of residential architecture, where homes heal both 
              inhabitants and the planet.
            </p>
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
            Begin your journey to sustainable, healthy living. Connect with our organic living experts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" className="bg-white text-green-700 hover:bg-green-50">
              Schedule Consultation
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              Download Brochure
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OrganicHomes;
