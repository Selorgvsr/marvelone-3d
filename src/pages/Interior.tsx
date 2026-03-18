import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import interiorHero from "@/assets/interior-hero.jpg";
import interiorOfferBanner from "@/assets/interior-offer-banner.jpg";
import consultation from "@/assets/consultation.jpg";
import moodboard from "@/assets/moodboard.jpg";
import spacePlanning from "@/assets/space-planning.jpg";
import materials from "@/assets/materials.jpg";
import visualization from "@/assets/3d-visualization.jpg";
import styleModern from "@/assets/style-modern.jpg";
import styleMinimalist from "@/assets/style-minimalist.jpg";
import styleScandinavian from "@/assets/style-scandinavian.jpg";
import styleLuxury from "@/assets/style-luxury.jpg";
import styleBohemian from "@/assets/style-bohemian.jpg";
import styleIndustrial from "@/assets/style-industrial.jpg";
import spaceSaving from "@/assets/space-saving.jpg";
import modularKitchen from "@/assets/modular-kitchen.jpg";
import bedroomComfort from "@/assets/bedroom-comfort.jpg";
import livingRoomLuxury from "@/assets/living-room-luxury.jpg";
import officeHero from "@/assets/office-hero.jpg";
import officeExecutive from "@/assets/office-executive.jpg";
import coworkingHero from "@/assets/coworking-hero.jpg";
import coworkingBreakout from "@/assets/coworking-breakout.jpg";
import coworkingPods from "@/assets/coworking-pods.jpg";
import coworkingLounge from "@/assets/coworking-lounge.jpg";
import coworkingMeeting from "@/assets/coworking-meeting.jpg";

