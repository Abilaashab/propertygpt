import { Brain, Map, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const FeaturesSection = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Search",
      description: "Our advanced AI understands your preferences and finds properties that perfectly match your needs and lifestyle.",
      color: "text-primary"
    },
    {
      icon: Map,
      title: "Neighborhood Insights",
      description: "Get detailed insights about schools, hospitals, transport, and amenities in any area before making a decision.",
      color: "text-secondary"
    },
    {
      icon: Eye,
      title: "VR Tours",
      description: "Take immersive virtual reality tours of properties from the comfort of your home before visiting.",
      color: "text-pastel-purple"
    }
  ];

  return (
    <section className="py-16 bg-gradient-pastel">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Why Choose NextGen Realty?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the future of real estate with our cutting-edge technology and personalized service
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center p-6 bg-card border-0 hover:shadow-card-hover transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center animate-float" style={{ animationDelay: `${index * 0.5}s` }}>
                  <feature.icon className={`w-8 h-8 ${feature.color} text-white`} />
                </div>
                <h3 className="text-xl font-bold text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;