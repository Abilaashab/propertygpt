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
    <Card className="group overflow-hidden hover:shadow-card-hover transition-all duration-300 animate-scale-in bg-gradient-card border-0 touch-manipulation">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 sm:top-3 right-2 sm:right-3 flex space-x-1 sm:space-x-2">
          <Button size="sm" variant="secondary" className="w-7 h-7 sm:w-8 sm:h-8 p-0 rounded-full bg-secondary hover:bg-secondary/90 touch-manipulation">
            <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-foreground" />
          </Button>
          <Button size="sm" variant="secondary" className="w-7 h-7 sm:w-8 sm:h-8 p-0 rounded-full bg-secondary hover:bg-secondary/90 touch-manipulation">
            <Share2 className="w-3 h-3 sm:w-4 sm:h-4 text-secondary-foreground" />
          </Button>
        </div>
        <div className="absolute bottom-2 sm:bottom-3 left-2 sm:left-3">
          <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded-full text-xs font-medium">
            Premium
          </span>
        </div>
      </div>
      
      <CardContent className="p-3 sm:p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-base sm:text-lg text-card-foreground group-hover:text-primary transition-colors line-clamp-1">
            {name}
          </h3>
          <div className="flex items-center text-muted-foreground text-xs sm:text-sm">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
            <span className="truncate">{location}</span>
          </div>
          <p className="text-xl sm:text-2xl font-bold text-primary">{price}</p>
          <p className="text-muted-foreground text-xs sm:text-sm line-clamp-1">{details}</p>
        </div>
        
        <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
          <Link to="/property/lakshmi-enclave" className="flex-1">
            <Button variant="outline" size="sm" className="w-full text-xs sm:text-sm h-8 sm:h-9 touch-manipulation">
              View Details
            </Button>
          </Link>
          <Button size="sm" className="flex-1 bg-gradient-primary hover:shadow-glow text-xs sm:text-sm h-8 sm:h-9 touch-manipulation">
            Contact
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;