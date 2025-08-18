import { Heart, Share2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface PropertyCardProps {
  image: string;
  name: string;
  price: string;
  details: string;
  location: string;
}

const PropertyCard = ({ image, name, price, details, location }: PropertyCardProps) => {
  return (
    <Card className="group overflow-hidden hover:shadow-card-hover transition-all duration-300 animate-scale-in bg-gradient-card border-0">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 flex space-x-2">
          <Button size="sm" variant="secondary" className="w-8 h-8 p-0 rounded-full bg-secondary hover:bg-secondary/90">
            <Heart className="w-4 h-4 text-secondary-foreground" />
          </Button>
          <Button size="sm" variant="secondary" className="w-8 h-8 p-0 rounded-full bg-secondary hover:bg-secondary/90">
            <Share2 className="w-4 h-4 text-secondary-foreground" />
          </Button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded-full text-xs font-medium">
            Premium
          </span>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg text-card-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 mr-1" />
            {location}
          </div>
          <p className="text-2xl font-bold text-primary">{price}</p>
          <p className="text-muted-foreground text-sm">{details}</p>
        </div>
        
        <div className="mt-4 flex space-x-2">
          <Link to="/property/lakshmi-enclave" className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View Details
            </Button>
          </Link>
          <Button size="sm" className="flex-1 bg-gradient-primary hover:shadow-glow">
            Contact
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;