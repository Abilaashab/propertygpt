import PropertyCard from "./PropertyCard";
import property1 from "../assets/property1.jpg";
import property2 from "../assets/property2.jpg";
import property3 from "../assets/property3.jpg";
import property4 from "../assets/property4.jpg";

const PropertyGrid = () => {
  const properties = [
    {
      id: 1,
      image: property1,
      name: "Shanti Residency",
      location: "Pune",
      price: "₹75L",
      details: "3BHK • 1250 sqft • Near Metro"
    },
    {
      id: 2,
      image: property2,
      name: "Lakshmi Enclave",
      location: "Bengaluru",
      price: "₹1.2Cr",
      details: "4BHK • 1800 sqft • Tech Hub"
    },
    {
      id: 3,
      image: property3,
      name: "Sunrise Towers",
      location: "Mumbai",
      price: "₹95L",
      details: "2BHK • 980 sqft • Sea View"
    },
    {
      id: 4,
      image: property4,
      name: "Green Valley",
      location: "Delhi NCR",
      price: "₹68L",
      details: "3BHK • 1150 sqft • Garden Facing"
    },
    {
      id: 5,
      image: property1,
      name: "Royal Heights",
      location: "Hyderabad",
      price: "₹85L",
      details: "3BHK • 1300 sqft • IT Corridor"
    },
    {
      id: 6,
      image: property2,
      name: "Paradise Homes",
      location: "Chennai",
      price: "₹70L",
      details: "2BHK • 1100 sqft • Beach Road"
    },
    {
      id: 7,
      image: property3,
      name: "Crystal Palace",
      location: "Kolkata",
      price: "₹45L",
      details: "3BHK • 1200 sqft • Central Location"
    },
    {
      id: 8,
      image: property4,
      name: "Dream Villa",
      location: "Jaipur",
      price: "₹55L",
      details: "4BHK • 1600 sqft • Heritage Area"
    }
  ];

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-3 sm:mb-4">
            Featured Properties
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
            Discover handpicked properties that match your preferences with our AI-powered recommendations
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {properties.map((property, index) => (
            <div key={property.id} style={{ animationDelay: `${index * 0.1}s` }}>
              <PropertyCard
                image={property.image}
                name={property.name}
                location={property.location}
                price={property.price}
                details={property.details}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyGrid;