import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  Truck, 
  Sparkles, 
  FileText, 
  CreditCard, 
  Palette, 
  Home,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    id: "movers",
    title: "Book Movers",
    icon: Truck,
    description: "Professional moving services to help you relocate smoothly.",
    color: "bg-pastel-blue"
  },
  {
    id: "cleaning",
    title: "Hire Cleaning Services",
    icon: Sparkles,
    description: "Deep cleaning and maintenance services for your new home.",
    color: "bg-pastel-green"
  },
  {
    id: "tax",
    title: "Pay Property Tax",
    icon: FileText,
    description: "Easy property tax payment and documentation services.",
    color: "bg-pastel-purple"
  },
  {
    id: "loan",
    title: "Loan Transfer Options",
    icon: CreditCard,
    description: "Explore home loan transfer and refinancing options.",
    color: "bg-secondary-light"
  },
  {
    id: "interior",
    title: "Interior Design",
    icon: Palette,
    description: "Transform your space with professional interior design.",
    color: "bg-primary-glow"
  },
  {
    id: "resale",
    title: "List for Rent/Resale",
    icon: Home,
    description: "List your property for rent or resale with our platform.",
    color: "bg-accent"
  }
];

const HomeHub = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-header text-header-foreground py-6 px-4">
        <div className="container mx-auto">
          <div className="flex items-center gap-4 mb-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-white/10">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Properties
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold mb-2">Welcome to Your Home Hub</h1>
          <p className="text-lg opacity-90">Lakshmi Enclave, Bengaluru</p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Dialog key={service.id}>
                <DialogTrigger asChild>
                  <Card className="group cursor-pointer transition-all duration-300 hover:shadow-card-hover hover:scale-105 bg-gradient-card border-0">
                    <CardContent className="p-8 text-center">
                      <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <div className={`${service.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="h-8 w-8 text-primary" />
                      </div>
                      </div>
                      <h3 className="text-lg font-semibold text-card-foreground mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3">
                      <div className={`${service.color} w-10 h-10 rounded-full flex items-center justify-center`}>
                        <IconComponent className="h-5 w-5 text-primary" />
                      </div>
                      {service.title}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="py-6">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-pastel rounded-full flex items-center justify-center mx-auto">
                        <Sparkles className="h-8 w-8 text-primary animate-pulse" />
                      </div>
                      <h4 className="text-lg font-medium text-card-foreground">
                        Service booking coming soon!
                      </h4>
                      <p className="text-muted-foreground">
                        We're working hard to bring you the best {service.title.toLowerCase()} experience. 
                        Stay tuned for updates!
                      </p>
                      <Button className="mt-4" onClick={() => setSelectedService(service.id)}>
                        Get Notified
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="text-center mb-8">
          <Card className="bg-gradient-pastel border-0 max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-primary mb-4">
                Your Journey Continues
              </h2>
              <p className="text-muted-foreground mb-6">
                From moving in to making it truly yours, we're here to support every step of your homeownership journey.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="outline" className="bg-white/50">
                  Schedule Consultation
                </Button>
                <Button variant="outline" className="bg-white/50">
                  View Resources
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <footer className="text-center py-8">
          <p className="text-lg text-muted-foreground">
            We're with you beyond the purchase ✨
          </p>
        </footer>
      </main>
    </div>
  );
};

export default HomeHub;