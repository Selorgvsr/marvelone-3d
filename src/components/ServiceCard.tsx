import { Card, CardContent } from "@/components/ui/card";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
}

const ServiceCard = ({ title, description, image }: ServiceCardProps) => {
  return (
    <Card className="group relative overflow-hidden border border-primary/20 bg-card/40 backdrop-blur-xl hover:shadow-glow hover:scale-[1.03] transition-all duration-500 hover:border-primary/50 rounded-2xl before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/5 before:via-transparent before:to-accent/5 before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500">
      <div className="aspect-video overflow-hidden relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
      <CardContent className="p-6 relative z-10">
        <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary group-hover:shadow-glow transition-shadow duration-300" />
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed text-sm">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
