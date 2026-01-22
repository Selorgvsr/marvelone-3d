import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ContactForm = () => {
  const navigate = useNavigate();

  return (
    <section className="py-20 bg-gradient-to-b from-[#0c1e47] to-[#1e3a8a]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Get Started Today
            </h2>
            <p className="text-primary-foreground/80">
              Ready to build your next project? Book an engineering consultation now.
            </p>
          </div>

          <div className="bg-card/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-border/30">
            <div className="text-center">
              <Button
                onClick={() => navigate("/contact")}
                variant="hero"
                size="lg"
                className="px-12 bg-teal-600 hover:bg-teal-500"
              >
                Contact Us
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 pt-8 border-t border-border/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-md bg-destructive">
                  <Phone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call us</p>
                  <p className="font-semibold text-foreground">+91 9444126240</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center shadow-md bg-destructive">
                  <Mail className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email us</p>
                  <p className="font-semibold text-foreground">shekar@marvelone3d.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;