const Interior = () => {
  const processAnimation = useScrollAnimation();
  const stylesAnimation = useScrollAnimation();
  const spaceSavingAnimation = useScrollAnimation();
  const kitchenAnimation = useScrollAnimation();
  const bedroomAnimation = useScrollAnimation();
  const livingRoomAnimation = useScrollAnimation();
  const officeAnimation = useScrollAnimation();
  const coworkingAnimation = useScrollAnimation();
  const designProcess = [{
    image: consultation,
    title: "Consultation",
    description: "Understanding your vision, lifestyle, and aesthetic preferences"
  }, {
    image: moodboard,
    title: "3D Moodboarding",
    description: "Creating visual concepts with colors, textures, and materials"
  }, {
    image: spacePlanning,
    title: "Finalize Design",
    description: "Optimizing layouts for functionality and flow"
  }, {
    image: materials,
    title: "Production",
    description: "Selecting premium materials and finishes"
  }, {
    image: visualization,
    title: "Installation",
    description: "Photorealistic renders of your future space"
  }];
  const designStyles = [{
    image: styleModern,
    title: "Modern",
    description: "Clean lines and minimalist aesthetics with contemporary elegance"
  }, {
    image: styleMinimalist,
    title: "Minimalist",
    description: "Less is more philosophy with functional simplicity"
  }, {
    image: styleScandinavian,
    title: "Scandinavian",
    description: "Light, airy spaces with natural materials and cozy textures"
  }, {
    image: styleLuxury,
    title: "Classic Luxury",
    description: "Timeless elegance with opulent details and rich finishes"
  }, {
    image: styleBohemian,
    title: "Bohemian",
    description: "Eclectic mix of patterns, colors, and free-spirited design"
  }, {
    image: styleIndustrial,
    title: "Industrial Chic",
    description: "Raw materials and exposed elements with urban sophistication"
  }];
  return <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] md:min-h-[700px] overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-emerald-950/30 dark:via-teal-950/20 dark:to-background">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Left Content */}
            <div className="space-y-6 animate-fade-in">
              {/* Our Interior Services - Now at top */}
              <div className="pt-4 space-y-3">
                <h3 className="text-xl md:text-2xl font-bold text-foreground border-b-2 border-amber-400 inline-block pb-1">
                  Our Interior Services
                </h3>
                <ul className="space-y-2">
                  {["Residential Interiors", "Flat Interiors", "Office Interiors"].map((service) =>
                <li key={service} className="flex items-center gap-2 text-lg text-muted-foreground">
                      <span className="text-amber-500">✦</span> {service}
                    </li>
                )}
                </ul>
              </div>

              {/* Main Heading - Now at bottom */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-foreground">
                INTERIOR<br />
                DESIGN THAT<br />
                <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  TRANSFORMS
                </span><br />
                SPACES
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground font-medium tracking-wide">
                Creative • Functional • Beautiful
              </p>
              <div className="pt-2">
                <Button variant="hero" size="lg" className="text-lg px-8 py-6" onClick={() => window.location.href = '/contact'}>
                  Join With Us
                </Button>
              </div>
            </div>

            {/* Right Image Grid */}
            <div className="grid grid-cols-2 gap-3 animate-fade-in" style={{ animationDelay: "200ms" }}>
              {/* Top Left - Office */}
              <div className="rounded-3xl overflow-hidden border-2 border-teal-400/60 shadow-lg aspect-square">
                <img alt="Office Interior" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="/lovable-uploads/c1ea5066-f412-4828-a6a7-cfe93d7fe3a8.png" />
              </div>
              {/* Top Right - Living */}
              <div className="rounded-3xl overflow-hidden border-2 border-amber-300/60 shadow-lg aspect-square">
                <img alt="Flat Interior" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="/lovable-uploads/708ad7ae-e28a-4073-9e17-995714bc093e.png" />
              </div>
              {/* Bottom Left - Living Room */}
              <div className="rounded-3xl overflow-hidden border-2 border-teal-400/60 shadow-lg aspect-square">
                <img alt="Living Room" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="/lovable-uploads/a8e77b35-7e4d-4ea6-be1c-fca814fe1f40.png" />
              </div>
              {/* Bottom Right - Bedroom */}
              <div className="rounded-3xl overflow-hidden border-2 border-rose-300/60 shadow-lg aspect-square">
                <img src={bedroomComfort} alt="Bedroom Interior" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Limited Time Offer Banner */}
      <section className="relative overflow-hidden">
        <div className="relative bg-gradient-to-r from-[hsl(220,40%,10%)] via-[hsl(220,35%,15%)] to-[hsl(220,40%,10%)]">
          {/* Confetti/sparkle decorations */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-4 left-8 w-2 h-2 bg-amber-400 rotate-45 animate-pulse" />
            <div className="absolute top-12 left-24 w-1.5 h-1.5 bg-amber-300 rotate-12 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <div className="absolute bottom-8 left-16 w-2 h-2 bg-amber-500 -rotate-12 animate-pulse" style={{ animationDelay: '0.6s' }} />
            <div className="absolute top-6 right-[45%] w-1.5 h-1.5 bg-amber-400 rotate-45 animate-pulse" style={{ animationDelay: '0.9s' }} />
            <div className="absolute bottom-12 right-[40%] w-2 h-2 bg-amber-300 rotate-12 animate-pulse" style={{ animationDelay: '0.4s' }} />
          </div>

          <div className="container mx-auto px-4 py-10 md:py-14">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left Content */}
              <div className="space-y-5 animate-fade-in">
                <div className="flex items-center gap-2">
                  <span className="text-3xl">🎉</span>
                  <span className="text-amber-400 font-extrabold text-xl md:text-2xl tracking-wider uppercase">
                    Limited Time Offer!
                  </span>
                </div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
                  For 3BHK Flats —{" "}
                  <br className="hidden md:block" />
                  1 Bedroom Interior
                </h2>

                <div className="relative inline-block">
                  <h3 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent uppercase tracking-tight">
                    Complimentary!
                  </h3>
                  





                
                </div>

                <p className="text-lg md:text-xl text-slate-300 font-medium">
                  Design your dream home with us<br />and enjoy exclusive savings
                </p>

                <div className="space-y-2 pt-2">
                  <p className="text-amber-300 font-bold text-base md:text-lg flex items-center gap-2">
                    <span>🎆</span> Nothing to Pay for 1 Bedroom Interior
                  </p>
                  <p className="text-slate-400 font-semibold text-sm md:text-base flex items-center gap-2">
                    <span>📅</span> Offer Valid Till May 2026
                  </p>
                </div>

                <div className="pt-4">
                  <Link to="/contact">
                    <Button
                    size="lg"
                    className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 hover:from-amber-600 hover:via-yellow-600 hover:to-amber-500 text-slate-900 font-extrabold text-lg px-8 py-6 rounded-full shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300 hover:scale-105">
                    
                      👉 Book Free Consultation
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative animate-fade-in" style={{ animationDelay: '200ms' }}>
                <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/30 shadow-2xl shadow-amber-500/10">
                  <img
                  src={interiorOfferBanner}
                  alt="Premium bedroom interior design offer"
                  className="w-full h-[300px] md:h-[400px] object-cover" />
                
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[hsl(220,35%,15%)]/40" />
                </div>
                {/* Floating glow */}
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-amber-400/10 rounded-full blur-3xl" />
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={processAnimation.ref} className="py-20 bg-gradient-light">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-emerald-500">Design Process</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              A streamlined 5-step journey from concept to completion
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-4 text-center text-emerald-500">
              A Streamlined Journey from Idea to Reality
            </h3>
            <p className="max-w-4xl mx-auto leading-relaxed mb-8 text-center text-card-foreground">
              Every room becomes a sanctuary—smart storage hidden in beautiful furniture, modular kitchens that make cooking effortless, bedrooms that recharge you, and living rooms that impress every guest
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 mb-16">
            {designProcess.map((step, index) => <Card key={index} className={`group hover:shadow-glow transition-all duration-500 hover:scale-105 border-border/50 bg-card/60 backdrop-blur-sm ${processAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{
            transitionDelay: `${index * 100}ms`
          }}>
                <div className="aspect-square overflow-hidden rounded-t-lg">
                  <img src={step.image} alt={step.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                      {index + 1}
                    </span>
                    <h4 className="font-semibold text-lg">{step.title}</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>)}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group relative overflow-hidden bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border-primary/30 hover:shadow-glow transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-8 relative z-10">
                <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                  Collaboration with Our Expert Designers
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Work directly with our award-winning design team who bring years of expertise and creative vision to your project. 
                  We believe in collaborative partnerships where your input shapes every decision. Through regular design reviews 
                  and interactive presentations, we ensure you're involved at every milestone. Our designers leverage cutting-edge 
                  technology including photorealistic 3D visualizations, allowing you to experience your space before construction begins.
                </p>
              </CardContent>
            </Card>

            <Card className="group relative overflow-hidden bg-gradient-to-br from-accent/20 via-accent/10 to-transparent border-accent/30 hover:shadow-glow transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-8 relative z-10">
                <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-7 h-7 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-accent transition-colors duration-300">
                  Seamless Execution with On-Time Delivery
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  From material selection to final installation, we manage every detail with precision and care. Our dedicated 
                  project managers coordinate with skilled craftsmen and trusted vendors to ensure flawless execution. We maintain 
                  transparent communication throughout the process, providing regular updates and addressing concerns promptly. 
                  Quality assurance checks at each stage guarantee that the finished space exceeds your expectations while adhering 
                  to agreed timelines and budgets.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Explore Design Styles Section */}
      <section ref={stylesAnimation.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-700 ${stylesAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore <span className="text-emerald-500">Design Styles</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
              Choose from a diverse array of design styles and aesthetics
            </p>
          </div>

          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-4 text-center text-emerald-500">
              Discover Your Unique Design Aesthetic
            </h3>
            <p className="text-foreground/80 max-w-4xl mx-auto leading-relaxed mb-12 text-center">
              Every home tells a story, and your interior design should reflect your personal narrative. We offer a comprehensive 
              range of design styles, from sleek contemporary to timeless classic, each carefully crafted to suit different personalities 
              and lifestyles. Our design consultants help you explore various aesthetics through curated portfolios and interactive 
              mood boards, ensuring you find the perfect style that resonates with your vision. Whether you're drawn to minimalist 
              serenity or maximalist opulence, we have the expertise to bring your dream space to life.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {designStyles.map((style, index) => <Card key={index} className={`group overflow-hidden border-border/50 hover:shadow-glow transition-all duration-500 hover:scale-[1.03] bg-card/60 backdrop-blur-sm ${stylesAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{
            transitionDelay: `${index * 100}ms`
          }}>
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={style.image} alt={style.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <CardContent className="p-6">
                  <h4 className="font-bold text-xl mb-3 group-hover:text-primary transition-colors">{style.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{style.description}</p>
                </CardContent>
              </Card>)}
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group relative overflow-hidden bg-gradient-to-br from-purple-500/20 via-pink-500/10 to-transparent border-purple-500/30 hover:shadow-glow transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-8 relative z-10">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-purple-400 transition-colors duration-300">
                  From Contemporary to Classic: Tailored for Every Lifestyle
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our diverse portfolio spans the entire spectrum of interior design aesthetics. Modern and minimalist styles emphasize 
                  clean lines and functional beauty, perfect for those who appreciate simplicity. Scandinavian designs bring warmth 
                  through natural materials and cozy textures. For those seeking grandeur, our classic luxury approach incorporates 
                  rich finishes and timeless elegance. Bohemian styles celebrate eclectic creativity, while industrial chic embraces 
                  raw materials and urban sophistication.
                </p>
              </CardContent>
            </Card>

            <Card className="group relative overflow-hidden bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-transparent border-blue-500/30 hover:shadow-glow transition-all duration-500 hover:scale-[1.02]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <CardContent className="p-8 relative z-10">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/30 to-cyan-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-blue-400 transition-colors duration-300">
                  Visualize Your Space in Every Style
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Experience your space before making any commitments through our advanced visualization technology. We create detailed 
                  3D renderings that allow you to virtually walk through different design options, experimenting with various styles, 
                  color schemes, and furniture arrangements. This immersive preview process ensures you're completely confident in your 
                  design choices, eliminating surprises and guaranteeing satisfaction with the final result.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Personalised Space Saving Solutions Section */}
      <section ref={spaceSavingAnimation.ref} className="py-20 bg-gradient-to-br from-foreground via-accent to-foreground/95 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center mb-16 transition-all duration-700 ${spaceSavingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
              Personalised <span className="bg-background/95 px-3 py-1 rounded-lg shadow-lg text-red-600">Space Saving Solutions</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto">
              Maximize every inch with intelligent, multi-functional design
            </p>
          </div>

          <Card className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0 items-center">
                <div className={`transition-all duration-700 ${spaceSavingAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img alt="Space Saving Solutions" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="/lovable-uploads/eeba2fed-7d99-4eb9-9707-1ab11ec2053f.jpg" />
                  </div>
                </div>
                <div className={`p-8 md:p-12 transition-all duration-700 ${spaceSavingAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                  <h3 className="text-2xl font-semibold mb-6 text-black">
                    Smart Design for Every Inch of Space
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    In today's compact living environments, intelligent space utilization is paramount. Our space-saving solutions 
                    combine innovative design thinking with practical functionality to transform even the smallest areas into highly 
                    efficient, beautiful spaces. We specialize in multi-functional furniture that adapts to your changing needs throughout 
                    the day—from Murphy beds that disappear into walls, to foldable workstations that create instant home offices, to 
                    ingenious storage systems that keep everything organized yet accessible.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-black">
                    Creative Storage Without Compromise
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    Never sacrifice style for storage again. Our designers excel at creating concealed storage solutions that blend 
                    seamlessly with your interior aesthetic. From floor-to-ceiling built-ins that maximize vertical space to hidden 
                    compartments beneath seating areas, every design element serves dual purposes. We transform awkward corners, 
                    underutilized nooks, and forgotten spaces into valuable storage opportunities. Custom cabinetry with intelligent 
                    organization systems ensures everything has its place while maintaining clean, uncluttered sight lines.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-black">
                    Compact Living with Maximum Comfort
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed">
                    Small spaces don't mean compromising on comfort or functionality. Through strategic planning and innovative design, 
                    we create homes that feel spacious, luxurious, and perfectly suited to modern lifestyles. Our approach includes 
                    clever room dividers that define spaces without walls, transformable furniture that adapts to different activities, 
                    and visual tricks using mirrors and lighting to expand perceived dimensions. The result is a home that lives larger 
                    than its square footage suggests, offering comfort and style in perfect balance.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Smart Modular Kitchen Designs Section */}
      <section ref={kitchenAnimation.ref} className="py-20 bg-gradient-to-br from-foreground via-foreground/95 to-foreground/90 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIi8+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center mb-16 transition-all duration-700 ${kitchenAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
              Smart <span className="bg-primary/20 px-3 py-1 rounded-lg text-red-600">Modular Kitchen Designs</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto">
              Where culinary artistry meets sophisticated design
            </p>
          </div>

          <Card className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0 items-center">
                <div className={`order-2 md:order-1 p-8 md:p-12 transition-all duration-700 ${kitchenAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                  <h3 className="text-2xl font-semibold mb-6 text-primary">
                    Designed for Functionality and Elegance
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    The kitchen is the heart of every home, where families gather and memories are created. Our modular kitchen designs 
                    seamlessly blend aesthetic beauty with practical efficiency, creating spaces that inspire culinary creativity while 
                    handling everyday demands with ease. We believe that a well-designed kitchen should be a joy to work in, featuring 
                    intuitive layouts that minimize movement while maximizing productivity. From premium countertop materials like quartz 
                    and granite to custom cabinetry with soft-close mechanisms, every element is selected for both beauty and durability.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-primary">
                    Perfect Layouts for Every Home
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    Whether you're working with a compact apartment kitchen or a spacious culinary haven, we design layouts that optimize 
                    your specific space. Our expertise spans L-shaped kitchens that maximize corner efficiency, U-shaped designs that create 
                    ergonomic work triangles, island kitchens that serve as social hubs, and parallel layouts ideal for galley spaces. 
                    Each configuration is carefully planned considering your cooking habits, storage needs, and lifestyle requirements. 
                    We integrate modern appliances seamlessly into the design while ensuring adequate prep space, storage, and traffic flow.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-primary">
                    Where Aesthetics Meets Everyday Efficiency
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed">
                    Our modular kitchen solutions go beyond mere functionality to create stunning visual statements. Choose from a wide 
                    range of finishes including high-gloss lacquered surfaces, warm wood tones, contemporary matte finishes, or sleek 
                    metallic accents. Smart lighting solutions including under-cabinet LEDs, pendant fixtures, and ambient lighting create 
                    the perfect atmosphere for both cooking and entertaining. Integrated storage systems with pull-out organizers, 
                    corner solutions, and dedicated spaces for appliances ensure everything has its place, maintaining clean countertops 
                    and an uncluttered aesthetic.
                  </p>
                </div>
                <div className={`order-1 md:order-2 transition-all duration-700 ${kitchenAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img alt="Modular Kitchen Design" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="/lovable-uploads/e739f461-aa80-4ecd-a1a0-4aa7f0fd1782.jpg" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Bedroom Interiors Section */}
      <section ref={bedroomAnimation.ref} className="py-20 bg-gradient-to-br from-accent via-accent/95 to-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjgiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center mb-16 transition-all duration-700 ${bedroomAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
              Bedroom Interiors for <span className="bg-primary/20 px-3 py-1 rounded-lg text-red-600">Comfort and Style</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto">
              Creating personal sanctuaries for rest and rejuvenation
            </p>
          </div>

          <Card className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0 items-center">
                <div className={`transition-all duration-700 ${bedroomAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img alt="Bedroom Interior Design" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" src="/lovable-uploads/7ef404b8-8861-47bb-baa4-18b4efd59d02.jpg" />
                  </div>
                </div>
                <div className={`p-8 md:p-12 transition-all duration-700 ${bedroomAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                  <h3 className="text-2xl font-semibold mb-6 text-black">
                    Wake Up to Comfort Every Day
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    Your bedroom should be a haven of tranquility where you can escape the world's demands and recharge completely. 
                    We design bedrooms that promote restful sleep and peaceful mornings through carefully considered elements—from plush, 
                    high-quality bedding and ergonomic mattresses to blackout curtains that ensure uninterrupted rest. Soft textures 
                    through luxurious linens, cozy rugs, and tactile wall coverings create an inviting atmosphere. Our designs prioritize 
                    comfort without sacrificing style, incorporating thoughtful touches like reading nooks, breakfast corners, and 
                    dedicated dressing areas that enhance your daily routines.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-black">
                    Personal Sanctuaries Tailored for You
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    Every individual has unique needs when it comes to their private retreat. Whether you prefer minimalist zen or 
                    romantic opulence, we create personalized bedroom spaces that reflect your personality and support your lifestyle. 
                    Custom wardrobe solutions provide organized storage for your entire wardrobe, while vanity areas offer dedicated 
                    spaces for grooming and self-care. We incorporate personal elements that make the space truly yours—from gallery 
                    walls displaying cherished memories to integrated technology for entertainment and ambient control, ensuring your 
                    bedroom becomes a true extension of your identity.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-black">
                    Creating Harmony Between Design and Calm
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed">
                    The key to a perfect bedroom lies in achieving balance between aesthetic appeal and serene functionality. We employ 
                    color psychology to create soothing palettes using soft neutrals, gentle pastels, or deep jewel tones that promote 
                    relaxation. Layered lighting schemes with dimmers allow you to adjust ambiance from bright morning energy to soft 
                    evening wind-down. Strategic placement of plants, artwork, and decorative elements adds personality while maintaining 
                    visual calm. The result is a harmonious space that looks beautiful, feels peaceful, and functions perfectly for your 
                    daily needs—a bedroom where design and tranquility exist in perfect equilibrium.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Living Room Interiors Section */}
      <section ref={livingRoomAnimation.ref} className="py-20 bg-gradient-to-br from-foreground/95 via-foreground to-accent relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zMCAzMGw4LTE0aDhtLTE2IDB2MTRtOCAwbC04IDE0aC04bTE2IDB2LTE0IiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L2c+PC9zdmc+')] opacity-30"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className={`text-center mb-16 transition-all duration-700 ${livingRoomAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
              Living Room Interiors for a <span className="bg-primary/20 px-3 py-1 rounded-lg text-red-600">Fabulous First Impression</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto">
              Design spaces that captivate, comfort, and inspire connection
            </p>
          </div>

          <Card className="bg-card/10 backdrop-blur-sm border-primary-foreground/20 shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0 items-center">
                <div className={`order-2 md:order-1 p-8 md:p-12 transition-all duration-700 ${livingRoomAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                  <h3 className="text-2xl font-semibold mb-6 text-primary">
                    The Heart of Every Home
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    The living room serves as the social epicenter of your home—where families bond, friends gather, and memories are 
                    made. Our designs create inviting atmospheres that encourage connection while showcasing your personal style. We 
                    carefully curate furniture arrangements that facilitate conversation, incorporating comfortable seating options from 
                    plush sofas to cozy accent chairs. Statement pieces like designer coffee tables, artistic sculptures, or architectural 
                    bookshelves become conversation starters while adding layers of sophistication. Entertainment integration is seamless, 
                    with media units that house technology without dominating the space.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-primary">
                    Make a Lasting Impression
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed mb-8">
                    First impressions matter, and your living room sets the tone for your entire home. We create dramatic focal points 
                    through statement walls featuring textured finishes, bold wallpapers, or striking artwork. Lighting becomes theater—
                    chandeliers make grand statements, sculptural floor lamps add artistic flair, and recessed lighting creates ambiance. 
                    Layered textures through luxurious fabrics, varied materials, and curated accessories add depth and visual interest. 
                    Color palettes are carefully selected to evoke desired emotions, whether that's energizing vibrancy, sophisticated 
                    elegance, or calming serenity. Every element works together to create a space that's both impressive and genuinely 
                    welcoming.
                  </p>
                  
                  <h3 className="text-2xl font-semibold mb-6 text-primary">
                    Modern Living Spaces that Reflect You
                  </h3>
                  <p className="text-primary-foreground/90 leading-relaxed">
                    Your living room should tell your story and accommodate your lifestyle. Whether you're an art collector needing 
                    gallery-worthy walls, a book lover requiring extensive shelving, or a family needing durable, kid-friendly surfaces, 
                    we design spaces that work for you. Open floor plans are expertly zoned using furniture placement, area rugs, and 
                    subtle dividers to create distinct areas for different activities. Smart home integration allows control of lighting, 
                    temperature, and entertainment with ease. Flexible layouts adapt to various occasions—intimate family evenings, 
                    lively dinner parties, or quiet solo moments—ensuring your living room truly lives up to its name.
                  </p>
                </div>
                <div className={`order-1 md:order-2 transition-all duration-700 ${livingRoomAnimation.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={livingRoomLuxury} alt="Living Room Interior Design" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Office Interiors Section */}
      <section ref={officeAnimation.ref} className="py-20 bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L2c+PC9zdmc+')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-700 ${officeAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-emerald-400 font-semibold tracking-widest uppercase mb-3 text-4xl">Office Interiors</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              Design Workspaces That Inspire <span className="bg-emerald-500/20 px-3 py-1 rounded-lg text-emerald-400">Productivity & Success</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              Transform your workplace into a hub of creativity, efficiency, and professionalism.
              We design office interiors that enhance productivity, reflect your brand identity, and create a lasting impression on clients and teams.
            </p>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              From modern corporate offices to creative studios, we deliver spaces that are functional, elegant, and future-ready.
            </p>
          </div>

          {/* Hero Image */}
          <div className={`mb-16 rounded-2xl overflow-hidden shadow-2xl transition-all duration-700 ${officeAnimation.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <div className="relative aspect-[21/9] overflow-hidden">
              <img src={officeHero} alt="Modern Office Interior" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2">Modern Workspaces, Timeless Impact</h3>
                <p className="text-gray-200 text-lg">Where innovation meets inspiring design</p>
              </div>
            </div>
          </div>

          {/* 3 Smaller Images */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
          { img: officeExecutive, title: "Executive Cabins", desc: "Premium and luxurious feel for leadership spaces" },
          { img: "/lovable-uploads/b6d7243c-b760-43cf-880e-db27a3f50748.jpg", title: "Meeting Rooms", desc: "Professional environments for impactful presentations" },
          { img: "/lovable-uploads/db365060-84dd-4fab-83c9-249c29610ad5.jpg", title: "Reception Areas", desc: "Stunning first impressions for visitors and clients" }].
          map((item, index) =>
          <Card key={index} className={`group overflow-hidden border-white/10 bg-white/5 backdrop-blur-sm hover:shadow-2xl hover:scale-[1.03] transition-all duration-500 ${officeAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${index * 150}ms` }}>
                <div className="aspect-square overflow-hidden">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <CardContent className="p-5">
                  <h4 className="font-bold text-lg text-white mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </CardContent>
              </Card>
          )}
          </div>

          {/* What We Offer + Why Choose Us */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:border-emerald-500/30 transition-all duration-500">
              <CardContent className="p-8 text-primary-foreground bg-teal-700">
                <h3 className="text-2xl font-bold text-white mb-6">What We Offer</h3>
                <ul className="space-y-4">
                  {[
                "Smart Workspace Planning",
                "Ergonomic Furniture Design",
                "Collaborative & Open Office Layouts",
                "Executive Cabins & Meeting Rooms",
                "Reception & Waiting Area Design",
                "Lighting & Acoustic Optimization"].
                map((item, i) =>
                <li key={i} className="flex items-center gap-3 text-gray-200">
                      <span className="text-emerald-400">✦</span> {item}
                    </li>
                )}
                </ul>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm border-white/10 hover:border-emerald-500/30 transition-all duration-500 bg-teal-700">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Why Choose Our Office Interiors?</h3>
                <ul className="space-y-4">
                  {[
                "Boost employee productivity",
                "Enhance brand image",
                "Optimize space utilization",
                "Create comfortable work environments",
                "Impress clients & visitors"].
                map((item, i) =>
                <li key={i} className="flex items-center gap-3 text-gray-200">
                      <span className="text-emerald-400">✔</span> {item}
                    </li>
                )}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Designed for Every Work Style */}
          <div className={`transition-all duration-700 ${officeAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-2xl font-bold text-white text-center mb-8">Designed for Every Work Style</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
            { title: "Corporate Offices", desc: "Professional & structured layouts" },
            { title: "Startup Spaces", desc: "Creative, flexible, and energetic" },
            { title: "Co-working Spaces", desc: "Collaborative and modern" },
            { title: "Executive Offices", desc: "Premium and luxurious feel" }].
            map((item, i) =>
            <Card key={i} className="border-emerald-500/20 hover:scale-105 transition-all duration-300 bg-card-foreground">
                  <CardContent className="p-6 text-center bg-card-foreground">
                    <h4 className="font-bold text-white mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
            )}
            </div>
          </div>
        </div>
      </section>

      {/* Co-working Interiors Section */}
      <section ref={coworkingAnimation.ref} className="py-20 bg-gradient-to-br from-orange-50 via-amber-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjIiIGZpbGw9InJnYmEoMjQ5LDExNSwyMiwwLjA4KSIvPjwvZz48L3N2Zz4=')] opacity-40"></div>
        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <div className={`text-center mb-16 transition-all duration-700 ${coworkingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-orange-500 font-semibold tracking-widest uppercase mb-3 text-4xl">Co-working Interiors</p>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">
              Design Spaces That Spark <span className="bg-orange-500/20 px-3 py-1 rounded-lg text-orange-600">Collaboration & Innovation</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Create dynamic work environments where ideas flow, teams connect, and productivity thrives.
              Our co-working interior designs are built to balance flexibility, comfort, and creativity — making every workspace inspiring and efficient.
            </p>
            <p className="text-muted-foreground/80 mt-4 max-w-2xl mx-auto">
              From open desks to private pods, we design spaces that adapt to modern work culture.
            </p>
          </div>

          {/* Hero Image */}
          <div className={`mb-16 transition-all duration-700 delay-200 ${coworkingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
              <img src={coworkingHero} alt="Modern co-working space interior" className="w-full h-[400px] md:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Inspire. Connect. Create.</h3>
                <p className="text-white/80">Where innovation meets inspiring design</p>
              </div>
            </div>
          </div>

          {/* Spaces Grid */}
          <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 transition-all duration-700 delay-300 ${coworkingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {[
              { image: coworkingBreakout, title: "Breakout Areas", desc: "Creative & colorful collaboration zones" },
              { image: coworkingPods, title: "Private Work Pods", desc: "Soundproof focus booths for deep work" },
              { image: coworkingLounge, title: "Lounge & Café", desc: "Cozy spaces to relax and recharge" },
              { image: coworkingMeeting, title: "Meeting Rooms", desc: "Professional spaces for impactful sessions" },
            ].map((space, i) => (
              <div key={i} className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                <img src={space.image} alt={space.title} className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h4 className="font-bold text-white text-lg mb-1">{space.title}</h4>
                  <p className="text-white/80 text-sm">{space.desc}</p>
                  <span className="inline-block mt-2 text-orange-400 text-sm font-semibold group-hover:translate-x-1 transition-transform">Explore Space →</span>
                </div>
              </div>
            ))}
          </div>

          {/* What We Offer & Why Choose Us */}
          <div className={`grid md:grid-cols-2 gap-8 mb-16 transition-all duration-700 delay-400 ${coworkingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <Card className="border-orange-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">What We Offer</h3>
                <ul className="space-y-3">
                  {[
                    "Hot Desk & Dedicated Desk Layouts",
                    "Soundproof Private Pods & Cabins",
                    "Collaborative Breakout Zones",
                    "Café-style Lounge Areas",
                    "Tech-enabled Meeting Rooms",
                    "Community Event Spaces",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <span className="text-orange-500 font-bold">✦</span> {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <Card className="border-blue-200 bg-white/80 backdrop-blur-sm shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6">Why Choose Our Co-working Design?</h3>
                <ul className="space-y-3">
                  {[
                    "Foster creativity & collaboration",
                    "Maximize space utilization",
                    "Attract diverse professionals",
                    "Create a vibrant community feel",
                    "Blend work & wellness seamlessly",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-muted-foreground">
                      <span className="text-blue-500 font-bold">✔</span> {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Designed for Modern Work Culture */}
          <div className={`transition-all duration-700 delay-500 ${coworkingAnimation.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h3 className="text-2xl font-bold text-foreground text-center mb-8">Designed for Modern Work Culture</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Startup Hubs", desc: "Energetic and creative layouts", color: "from-orange-400 to-amber-500" },
                { title: "Freelancer Spaces", desc: "Flexible and comfortable", color: "from-blue-400 to-cyan-500" },
                { title: "Shared Offices", desc: "Efficient and collaborative", color: "from-emerald-400 to-teal-500" },
                { title: "Premium Co-working", desc: "Stylish and high-end experience", color: "from-purple-400 to-pink-500" },
              ].map((item, i) => (
                <Card key={i} className="border-0 hover:scale-105 transition-all duration-300 overflow-hidden group cursor-pointer shadow-lg">
                  <CardContent className="p-0">
                    <div className={`bg-gradient-to-br ${item.color} p-6 text-center text-white`}>
                      <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                      <p className="text-white/90 text-sm">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            Ready to transform your home? Book a design consultation and get a personalized 3D interior plan for your space.”
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg" onClick={() => window.location.href = '/contact'}>
              Schedule a Visit
            </Button>
            
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default Interior;