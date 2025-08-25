import { Send, Bot, User, ArrowLeft, Home, MapPin, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Link } from "react-router-dom";
import { useState } from "react";
import property2 from "@/assets/property2.jpg";

const PropertyAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "ai",
      content: "Hello! I'm your PropertyGPT assistant. I can help you understand your property agreement, compare loan options, and answer any questions about your transaction. How can I assist you today?",
      timestamp: "2:30 PM"
    },
    {
      id: 2,
      type: "user",
      content: "Can you explain this agreement in simple terms?",
      timestamp: "2:32 PM"
    },
    {
      id: 3,
      type: "ai",
      content: "This agreement confirms ownership transfer, requires 10% advance, and no hidden maintenance fees. The key points are: 1) You'll get complete ownership after final payment, 2) ₹7.8L advance needed within 30 days, 3) Monthly maintenance of ₹2,500 includes water, security, and common area upkeep. Everything looks standard and buyer-friendly!",
      timestamp: "2:33 PM"
    },
    {
      id: 4,
      type: "user",
      content: "Which loan is better – Bank A or Developer Offer?",
      timestamp: "2:35 PM"
    },
    {
      id: 5,
      type: "ai",
      content: "Bank A: lower EMI (₹39,500), but higher processing fees. Developer Offer: slightly higher EMI, but 0 processing fee. Recommended if you plan short-term. For your ₹78L property, Bank A saves ₹24,000 over 20 years despite higher upfront costs. Choose Bank A for long-term ownership, Developer Offer if you might sell within 5 years.",
      timestamp: "2:36 PM"
    }
  ]);

  const [newMessage, setNewMessage] = useState("");

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const userMessage = {
        id: messages.length + 1,
        type: "user" as const,
        content: newMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages([...messages, userMessage]);
      setNewMessage("");
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: messages.length + 2,
          type: "ai" as const,
          content: "I understand your question. Let me analyze this for you and provide detailed insights based on current market conditions and your property specifics.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pastel-blue via-background to-pastel-green/20">
      {/* Header */}
      <header className="bg-header/95 backdrop-blur-sm border-b border-header/20 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link to="/property/lakshmi-enclave">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-header-foreground/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Property
              </Button>
            </Link>
            <div className="flex items-center space-x-2">
              <Bot className="w-6 h-6 text-secondary" />
              <h1 className="text-xl font-bold text-header-foreground">PropertyGPT Assistant</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-7xl mx-auto">
          {/* Property Snapshot - Left Side */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <div className="sticky top-20 sm:top-24">
              <Card className="border-0 shadow-card-hover bg-card/95 backdrop-blur-sm">
                <CardHeader className="p-3 sm:p-4 lg:p-6">
                  <CardTitle className="text-base sm:text-lg text-primary flex items-center">
                    <Home className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Property Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-3 sm:p-4 lg:p-6 pt-0 space-y-3 sm:space-y-4">
                  <div className="relative">
                    <img
                      src={property2}
                      alt="Lakshmi Enclave"
                      className="w-full h-24 sm:h-32 object-cover rounded-lg"
                    />
                    <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2">
                      <span className="bg-secondary text-secondary-foreground px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium">
                        Premium
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 sm:space-y-3">
                    <h3 className="font-bold text-lg sm:text-xl text-primary truncate">Lakshmi Enclave</h3>
                    <div className="flex items-center text-muted-foreground text-xs sm:text-sm">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0" />
                      <span className="truncate">Whitefield, Bengaluru</span>
                    </div>
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-secondary flex-shrink-0" />
                      <span className="text-lg sm:text-2xl font-bold text-secondary">₹78L</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-2 sm:pt-3 border-t">
                    <div className="text-center p-2 bg-pastel-blue/30 rounded-lg">
                      <div className="text-base sm:text-lg font-bold text-primary">3</div>
                      <div className="text-xs text-muted-foreground">Bedrooms</div>
                    </div>
                    <div className="text-center p-2 bg-pastel-green/30 rounded-lg">
                      <div className="text-base sm:text-lg font-bold text-primary">1250</div>
                      <div className="text-xs text-muted-foreground">Sq Ft</div>
                    </div>
                  </div>

                  <div className="space-y-1.5 sm:space-y-2 pt-2 sm:pt-3 border-t">
                    <div className="text-xs sm:text-sm">
                      <span className="font-medium">Loan Status:</span>
                      <span className="text-secondary ml-2">Pre-approved</span>
                    </div>
                    <div className="text-xs sm:text-sm">
                      <span className="font-medium">Document Status:</span>
                      <span className="text-secondary ml-2">Under Review</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Chat Interface - Right Side */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <Card className="border-0 shadow-card-hover bg-card/95 backdrop-blur-sm h-[500px] sm:h-[600px] flex flex-col">
              <CardHeader className="border-b bg-gradient-primary text-white rounded-t-lg p-3 sm:p-4 lg:p-6">
                <CardTitle className="flex items-center text-sm sm:text-base lg:text-lg">
                  <Bot className="w-5 h-5 sm:w-6 sm:h-6 mr-2" />
                  PropertyGPT Assistant
                  <span className="ml-auto text-xs sm:text-sm opacity-80">Online</span>
                </CardTitle>
              </CardHeader>

              {/* Messages Area */}
              <CardContent className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 space-y-3 sm:space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
                  >
                    <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className={message.type === "user" ? "bg-primary text-white" : "bg-secondary text-white"}>
                          {message.type === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className={`rounded-2xl px-4 py-3 ${
                        message.type === "user" 
                          ? "bg-primary text-white rounded-br-md" 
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
                  </div>
                ))}
              </CardContent>

              {/* Input Area */}
              <div className="border-t p-4 bg-muted/30">
                <div className="flex space-x-2">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Ask about agreements, loans, or any property questions..."
                    className="flex-1 bg-card border-border"
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  />
                  <Button 
                    onClick={handleSendMessage}
                    className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    disabled={!newMessage.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                
                {/* Quick Actions */}
                <div className="flex flex-wrap gap-2 mt-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => setNewMessage("Explain the payment timeline")}
                  >
                    Payment Timeline
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => setNewMessage("What are the hidden costs?")}
                  >
                    Hidden Costs
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => setNewMessage("Compare all loan options")}
                  >
                    Loan Comparison
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyAssistant;