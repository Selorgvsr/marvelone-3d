import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const TermsConditions = () => {
  const hero = useScrollAnimation();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-secondary via-background to-secondary/20">
        <div 
          ref={hero.ref}
          className={`container mx-auto px-4 text-center transition-all duration-1000 ${
            hero.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Terms and Conditions
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-6">
            Please read these terms carefully before using our website or engaging our construction services.
          </p>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Last Updated: January 15, 2025</p>
            <p>Effective Date: January 1, 2025</p>
          </div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-card rounded-lg shadow-sm p-8 md:p-12 space-y-8">
            
            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">1. Scope of Services</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our company provides comprehensive construction and technology integration services across 
                multiple specializations. By engaging our services, you acknowledge and agree to the following scopes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Residential and High-Rise Construction – Custom homes, apartment complexes, and commercial buildings</li>
                <li>Smart Interiors and modular design with IoT-enabled spaces, modular kitchens, and intelligent home systems</li>
                <li>Organic homes and wellness architecture – Biophilic design, natural materials, and health-focused environments</li>
                <li>Solar and sustainability solutions including innovative energy integration and green building certifications</li>
                <li>Safety and engineering systems like seismic design, fire safety, and advanced monitoring systems</li>
                <li>Technology integration services including IoT sensors, AI monitoring, and smart building automation</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">2. Intellectual Property</h2>
              <p className="text-muted-foreground leading-relaxed">
                All designs, architectural plans, proprietary construction methods, smart technology configurations, and innovative 
                solutions developed by our company remain our intellectual property. This includes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Proprietary designs and structural engineering solutions</li>
                <li>Proprietary sustainability systems and efficiency methodologies</li>
                <li>Custom technology configurations and automation frameworks</li>
                <li>Safety monitoring systems and predictive maintenance protocols</li>
                <li>Wellness architecture systems and biophilic design patterns</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Clients may not reverse-engineer, reproduce, distribute, or commercialize our 
                proprietary methods without explicit written consent. Third-party intellectual property integrated into projects 
                remains subject to respective licensing agreements.
              </p>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">3. Project Timelines and Delivery</h2>
              <p className="text-muted-foreground leading-relaxed">
                Project timelines are established through detailed planning and advanced technology integration. While we strive for 
                timelines, certain factors may influence delivery schedules including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Weather conditions and seasonal construction limitations</li>
                <li>Material availability and supply chain considerations</li>
                <li>Client-requested modifications and change orders</li>
                <li>Regulatory permissions and environmental clearances</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                We utilize AI-powered project management and IoT monitoring for real-time progress tracking, providing regular 
                updates through digital dashboards and client communication portals.
              </p>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">4. Safety and Compliance</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our approach to safety ensures stringent standards and regulatory compliance across all our construction and 
                technology integration projects. Our commitment includes compliance with:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>IS 1893 earthquake-resistant codes and seismic safety standards</li>
                <li>National Building Code (NBC) and RERA registration requirements</li>
                <li>OSHA workplace safety protocols and ISO 45001 certification protocols</li>
                <li>IGBC and GRIHA green building certification standards</li>
                <li>RERA pre-registration and regulatory compliance</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                We conduct continuous safety audits, implement predictive safety standards, 
                environmental impact assessments, and sustainability requirements, smart building compliance standards, 
                and IoT device security protocols. Data privacy and protection measures for all technology integrations.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">5. Sustainability and Solar Integration</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our sustainability practices extend beyond conventional energy integration and green building solutions. We facilitate access 
                to government incentives, certifications, and subject to eligibility criteria including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>PM-KUSUM and rooftop solar scheme incentives for residential installations</li>
                <li>State-level Renewable Energy Certificates (RECs) with financial support</li>
                <li>Green building certifications including IGBC Platinum and Gold ratings programs</li>
                <li>Important Notice: Government schemes eligibility, approval timelines, and benefit amounts are subject to thoroughly 
                government policies and may change without notice. Clients must obtain assistance but cannot guarantee approval or 
                disbursement timelines for government incentives or subsidy mechanisms unless with supporting and under risk 
                utility requirements.</li>
              </ul>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">6. Smart Technology Usage</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our smart technology integration includes IoT sensors, automation systems, and intelligent monitoring solutions. 
                These integrations are designed to enhance convenience and include:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Smart sensors for environmental monitoring, security, and energy management</li>
                <li>Intelligent lighting, HVAC control, and building management systems</li>
                <li>Real-time analytics dashboards and predictive maintenance alerts</li>
                <li>Third-party device compatibility limitations by manufacturer specifications</li>
                <li>Ongoing maintenance and software updates on client responsibility post-warranty</li>
                <li>System performance dependencies on internet connectivity and power supply reliability</li>
              </ul>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">7. Consultations & Customization</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our consultation and customization process ensures your project aligns with your vision while maintaining our quality 
                and safety standards. This includes our approach:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Initial inquiry with requirements assessment, site evaluation, and preliminary consultation</li>
                <li>Customized design process including architectural layouts, technology integration planning</li>
                <li>Client review milestones with design presentations, modification opportunities, and approval planning</li>
                <li>Execution and monitoring with real-time progress tracking and quality control</li>
                <li>Customization scope includes architectural design modifications, smart technology feature selection, sustainability 
                upgrades, material choices, and interior finishing elements within predefined guidelines, and material 
                and finish selections</li>
              </ul>
            </div>

            {/* Section 8 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">8. Payment Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                Payment terms are structured around project milestones to ensure transparency and align with construction 
                phases. Milestone-based payment schedule includes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Contract signing payment</li>
                <li>Foundation completion payment</li>
                <li>Structural completion</li>
                <li>Technology integration payment</li>
                <li>Final handover and possession</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                All payments include applicable GST and local taxes. Delays in payment may result in project suspension and 
                additional costs. Government scheme benefits and rebates are passed to clients upon receipt. Change orders 
                may modify total project cost and payment schedule. Warranty terms begin after final payment and project 
                handover completion.
              </p>
            </div>

            {/* Section 9 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">9. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our liability is limited to the contract value and excludes consequential damages, incidents, operational, or indirect 
                losses. We maintain comprehensive insurance coverage for construction activities and professional services. 
                Excluded liabilities include acts of nature, earthquakes, floods, government policy changes, third-party service 
                provider failures, technology device failures caused by unauthorized modifications.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Coverage includes construction defects during warranty, consequently quality issues, safety standard 
                compliance, technology integration failures, and professional service errors.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Warranty durations are subject to applicable laws and cannot exclude liability for gross negligence, willful 
                misconduct, or personal injury. Insurance claims and dispute resolution procedures are outlined in individual project 
                contracts.
              </p>
            </div>

            {/* Section 10 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">10. Amendments</h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms and Conditions to reflect changes in our services, technology 
                capabilities, or regulatory requirements. Updates will be posted on our website with appropriate notice periods. 
                Continued engagement with our services after amendments constitutes acceptance. Material changes affecting existing 
                contracts remain governed by terms at signing date. Continued service use constitutes acceptance of updates.
              </p>
            </div>

            {/* Section 11 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">11. Governing Law</h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms and Conditions are governed by the laws of India. Any disputes arising from our services or 
                agreements are subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Dispute resolution follows a structured approach: initial resolution through direct negotiation, mediation through 
                mutually agreed mediation, arbitration under Indian Arbitration and Conciliation Act, and court proceedings as final 
                recourse only after exhausting alternative resolution methods.
              </p>
            </div>

            {/* Section 12 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">12. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By engaging our services or using our website, you acknowledge that you have read, understood, and agree to 
                be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our 
                services or website.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                These terms constitute the entire agreement between you and our company regarding the subject matter herein and 
                supersede all prior agreements and understandings, whether written or oral, relating to such subject matter.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsConditions;