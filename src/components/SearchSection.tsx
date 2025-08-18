import { Search, MapPin, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SearchSection = () => {
  return (
    <section className="bg-gradient-pastel py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4 animate-fade-in">
            Find Your Dream Home with AI
          </h2>
          <p className="text-lg text-muted-foreground mb-8 animate-fade-in">
            Smart property search powered by artificial intelligence
          </p>
          
          {/* Search Bar */}
          <div className="relative bg-card rounded-2xl shadow-card p-2 animate-scale-in">
            <div className="flex items-center space-x-2">
              <Search className="w-5 h-5 text-muted-foreground ml-4" />
              <Input
                placeholder="Search: 3BHK near a park under ₹80L with good schools"
                className="flex-1 border-none bg-transparent text-lg placeholder:text-muted-foreground focus-visible:ring-0"
              />
              <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300 px-8">
                Search
              </Button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button variant="outline" size="sm" className="rounded-full">
              <MapPin className="w-4 h-4 mr-2" />
              Mumbai
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              <MapPin className="w-4 h-4 mr-2" />
              Delhi NCR
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              <MapPin className="w-4 h-4 mr-2" />
              Bengaluru
            </Button>
            <Button variant="outline" size="sm" className="rounded-full">
              <Filter className="w-4 h-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;