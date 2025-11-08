import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Shield, Flame, Radar, HardHat, Eye, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

import safetyHero from "@/assets/safety-hero.jpg";
import fireProtection from "@/assets/fire-protection.jpg";
import smartPPE from "@/assets/smart-ppe.jpg";
import droneSurveillance from "@/assets/drone-surveillance.jpg";
import vrTraining from "@/assets/vr-training.jpg";
import digitalTwin from "@/assets/digital-twin-safety.jpg";

const Safety = () => {
  const hero = useScrollAnimation();
  const fireSection = useScrollAnimation();
  const smartSection = useScrollAnimation();
  const digitalSection = useScrollAnimation();
  const ctaSection = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section 
        ref={hero.ref}
        className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(10, 22, 40, 0.85), rgba(10, 22, 40, 0.85)), url(${safetyHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className={`container mx-auto px-4 text-center transition-all duration-1000 ${hero.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block bg-primary/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6 border border-primary/30">
            <p className="text-primary text-sm font-semibold tracking-wide">Safety Excellence Since 2010</p>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="text-white">Safety in Construction:</span><br />
            <span className="text-primary">Built to Protect</span>,<br />
            <span className="text-blue-400">Engineered to Endure</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            Our commitment to safety goes beyond compliance — it's embedded in every aspect of our construction process. We implement earthquake-resistant structures, smart detection systems, and predictive monitoring tools that ensure both worker and structural safety. From design to delivery, every step is engineered to protect lives and enhance the longevity of our projects.
          </p>
        </div>
      </section>

      {/* Advanced Fire Protection Section */}
      <section ref={fireSection.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-1000 ${fireSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4">
              <p className="text-primary text-sm font-semibold">FIRE SAFETY</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-primary">Advanced Fire Protection</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Our state-of-the-art fire protection systems combine AI-driven monitoring with intelligent suppression technologies to prevent and control hazards effectively. With smart sensors, flame-resistant materials, and automated response mechanisms, we ensure maximum safety across all building zones. These advanced systems are designed to protect people, assets, and infrastructure 24/7.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className={`rounded-xl overflow-hidden shadow-lg transition-all duration-1000 delay-100 ${fireSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <img src={fireProtection} alt="Fire Protection Systems" className="w-full h-64 object-cover" />
            </div>
            <div className={`rounded-xl overflow-hidden shadow-lg transition-all duration-1000 delay-200 ${fireSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <img src={fireProtection} alt="Smart Suppression" className="w-full h-64 object-cover" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Flame,
                title: "Advanced Fire Detection",
                description: "Early-warning detection powered by AI and thermal imaging identifies potential fire risks before escalation. Smoke and heat pattern analysis ensure faster, data-driven response times for maximum prevention efficiency.",
                delay: 300
              },
              {
                icon: Shield,
                title: "Smart Suppression Systems",
                description: "Water-mist and foam-based suppression networks are designed to cover large construction zones instantly. Smart valve control ensures precise activation and efficient fire control with minimal water waste.",
                delay: 400
              },
              {
                icon: HardHat,
                title: "Fire-Resistant Materials",
                description: "All key components utilize fire-retardant coatings and intumescent paints that expand to protect steel structures. These sustainable materials ensure safety without compromising architectural integrity.",
                delay: 500
              },
              {
                icon: Eye,
                title: "AR Evacuation Guidance",
                description: "Augmented Reality overlays guide occupants safely through evacuation routes during emergencies. These systems provide real-time directional cues, reducing panic and improving safety compliance.",
                delay: 600
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg transition-all duration-1000`}
                style={{ 
                  transitionDelay: `${item.delay}ms`,
                  opacity: fireSection.isVisible ? 1 : 0,
                  transform: fireSection.isVisible ? 'translateY(0)' : 'translateY(20px)'
                }}
              >
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Safety Innovation Section */}
      <section 
        ref={smartSection.ref}
        className="py-20 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(10, 22, 40, 0.95), rgba(5, 11, 22, 0.95))'
        }}
      >
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-1000 ${smartSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block bg-primary/20 backdrop-blur-sm px-4 py-2 rounded-full mb-4 border border-primary/30">
              <p className="text-primary text-sm font-semibold">INNOVATION</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-primary">Smart Safety </span>
              <span className="text-blue-400">Innovation</span>
            </h2>
            <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto leading-relaxed">
              We integrate cutting-edge safety innovations to monitor construction sites in real-time. From biometric-enabled PPE to drone surveillance and VR-based safety training, our systems redefine how site safety is managed. Every innovation is designed to reduce risks, improve situational awareness, and protect both human and structural assets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: smartPPE,
                icon: HardHat,
                title: "Smart PPE Technology",
                description: "Biometric-enabled helmets and vests track vital signs, fatigue, and worker location, ensuring immediate response to safety alerts.",
                delay: 100
              },
              {
                image: droneSurveillance,
                icon: Radar,
                title: "Drone Site Surveillance",
                description: "AI-driven drones continuously map and monitor active zones, providing aerial insights into hazardous conditions for timely intervention.",
                delay: 200
              },
              {
                image: vrTraining,
                icon: Eye,
                title: "VR Safety Training",
                description: "Immersive VR training modules replicate real emergency conditions, helping workers respond quickly and efficiently under pressure.",
                delay: 300
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`bg-background/10 backdrop-blur-sm rounded-xl overflow-hidden border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-xl`}
                style={{ 
                  transitionDelay: `${item.delay}ms`,
                  opacity: smartSection.isVisible ? 1 : 0,
                  transform: smartSection.isVisible ? 'translateY(0)' : 'translateY(20px)'
                }}
              >
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <item.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                  <p className="text-primary-foreground/70 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Digital Twin Safety Systems Section */}
      <section ref={digitalSection.ref} className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-16 transition-all duration-1000 ${digitalSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block bg-primary/10 px-4 py-2 rounded-full mb-4">
              <p className="text-primary text-sm font-semibold">DIGITAL TECHNOLOGY</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-blue-400">Digital Twin </span>
              <span className="text-primary">Safety Systems</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
              Our Digital Twin platform provides a real-time virtual replica of every construction site, powered by IoT and AI analytics. It continuously tracks sensor data to detect environmental changes, stress points, and equipment health. By merging predictive analytics with physical modeling, we prevent issues before they arise and ensure proactive risk management.
            </p>
          </div>

          <div className={`mb-12 rounded-xl overflow-hidden shadow-2xl transition-all duration-1000 delay-100 ${digitalSection.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
            <img src={digitalTwin} alt="Digital Twin Dashboard" className="w-full h-96 object-cover" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Activity,
                title: "IoT Sensor Networks",
                description: "Integrated IoT sensors monitor air quality, vibration, and temperature, providing precise safety metrics and automated alerts.",
                metric: "98.7%",
                metricLabel: "System Uptime",
                delay: 200
              },
              {
                icon: Shield,
                title: "AI Analytics Engine",
                description: "AI algorithms analyze data trends, predict failures, and recommend corrective actions before they escalate into safety threats.",
                metric: "2.3s",
                metricLabel: "Response Time",
                delay: 300
              },
              {
                icon: Flame,
                title: "Emergency Response",
                description: "Instant alerts and automated emergency protocols ensure immediate action during critical events to minimize impact.",
                metric: "24/7",
                metricLabel: "Monitoring",
                delay: 400
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`bg-card p-8 rounded-xl border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg text-center`}
                style={{ 
                  transitionDelay: `${item.delay}ms`,
                  opacity: digitalSection.isVisible ? 1 : 0,
                  transform: digitalSection.isVisible ? 'translateY(0)' : 'translateY(20px)'
                }}
              >
                <item.icon className="w-12 h-12 text-primary mb-4 mx-auto" />
                <div className="mb-4">
                  <div className="text-4xl font-bold text-primary mb-1">{item.metric}</div>
                  <div className="text-sm text-muted-foreground">{item.metricLabel}</div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-foreground">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section 
        ref={ctaSection.ref}
        className="py-24 relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(10, 22, 40, 0.95), rgba(5, 11, 22, 0.98))'
        }}
      >
        <div className={`container mx-auto px-4 text-center transition-all duration-1000 ${ctaSection.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-block bg-primary/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6 border border-primary/30">
            <p className="text-primary text-sm font-semibold tracking-wide">START YOUR SAFETY JOURNEY</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-white">Let's Secure Your</span><br />
            <span className="text-primary">Construction Future</span>
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
            Safety is not just our priority — it's our promise. Partner with our team of safety engineers and technology experts to ensure your next project sets new industry standards for resilience and reliability. Let's build the future of construction where innovation meets protection, and every structure stands as a symbol of security.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300">
              Schedule Safety Assessment
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Safety;
