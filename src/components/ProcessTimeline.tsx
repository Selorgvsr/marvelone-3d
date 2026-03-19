import { CheckCircle2 } from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Consultation",
    description: "We begin with an in-depth consultation to understand your vision, requirements, and project goals."
  },
  {
    number: "02",
    title: "Design & Planning",
    description: "Our expert team develops comprehensive designs and detailed project plans tailored to your needs."
  },
  {
    number: "03",
    title: "Approval",
    description: "We handle all regulatory approvals and ensure compliance with local building codes and standards."
  },
  {
    number: "04",
    title: "Construction",
    description: "Our skilled professionals execute the project with precision, maintaining highest quality standards throughout."
  },
  {
    number: "05",
    title: "Handover",
    description: "We deliver the completed project on time, ensuring every detail meets your expectations and satisfaction."
  }
];

const ProcessTimeline = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0c1e47] to-[#1e3a8a]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Our Process
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            A streamlined approach that ensures excellence at every stage
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Connecting Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 hidden sm:block" />

          {processSteps.map((step, index) => (
            <div 
              key={index}
              className="relative mb-8 last:mb-0 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Content Card */}
                <div className="flex-1 bg-card/90 backdrop-blur-sm rounded-xl p-6 shadow-xl border border-border/50 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg">
                      {step.number}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2 text-foreground">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent shadow-glow border-4 border-[#0c1e47]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
