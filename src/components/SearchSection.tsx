import { Search, MapPin, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const SearchSection = () => {
  return (
    <section className="bg-gradient-pastel py-8 sm:py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-3 sm:mb-4 animate-fade-in">
            Find Your Dream Home with AI
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 animate-fade-in">
            Smart property search powered by artificial intelligence
          </p>
          
          {/* Search Bar */}
          <div className="relative bg-card rounded-2xl shadow-card p-2 animate-scale-in">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
              <div className="flex items-center space-x-2 flex-1">
                <Search className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground ml-3 sm:ml-4" />
                <Input
                  placeholder="3BHK near park under ₹80L"
                  className="flex-1 border-none bg-transparent text-sm sm:text-base lg:text-lg placeholder:text-muted-foreground focus-visible:ring-0"
                />
              </div>
              <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300 px-4 sm:px-6 lg:px-8 w-full sm:w-auto">
                Search
              </Button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
            <Button variant="outline" size="sm" className="rounded-full text-xs sm:text-sm">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Mumbai
            </Button>
            <Button variant="outline" size="sm" className="rounded-full text-xs sm:text-sm">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Delhi NCR
            </Button>
            <Button variant="outline" size="sm" className="rounded-full text-xs sm:text-sm">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              Bengaluru
            </Button>
            <Button variant="outline" size="sm" className="rounded-full text-xs sm:text-sm">
              <Filter className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
              More Filters
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchSection;