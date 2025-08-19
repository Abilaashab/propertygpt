import { useState } from "react";
import { Send, Bot, TrendingUp, MapPin, Home, DollarSign, School, Car, Heart, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import property1 from "@/assets/property1.jpg";
import property2 from "@/assets/property2.jpg";
import property3 from "@/assets/property3.jpg";
import { Link } from "react-router-dom";

const AIMode = ({ onToggleAIMode }: { onToggleAIMode: () => void }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "ai",
      content: "Hi! I'm PropertyGPT, your intelligent real estate assistant. I can help you find the perfect property based on your preferences, budget, and lifestyle needs.",
      timestamp: "2:30 PM"
    }
  ]);

  const [currentQuery, setCurrentQuery] = useState("Show me 3BHK apartments under ₹80L near metro stations");
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const filterChips = [
    { label: "Pet Friendly", icon: Heart },
    { label: "Low Flood Risk", icon: TrendingUp },
    { label: "Near Schools", icon: School },
    { label: "Good Resale Value", icon: BarChart3 },
    { label: "Metro Access", icon: Car },
    { label: "IT Hub Proximity", icon: MapPin }
  ];

  // Suggested properties (shown initially)
  const suggestedProperties = [
    {
      id: 1,
      name: "Royal Gardens",
      price: "₹65L",
      location: "Koramangala, Bengaluru",
      bedrooms: 2,
      sqft: 1100,
      image: property1,
      highlights: ["Prime location", "Modern amenities", "Great connectivity"]
    },
    {
      id: 2,
      name: "Urban Heights",
      price: "₹85L",
      location: "Indiranagar, Bengaluru",
      bedrooms: 3,
      sqft: 1400,
      image: property2,
      highlights: ["Luxury finishes", "Rooftop garden", "Metro nearby"]
    },
    {
      id: 3,
      name: "Tech Valley Residency",
      price: "₹92L",
      location: "HSR Layout, Bengaluru",
      bedrooms: 3,
      sqft: 1350,
      image: property3,
      highlights: ["IT hub proximity", "Premium society", "Swimming pool"]
    }
  ];

  // Matching properties (shown after search)
  const matchingProperties = [
    {
      id: 4,
      name: "Lakshmi Enclave",
      price: "₹78L",
      location: "Whitefield, Bengaluru",
      bedrooms: 3,
      sqft: 1250,
      image: property1,
      highlights: ["Metro 800m", "Top schools nearby", "IT corridor"]
    },
    {
      id: 5,
      name: "Green Valley Apartments",
      price: "₹72L",
      location: "Electronic City, Bengaluru",
      bedrooms: 3,
      sqft: 1180,
      image: property2,
      highlights: ["Pet friendly", "Low flood risk", "Good resale"]
    },
    {
      id: 6,
      name: "Sunrise Heights",
      price: "₹79L",
      location: "Sarjapur Road, Bengaluru",
      bedrooms: 3,
      sqft: 1320,
      image: property3,
      highlights: ["Spacious", "Premium location", "Metro planned"]
    }
  ];

  const currentProperties = hasSearched ? matchingProperties : suggestedProperties;

  const handleSendMessage = () => {
    if (currentQuery.trim()) {
      const userMessage = {
        id: messages.length + 1,
        type: "user" as const,
        content: currentQuery,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages([...messages, userMessage]);
      setCurrentQuery("");
      setHasSearched(true);
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: messages.length + 2,
          type: "ai" as const,
          content: "Sure! Here are some properties that match your search",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-blue via-background to-pastel-green/20">
      {/* Header */}
      <header className="bg-header/95 backdrop-blur-sm border-b border-header/20 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-header-foreground text-xl font-bold">PropertyGPT</h1>
                <p className="text-header-foreground/70 text-sm">Your Real Estate Assistant</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 bg-header-foreground/10 rounded-lg px-3 py-2">
              <Bot className="w-4 h-4 text-secondary" />
              <span className="text-header-foreground text-sm font-medium">AI Mode</span>
              <Switch 
                checked={true}
                onCheckedChange={onToggleAIMode}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto h-[calc(100vh-12rem)]">
          {/* Chat Panel - Left Side */}
          <div className="flex flex-col">
            <Card className="flex-1 border-0 shadow-card-hover bg-card/95 backdrop-blur-sm flex flex-col">
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((message) => (
                  <div key={message.id} className="animate-fade-in">
                    <div className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                        message.type === "user" 
                          ? "bg-gradient-primary text-white rounded-br-md" 
                          : "bg-muted text-card-foreground rounded-bl-md"
                      }`}>
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.type === "user" ? "text-white/70" : "text-muted-foreground"
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                    
                    {/* Insight Card for AI messages */}
                    {message.type === "ai" && message.id > 1 && (
                      <div className="mt-3 ml-4">
                        <Card className="border border-secondary/20 bg-gradient-to-r from-pastel-blue/30 to-pastel-green/30 backdrop-blur-sm">
                          <CardContent className="p-3">
                            <div className="flex items-start space-x-2">
                              <TrendingUp className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                              <div className="text-xs">
                                <p className="font-medium text-secondary">Market Insight</p>
                                <p className="text-muted-foreground">Whitefield area shows +10% appreciation potential in 5 years due to upcoming metro expansion.</p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Smart Filter Chips */}
              <div className="px-6 py-3 border-t bg-muted/20">
                <p className="text-xs text-muted-foreground mb-2">Quick Filters:</p>
                <div className="flex flex-wrap gap-2">
                  {filterChips.map((filter) => {
                    const IconComponent = filter.icon;
                    const isActive = activeFilters.includes(filter.label);
                    return (
                      <Badge
                        key={filter.label}
                        variant={isActive ? "default" : "outline"}
                        className={`cursor-pointer transition-all duration-200 hover:scale-105 ${
                          isActive ? "bg-gradient-primary text-white" : "hover:bg-muted"
                        }`}
                        onClick={() => toggleFilter(filter.label)}
                      >
                        <IconComponent className="w-3 h-3 mr-1" />
                        {filter.label}
                      </Badge>
                    );
                  })}
                </div>
              </div>

              {/* Input Area */}
              <div className="p-4 border-t bg-muted/30">
                <div className="flex space-x-2">
                  <Input
                    value={currentQuery}
                    onChange={(e) => setCurrentQuery(e.target.value)}
                    placeholder="Ask me about properties, locations, market trends..."
                    className="flex-1 bg-card border-border"
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button 
                    onClick={handleSendMessage}
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    disabled={!currentQuery.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Property Results - Right Side */}
          <div className="flex flex-col">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-primary">
                {hasSearched ? "Matching Properties" : "Suggested Properties"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {hasSearched ? `Found ${currentProperties.length} properties based on your criteria` : `Here are ${currentProperties.length} properties you might like`}
              </p>
            </div>
            
            <div className="flex-1 overflow-y-auto space-y-4">
              {currentProperties.map((property) => (
                <Card key={property.id} className="border-0 shadow-card-hover bg-card/95 backdrop-blur-sm hover:scale-105 transition-all duration-300 group">
                  <CardContent className="p-4">
                    <div className="flex space-x-4">
                      <div className="relative">
                        <img
                          src={property.image}
                          alt={property.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="absolute top-1 left-1">
                          <Badge className="bg-secondary text-secondary-foreground text-xs">Premium</Badge>
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold text-primary group-hover:text-secondary transition-colors">
                            {property.name}
                          </h3>
                          <span className="text-lg font-bold text-secondary">{property.price}</span>
                        </div>
                        
                        <div className="flex items-center text-muted-foreground text-sm mb-2">
                          <MapPin className="w-3 h-3 mr-1" />
                          {property.location}
                        </div>
                        
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-2">
                          <span>{property.bedrooms} BHK</span>
                          <span>{property.sqft} sq ft</span>
                        </div>
                        
                        <div className="flex flex-wrap gap-1 mb-3">
                          {property.highlights.map((highlight, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {highlight}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="text-xs flex-1">
                            View VR Tour
                          </Button>
                          <Link to={`/assistant/${property.name.toLowerCase().replace(/\s+/g, '-')}`}>
                            <Button size="sm" variant="outline" className="text-xs">
                              Compare Loans
                            </Button>
                          </Link>
                          <Button size="sm" className="text-xs bg-gradient-primary">
                            <Heart className="w-3 h-3 mr-1" />
                            Save
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIMode;