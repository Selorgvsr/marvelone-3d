import { Award, Users, Lightbulb, Clock, Shield, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Award,
    title: "Award-Winning",
    description: "Recognized for excellence in sustainable and innovative architectural design across multiple prestigious industry awards."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our team of certified professionals brings decades of combined experience in architecture, engineering, and construction."
  },
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description: "We leverage cutting-edge technology and creative approaches to deliver unique, future-ready spaces."
  },
  {
    icon: Clock,
    title: "Timely Delivery",
    description: "Committed to meeting deadlines without compromising quality, ensuring your project is completed on schedule."
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Rigorous quality control processes and adherence to international standards guarantee superior results."
  },
  {
    icon: TrendingUp,
    title: "Sustainable Growth",
    description: "Our eco-friendly practices and sustainable building methods create value that lasts for generations."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gradient-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose Us
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We combine expertise, innovation, and dedication to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="group border-border/50 bg-card/80 backdrop-blur-sm hover:shadow-xl hover:scale-[1.03] hover:border-primary/30 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
