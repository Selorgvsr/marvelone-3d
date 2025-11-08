import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const PrivacyPolicy = () => {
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
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-6">
            Your privacy matters. Here's how we collect, use, and protect your personal information.
          </p>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>Last Updated: January 15, 2025</p>
            <p>Effective Date: January 1, 2025</p>
          </div>
        </div>
      </section>

      {/* Privacy Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-card rounded-lg shadow-sm p-8 md:p-12 space-y-8">
            
            {/* Section 1 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">1. Information We Collect</h2>
              <p className="text-muted-foreground leading-relaxed">
                We collect information necessary to deliver exceptional construction and smart technology solutions. Our data 
                collection is transparent, purposeful, and aligned with providing personalized services for your residential, 
                commercial, or sustainable building projects. This includes:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Personal information including name, email address, phone number, and contact preferences</li>
                <li>Project-related data including site details, project requirements, and customization requests</li>
                <li>Technical information such as IoT device logs, smart system configurations, and performance metrics</li>
                <li>Smart technology preferences including IoT device selections, automation settings, and integration requirements</li>
                <li>Financial information including invoicing details, project updates, and support interactions</li>
                <li>Communication records including consultation notes, project updates, and billing information</li>
              </ul>
            </div>

            {/* Section 2 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">2. How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use your information to customize designs, recommend smart technology solutions, and deliver construction 
                excellence tailored to your wellness and sustainability goals.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Personalizing design recommendations based on style preference and requirements</li>
                <li>Coordinating project management including progress updates and timeline communication</li>
                <li>Integrating smart home integration and IoT device configuration</li>
                <li>Processing payments and managing invoices for seamless financial transparency</li>
                <li>Providing technical support for smart building systems and maintenance</li>
                <li>Managing our services through analytics and performance optimization</li>
                <li>Assisting with government incentive applications for sustainability and energy reduction</li>
                <li>Ensuring compliance with safety standards and regulatory requirements</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">3. Data Protection and Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We employ enterprise-grade security measures to protect your personal information and project data. Our security 
                infrastructure is designed and updated to maintain the highest standards of data protection.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>256-bit SSL encryption for all data transmission and secure communication channels</li>
                <li>ISO 27001 certified cloud infrastructure with multi-layer security protocols</li>
                <li>Access control systems with role-based permissions and authentication workflows</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Automated backup programs on data protection and privacy best practices</li>
                <li>Incident response protocols and data breach notification procedures</li>
                <li>Compliance with GDPR, CCPA, and Indian data protection regulations</li>
                <li>Secure data centers with encrypted data storage and disaster recovery plans</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">4. Third-Party Services and Partners</h2>
              <p className="text-muted-foreground leading-relaxed">
                We partner with trusted third-party services to enhance our construction and technology offerings. These 
                partnerships enable us to provide comprehensive smart home solutions, solar energy systems, and 
                sustainable wellness technologies.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Renewable energy suppliers and energy monitoring system providers</li>
                <li>Certified smart home device manufacturers and automation platform partners</li>
                <li>Payment gateways for secure transactions and AR/VR design previews</li>
                <li>Software vendors for construction planning and project management tools</li>
                <li>Cloud hosting services with international security certifications</li>
                <li>Analytics providers for website performance monitoring and client experience optimization</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                All third-party collaborations are vetted for data security compliance according to our privacy standards. We regularly 
                audit these partnerships to ensure compliance with data protection requirements.
              </p>
            </div>

            {/* Section 5 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">5. Cookies and Tracking Technologies</h2>
              <p className="text-muted-foreground leading-relaxed">
                We use cookies and similar tracking technologies to enhance your browsing experience, analyze website 
                performance, and deliver relevant content and personalized recommendations.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Essential cookies required for website functionality, security, and user authentication</li>
                <li>Analytics cookies to understand website usage patterns and improve user experience</li>
                <li>Performance cookies for load optimization and speed enhancement</li>
                <li>Marketing cookies for personalized content and relevant project recommendations</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                You can manage your cookie preferences through your browser settings. Please note that 
                website functionality and personalization features. We provide clear options for cookie consent and 
                preference management for all visitors.
              </p>
            </div>

            {/* Section 6 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">6. Your Privacy Rights</h2>
              <p className="text-muted-foreground leading-relaxed">
                We respect your fundamental rights regarding your personal data. We are committed to honoring these rights and 
                providing transparent mechanisms to exercise control over your information.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Access and view all personal data we hold about you and your projects</li>
                <li>Request correction to update your personal information and project preferences anytime</li>
                <li>Withdraw consent for data collection, processing, or marketing communications</li>
                <li>Opt out of communications and withdraw consent for data processing</li>
                <li>Data portability to receive your information in a machine-readable format</li>
                <li>Object to data processing based on legitimate interest grounds</li>
                <li>Request restriction of data processing under specific circumstances</li>
                <li>File complaints with data protection authorities if concerns arise</li>
              </ul>
            </div>

            {/* Section 7 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">7. Data Retention and Deletion</h2>
              <p className="text-muted-foreground leading-relaxed">
                We retain your information only as long as necessary to fulfill the purposes for which it was 
                collected, comply with legal obligations, and resolve disputes.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Active project data for the duration of construction and warranty periods</li>
                <li>Financial records for tax and accounting compliance as per statutory requirements</li>
                <li>Communication logs preserved for quality assurance and dispute resolution</li>
                <li>Marketing data subject to consent withdrawal and opt-out requests</li>
                <li>Inactive account data removed after extended periods of non-engagement</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Upon request, we will delete your personal information unless retention is required by law, for legitimate business 
                purposes, or to protect legal rights.
              </p>
            </div>

            {/* Section 8 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">8. International Data Transfers</h2>
              <p className="text-muted-foreground leading-relaxed">
                Your information may be transferred to and processed in countries other than your country of residence. We 
                ensure appropriate safeguards are in place for international transfers.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Standard contractual clauses approved by data protection authorities</li>
                <li>International transfers limited to essential business operations and partner services</li>
                <li>Adequate protection measures including standard contractual clauses</li>
                <li>Compliance with applicable cross-border data transfer regulations</li>
                <li>Regular assessment of international data protection and security standards</li>
              </ul>
            </div>

            {/* Section 9 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">9. Children's Privacy</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our services are designed for adults and businesses. We do not knowingly collect personal information from 
                children under the age of 18 without verifiable parental consent.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                If we become aware that we have collected personal information from a child under 18, we will take immediate 
                steps to delete such information. Parents or guardians who believe that their child has provided personal information 
                should contact us immediately.
              </p>
            </div>

            {/* Section 10 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">10. Updates to This Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We periodically review and update this Privacy Policy to reflect changes in our services, technology capabilities, 
                regulatory requirements, or industry practices. We are committed to maintaining transparency about how we handle your personal 
                information through clear and accessible documentation.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                <li>Material changes require thirty-day advance notice via email and website notifications</li>
                <li>Minor technical corrections and clarifications take effect immediately upon posting</li>
                <li>Previous versions and archives are available upon request for reference</li>
                <li>Continued use of our services constitutes acceptance of policy updates</li>
                <li>We may notify users directly via email for significant policy changes</li>
              </ul>
            </div>

            {/* Section 11 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">11. Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed">
                For privacy-related questions, data requests, or concerns about how we handle your information, please contact 
                us through the following channels. If preferred:
              </p>
              <div className="bg-secondary/10 p-6 rounded-lg space-y-2 text-muted-foreground">
                <p><strong className="text-foreground">📧 Email:</strong> privacy@marvelone3d.com</p>
                <p><strong className="text-foreground">📞 Phone:</strong> +91 8447144251 (Monday–Friday, 9 AM – 6 PM IST)</p>
                <p><strong className="text-foreground">🏢 Mail:</strong> marvelone3d, Cosmos Ltd., Mumbai, Maharashtra, India</p>
              </div>
              <p className="text-muted-foreground leading-relaxed mt-3">
                We respond to all privacy requests within 30 days and may require identity verification for security purposes. 
                For urgent privacy concerns, please use both phone and email for immediate assistance.
              </p>
            </div>

            {/* Section 12 */}
            <div className="space-y-3">
              <h2 className="text-2xl font-bold text-foreground">12. Acceptance and Compliance</h2>
              <p className="text-muted-foreground leading-relaxed">
                By using our website or engaging our services, you acknowledge that you have read, understood, and agree to 
                this Privacy Policy. Your continued use of our services following any changes constitutes acceptance of those 
                changes. If you have concerns in conjunction with our Terms and Conditions and other legal agreements. If you do 
                not agree with any aspect of this Privacy Policy, please discontinue use of our services and contact us to discuss your 
                options.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;