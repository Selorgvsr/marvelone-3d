import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, Calendar } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import consultationBg from "@/assets/consultation.jpg";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    projectType: "",
    budgetRange: "",
    timeline: "",
    projectDetails: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Scheduled!",
      description: "We'll contact you within 2 hours to schedule your consultation.",
    });
    setFormData({ 
      fullName: "", 
      email: "", 
      phone: "", 
      projectType: "",
      budgetRange: "",
      timeline: "",
      projectDetails: "" 
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={consultationBg} alt="Consultation office" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c1e47]/95 via-[#1e3a8a]/90 to-[#0c1e47]/95" />
        </div>

        <div className="relative z-10 container mx-auto px-4 py-20 text-center">
          <Button 
            variant="outline" 
            className="mb-8 bg-background/10 backdrop-blur-sm border-primary/30 text-primary-foreground hover:bg-background/20"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Let's Build Together
          </Button>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in">
            Get in Touch
          </h1>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 animate-slide-up bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Ready to Build Your Dream Space?
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto animate-scale-in">
            Connect with our expert team for personalized consultation. From concept to completion, we're here to bring your vision to life with precision and innovation.
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-b from-background via-background/95 to-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              
              {/* Left Column - Info */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                    Ready to Build Your Dream Project?
                  </h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    Schedule a free consultation with our expert team. We'll discuss your vision, timeline, and budget to create a personalized plan for your perfect project.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Call Us */}
                  <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 hover:border-emerald-500/40 transition-all hover:shadow-lg hover:shadow-emerald-500/10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg flex-shrink-0">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Call Us</p>
                      <p className="font-semibold text-foreground text-lg">+91 9444126444</p>
                      <p className="text-sm text-muted-foreground mt-1">Available 24/7 for emergencies</p>
                    </div>
                  </div>

                  {/* Email Us */}
                  <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-cyan-600/5 border border-cyan-500/20 hover:border-cyan-500/40 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg flex-shrink-0">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email Us</p>
                      <p className="font-semibold text-foreground text-lg">info@constructinnovate.com</p>
                      <p className="text-sm text-muted-foreground mt-1">Response within 2 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Form */}
              <div className="bg-card/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-border/50 p-8 lg:p-10 hover:shadow-emerald-500/10 transition-all">
                <div className="flex items-center gap-3 mb-8">
                  <Calendar className="w-6 h-6 text-emerald-500" />
                  <h4 className="text-2xl font-bold text-foreground">Schedule Your Free Consultation</h4>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name & Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="bg-background/50 border-border/50 focus:border-emerald-500 transition-colors h-12"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="bg-background/50 border-border/50 focus:border-emerald-500 transition-colors h-12"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone & Project Type */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 9444126444"
                        className="bg-background/50 border-border/50 focus:border-emerald-500 transition-colors h-12"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="projectType" className="block text-sm font-medium text-foreground mb-2">
                        Project Type *
                      </label>
                      <Select value={formData.projectType} onValueChange={(value) => handleSelectChange("projectType", value)} required>
                        <SelectTrigger className="bg-background/50 border-border/50 focus:border-emerald-500 h-12">
                          <SelectValue placeholder="Select project type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="residential">Residential</SelectItem>
                          <SelectItem value="midrise">Mid-rise</SelectItem>
                          <SelectItem value="highrise">High-rise</SelectItem>
                          <SelectItem value="interior">Interior Design</SelectItem>
                          <SelectItem value="organic">Organic Homes</SelectItem>
                          <SelectItem value="3d-printing">3D Printing</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Budget Range & Timeline */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="budgetRange" className="block text-sm font-medium text-foreground mb-2">
                        Budget Range
                      </label>
                      <Select value={formData.budgetRange} onValueChange={(value) => handleSelectChange("budgetRange", value)}>
                        <SelectTrigger className="bg-background/50 border-border/50 focus:border-emerald-500 h-12">
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-50l">Under ₹50 Lakhs</SelectItem>
                          <SelectItem value="50l-1cr">₹50 Lakhs - ₹1 Crore</SelectItem>
                          <SelectItem value="1cr-5cr">₹1 Crore - ₹5 Crores</SelectItem>
                          <SelectItem value="above-5cr">Above ₹5 Crores</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label htmlFor="timeline" className="block text-sm font-medium text-foreground mb-2">
                        Timeline
                      </label>
                      <Select value={formData.timeline} onValueChange={(value) => handleSelectChange("timeline", value)}>
                        <SelectTrigger className="bg-background/50 border-border/50 focus:border-emerald-500 h-12">
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="urgent">Urgent (1-3 months)</SelectItem>
                          <SelectItem value="short">Short-term (3-6 months)</SelectItem>
                          <SelectItem value="medium">Medium-term (6-12 months)</SelectItem>
                          <SelectItem value="long">Long-term (12+ months)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label htmlFor="projectDetails" className="block text-sm font-medium text-foreground mb-2">
                      Project Details
                    </label>
                    <Textarea
                      id="projectDetails"
                      name="projectDetails"
                      value={formData.projectDetails}
                      onChange={handleChange}
                      placeholder="Tell us about your project vision, requirements, location, and any specific details..."
                      rows={5}
                      className="bg-background/50 border-border/50 focus:border-emerald-500 transition-colors resize-none"
                      required
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    Schedule Free Consultation
                  </Button>

                  <div className="text-center pt-4 border-t border-border/30">
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                      We'll contact you within 2 hours to schedule your consultation.
                    </p>
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-1">
                      100% Free • No Obligation
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
