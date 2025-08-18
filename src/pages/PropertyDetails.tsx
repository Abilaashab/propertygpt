import { ArrowLeft, Eye, Camera, Heart, Share2, MapPin, Car, Train, GraduationCap, Shield, Users, TrendingUp, Calculator, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import property2 from "@/assets/property2.jpg";

const PropertyDetails = () => {
  const neighborhoodData = [
    {
      icon: GraduationCap,
      title: "Schools",
      value: "3 within 2 km",
      description: "Top-rated schools nearby",
      color: "text-primary"
    },
    {
      icon: Train,
      title: "Metro",
      value: "8 min walk",
      description: "Easy connectivity",
      color: "text-secondary"
    },
    {
      icon: Shield,
      title: "Flood Risk",
      value: "Low",
      description: "Safe area rating",
      color: "text-secondary"
    },
    {
      icon: Users,
      title: "Community",
      value: "Family Friendly",
      description: "Great neighborhood vibe",
      color: "text-primary"
    }
  ];

  const loanOptions = [
    { bank: "Axis Bank(From Developer)",tenure:"20 years", emi: "₹41,200", rate: "8.5%", color: "bg-primary" },
    { bank: "HDFC Bank",tenure:"15 years", emi: "₹39,500", rate: "8.2%", color: "bg-secondary" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="bg-header border-b border-header/20 sticky top-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-header-foreground/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Search
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Hero Section */}
            <Card className="overflow-hidden border-0 shadow-card-hover bg-gradient-card">
              <div className="relative h-80 md:h-96">
                <img
                  src={property2}
                  alt="Lakshmi Enclave"
                  className="w-full h-full object-cover"
                />
                
                {/* Hero Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                
                {/* Hero Actions */}
                <div className="absolute top-4 right-4 flex space-x-2">
                  <Button size="sm" variant="secondary" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                    <Heart className="w-4 h-4 mr-2" />
                    Save
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                </div>

                {/* Action Buttons */}
                <div className="absolute bottom-4 right-4 space-x-2 flex">
                  <Link to="/neighborhood/lakshmi-enclave">
                    <Button variant="secondary" className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                      <MapPin className="w-4 h-4 mr-2" />
                      View Neighborhood Insights
                    </Button>
                  </Link>
                  <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
                    <Eye className="w-5 h-5 mr-2" />
                    View in VR/3D
                  </Button>
                </div>

                {/* Property Badge */}
                <div className="absolute bottom-4 left-4">
                  <span className="bg-secondary text-secondary-foreground px-3 py-2 rounded-full text-sm font-medium backdrop-blur-sm">
                    Premium Property
                  </span>
                </div>
              </div>
            </Card>

            {/* Property Title & Info */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  Lakshmi Enclave, Bengaluru
                </h1>
                <p className="text-2xl md:text-3xl font-bold text-secondary mb-4">₹78,00,000</p>
                <div className="flex items-center text-muted-foreground">
                  <MapPin className="w-4 h-4 mr-2" />
                  Whitefield, Bengaluru East
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Card className="p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-secondary">3</div>
                    <div className="text-sm text-muted-foreground">Bedrooms</div>
                  </CardContent>
                </Card>
                <Card className="p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-secondary">1250</div>
                    <div className="text-sm text-muted-foreground">Sq Ft</div>
                  </CardContent>
                </Card>
                <Card className="p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-secondary">2</div>
                    <div className="text-sm text-muted-foreground">Bathrooms</div>
                  </CardContent>
                </Card>
                <Card className="p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0">
                  <CardContent className="p-0">
                    <div className="text-2xl font-bold text-secondary">8 min</div>
                    <div className="text-sm text-muted-foreground">To Metro</div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Neighborhood Insights */}
            <Card className="border-0 shadow-card bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center">
                  <MapPin className="w-6 h-6 mr-2" />
                  Neighborhood Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {neighborhoodData.map((item, index) => (
                    <Card key={index} className="p-4 hover:shadow-card-hover transition-all duration-300 bg-pastel-blue/30 border-0 group">
                      <CardContent className="p-0">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-white rounded-lg group-hover:scale-110 transition-transform duration-300">
                            <item.icon className={`w-5 h-5 ${item.color}`} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-primary">{item.title}</h4>
                            <p className="text-lg font-bold text-card-foreground">{item.value}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Price Comparison */}
            <Card className="border-0 shadow-card bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2" />
                  Price Comparison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-card-foreground">This Property</span>
                        <span className="font-bold text-secondary">₹78L</span>
                      </div>
                      <Progress value={85} className="h-3" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-card-foreground">Area Average</span>
                        <span className="font-bold text-muted-foreground">₹82L</span>
                      </div>
                      <Progress value={90} className="h-3" />
                    </div>
                  </div>
                  <div className="bg-pastel-green/30 p-4 rounded-lg">
                    <p className="text-sm text-card-foreground">
                      <span className="font-semibold text-secondary">Great Deal!</span> This property is priced 5% below the area average, making it an excellent investment opportunity.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Quick Loan Comparison */}
              <Card className="border-0 shadow-card-hover bg-gradient-pastel">
                <CardHeader>
                  <CardTitle className="text-xl text-primary flex items-center">
                    <Calculator className="w-5 h-5 mr-2" />
                    Quick Loan Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {loanOptions.map((loan, index) => (
                    <Card key={index} className={`p-4 hover:scale-105 transition-all duration-300 cursor-pointer bg-gradient-card border-0 group`}>
                      <CardContent className="p-0">
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="font-semibold text-card-foreground">{loan.bank}</span>
                            <span className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded-full">{loan.rate}</span>
                          </div>
                          <div className="text-lg font-bold text-primary">{loan.emi}</div>
                          <div className="text-sm text-muted-foreground">Monthly EMI</div>
                          <div className="text-lg font-bold text-primary">{loan.tenure}</div>
                          <div className="text-sm text-muted-foreground">Tenure</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  
                  <Button className="w-full bg-gradient-primary hover:shadow-glow transition-all duration-300">
                    Compare All Banks
                  </Button>
                </CardContent>
              </Card>

              {/* Contact Agent */}
              <Card className="border-0 shadow-card bg-gradient-card">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full mx-auto flex items-center justify-center">
                    <span className="text-white font-bold text-xl">AR</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">Arjun Reddy</h3>
                    <p className="text-sm text-muted-foreground">Property Agent</p>
                  </div>
                  <div className="space-y-2">
                    <Link to="/assistant/lakshmi-enclave" className="block">
                      <Button className="w-full bg-gradient-primary hover:shadow-glow">
                        <MessageCircle className="w-4 h-4 mr-2" />
                        Ask PropertyGPT
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full">
                      Call Now
                    </Button>
                    <Button variant="outline" className="w-full">
                      Send Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;