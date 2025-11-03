import { Card } from "@/components/ui/card";

interface ProjectCardProps {
  image: string;
  title: string;
  location?: string;
}

const ProjectCard = ({ image, title, location }: ProjectCardProps) => {
  return (
    <Card className="group overflow-hidden border-border/50 hover:shadow-2xl hover:scale-[1.03] transition-all duration-300 cursor-pointer">
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-primary-foreground translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h4 className="font-semibold text-lg">{title}</h4>
          {location && <p className="text-sm text-primary-foreground/80">{location}</p>}
        </div>
      </div>
    </Card>
  );
};

export default ProjectCard;
