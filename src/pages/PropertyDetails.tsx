import { ArrowLeft, ArrowRight, Eye, Camera, Heart, Share2, MapPin, Car, Train, GraduationCap, Shield, Users, TrendingUp, Calculator, MessageCircle, Youtube, Twitter, Instagram, ChevronDown, ChevronUp, CheckCircle, HelpCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Link } from "react-router-dom";
import property2 from "@/assets/property2.jpg";
import { useState } from "react";

const PropertyDetails = () => {
  const [isQuestionsOpen, setIsQuestionsOpen] = useState(false);

  const builderQuestions = [
    "What is the total maintenance charge per month and does it increase yearly?",
    "Are there any pending legal clearances or approvals for this project?",
    "Since it was built in 2018, have there been any structural renovations or repairs?",
    "Is there a dedicated water supply (borewell or BWSSB), and how is the summer water situation?",
    "Are power backup and lift facilities included in this property?",
    "What are the parking arrangements (reserved parking or shared)?",
    "Are there any society rules or restrictions (pets, rentals, etc.)?",
    "Has the area experienced any flooding or drainage issues in the last 5 years?",
    "Are there any upcoming infrastructure projects nearby (metro extension, road widening)?",
    "Is the price negotiable, and are there any hidden charges (registration, GST, etc.)?"
  ];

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

  const socialMediaPosts = [
    {
      id: 1,
      platform: 'YouTube',
      icon: <Youtube className="w-5 h-5 text-red-600" />,
      title: 'Best Areas to Live in Bengaluru – Whitefield Review',
      content: 'Whitefield has transformed into a premium residential area with excellent infrastructure and connectivity.',
      author: 'Bengaluru Living',
      date: '2 weeks ago',
      stats: '1.2K views',
      image: '/youtube_thumbnail.jpeg',
      url: 'https://youtube.com/whitefield-review',
    },
    {
      id: 2,
      platform: 'Reddit',
      icon: <div className="w-5 h-5 flex items-center justify-center bg-orange-500 text-white rounded">R</div>,
      title: 'Anyone living in Whitefield? Commute experience?',
      content: 'I\'ve been living in Whitefield for 2 years now. The metro has made commuting much better, but traffic can still be heavy during peak hours.',
      author: 'u/whitefield_resident',
      date: '1 month ago',
      stats: '231 upvotes',
      image: '/reddit_thumbnail.jpeg',
      url: 'https://reddit.com/whitefield-commute',
    },
    {
      id: 3,
      platform: 'Twitter',
      icon: <Twitter className="w-5 h-5 text-blue-400" />,
      title: '',
      content: 'Property prices in Whitefield are booming! 🚀 #BangaloreRealEstate',
      author: '@RealEstateGuru',
      date: '3 days ago',
      stats: '45 retweets',
      image: '/twitter_thumbnail.jpeg',
      url: 'https://twitter.com/realestateguru/status/12345',
    },
    {
      id: 4,
      platform: 'Instagram',
      icon: <Instagram className="w-5 h-5 text-pink-600" />,
      title: '',
      content: 'Morning jogs in Whitefield parks are so refreshing 🌳 #WhitefieldLife',
      author: 'fitness_enthusiast',
      date: '1 day ago',
      stats: '342 likes',
      image: '/instagram_thumbnail.jpeg',
      url: 'https://instagram.com/p/whitefield-park',
    },
  ];

  // Social Media Card Component
const SocialMediaCard = ({ post }: { post: any }) => (
  <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col touch-manipulation">
    {post.image && (
      <div className="relative h-32 sm:h-40 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title || post.content.substring(0, 30)} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2 flex items-center space-x-1 bg-black/70 text-white text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full">
          {post.icon}
          <span className="text-xs">{post.platform}</span>
        </div>
      </div>
    )}
    <CardContent className="p-3 sm:p-4 flex-1 flex flex-col">
      <div className="flex-1">
        {post.title && (
          <h3 className="font-semibold text-sm sm:text-base lg:text-lg mb-1 sm:mb-2 line-clamp-2">{post.title}</h3>
        )}
        <p className="text-muted-foreground text-xs sm:text-sm mb-3 sm:mb-4 line-clamp-3">
          {post.content}
        </p>
      </div>
      
      <div className="mt-auto">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-2 sm:mb-3">
          <div className="flex items-center space-x-1 sm:space-x-2 min-w-0 flex-1">
            <Avatar className="h-4 w-4 sm:h-6 sm:w-6 flex-shrink-0">
              <AvatarImage src={`https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=random`} />
              <AvatarFallback className="text-xs">{post.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <span className="truncate text-xs">{post.author}</span>
          </div>
          <span className="text-xs flex-shrink-0">{post.date}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{post.stats}</span>
          <a 
            href={post.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs sm:text-sm font-medium text-primary hover:underline flex items-center touch-manipulation"
          >
            View <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-1" />
          </a>
        </div>
      </div>
    </CardContent>
  </Card>
);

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

      <div className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-4 sm:space-y-6 lg:space-y-8">
            {/* Hero Section */}
            <Card className="overflow-hidden border-0 shadow-card-hover bg-gradient-card">
              <div className="relative h-48 sm:h-64 md:h-80 lg:h-96">
                <img
                  src={property2}
                  alt="Lakshmi Enclave"
                  className="w-full h-full object-cover"
                />
                
                {/* Hero Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                
                {/* Hero Actions */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-2">
                  <Button size="sm" variant="secondary" className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-xs sm:text-sm touch-manipulation">
                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Save</span>
                  </Button>
                  <Button size="sm" variant="secondary" className="bg-gradient-primary hover:shadow-glow transition-all duration-300 text-xs sm:text-sm touch-manipulation">
                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                    <span className="hidden sm:inline">Share</span>
                  </Button>
                </div>

                {/* Action Buttons */}
                <div className="absolute bottom-2 sm:bottom-4 left-2 right-2 sm:left-4 sm:right-4 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                  <Link to="/neighborhood/lakshmi-enclave" className="flex-1">
                    <Button variant="secondary" className="bg-gradient-primary hover:shadow-glow transition-all duration-300 w-full text-xs sm:text-sm touch-manipulation">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />
                      <span className="truncate">View Neighborhood</span>
                    </Button>
                  </Link>
                  <a 
                    href="https://my.matterport.com/show/?m=jm5WwEA3HUN&log=0&help=0&nt=0&play=1&qs=0&brand=1&dh=1&tour=1&gt=1&hr=1&mls=0&mt=1&tagNav=1&pin=1&portal=1&f=1&fp=1&nozoom=0&search=1&wh=1&kb=1&lp=0&title=0&tourcta=1&vr=1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300 w-full text-xs sm:text-sm touch-manipulation">
                      <Eye className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">View in 3D</span>
                      <span className="sm:hidden">3D Tour</span>
                    </Button>
                  </a>
                </div>

                {/* Property Badge */}
                <div className="absolute top-2 sm:top-4 left-2 sm:left-4">
                  <span className="bg-secondary text-secondary-foreground px-2 sm:px-3 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-medium backdrop-blur-sm">
                    Premium Property
                  </span>
                </div>
              </div>
            </Card>

            {/* Property Title & Info */}
            <div className="space-y-4 sm:space-y-6">
              <div className="px-2 sm:px-0">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">
                  Lakshmi Enclave, Bengaluru
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-secondary mb-3 sm:mb-4">₹78,00,000</p>
                <div className="flex items-center text-muted-foreground text-sm sm:text-base">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 flex-shrink-0" />
                  Whitefield, Bengaluru East
                </div>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                <Card className="p-3 sm:p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0 touch-manipulation">
                  <CardContent className="p-0">
                    <div className="text-xl sm:text-2xl font-bold text-secondary">3</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Bedrooms</div>
                  </CardContent>
                </Card>
                <Card className="p-3 sm:p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0 touch-manipulation">
                  <CardContent className="p-0">
                    <div className="text-xl sm:text-2xl font-bold text-secondary">1250</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Sq Ft</div>
                  </CardContent>
                </Card>
                <Card className="p-3 sm:p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0 touch-manipulation">
                  <CardContent className="p-0">
                    <div className="text-xl sm:text-2xl font-bold text-secondary">2</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">Bathrooms</div>
                  </CardContent>
                </Card>
                <Card className="p-3 sm:p-4 text-center hover:shadow-card-hover transition-all duration-300 bg-gradient-card border-0 touch-manipulation">
                  <CardContent className="p-0">
                    <div className="text-xl sm:text-2xl font-bold text-secondary">8 min</div>
                    <div className="text-xs sm:text-sm text-muted-foreground">To Metro</div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Neighborhood Insights */}
            <Card className="border-0 shadow-card bg-gradient-card">
              <CardHeader className="p-3 sm:p-4 lg:p-6">
                <CardTitle className="text-lg sm:text-xl lg:text-2xl text-primary flex items-center">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 mr-2" />
                  Neighborhood Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3 sm:p-4 lg:p-6 pt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {neighborhoodData.map((item, index) => (
                    <Card key={index} className="p-3 sm:p-4 hover:shadow-card-hover transition-all duration-300 bg-pastel-blue/30 border-0 group touch-manipulation">
                      <CardContent className="p-0">
                        <div className="flex items-start space-x-2 sm:space-x-3">
                          <div className="p-1.5 sm:p-2 bg-white rounded-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                            <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.color}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-primary text-sm sm:text-base">{item.title}</h4>
                            <p className="text-base sm:text-lg font-bold text-card-foreground truncate">{item.value}</p>
                            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* Religious & Cultural Places */}
                <div className="mt-4 sm:mt-6">
                  <h3 className="text-base sm:text-lg font-semibold text-primary mb-3 sm:mb-4">🛕 Religious & Cultural Places Nearby</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    {[
                      { name: 'ISKCON Temple', distance: '3.5 km', icon: '🛕' },
                      { name: 'St. Joseph\'s Church', distance: '2.1 km', icon: '⛪' },
                      { name: 'Masjid-E-Khadria', distance: '4 km', icon: '🕌' },
                      { name: 'Sri Sathya Sai Baba Ashram', distance: '5.2 km', icon: '🕉️' },
                    ].map((place, index) => (
                      <Card key={index} className="p-2.5 sm:p-3 hover:shadow-card-hover transition-all duration-300 bg-pastel-blue/30 border-0 group touch-manipulation">
                        <CardContent className="p-0">
                          <div className="flex items-center space-x-2 sm:space-x-3">
                            <div className="text-xl sm:text-2xl flex-shrink-0">{place.icon}</div>
                            <div className="min-w-0 flex-1">
                              <p className="font-medium text-card-foreground text-sm sm:text-base truncate">{place.name}</p>
                              <p className="text-xs sm:text-sm text-muted-foreground">{place.distance} away</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2 sm:mt-3 italic px-2 sm:px-0">✨ Explore the spiritual and cultural diversity around Whitefield.</p>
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
                  <div className="space-y-4">
                    <div className="bg-pastel-green/30 p-4 rounded-lg">
                      <p className="text-sm text-card-foreground">
                        <span className="font-semibold text-secondary">Great Deal!</span> This property is priced 5% below the area average, making it an excellent investment opportunity.
                      </p>
                    </div>
                    
                    {/* AI Insights */}
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                      <div className="flex items-start gap-2">
                        <span className="text-primary text-lg">💡</span>
                        <div>
                          <p className="font-medium text-sm text-primary mb-2">AI Insights: Why this Price?</p>
                          <ul className="text-xs text-muted-foreground space-y-1.5">
                            <li className="flex items-start gap-1.5">
                              <span className="text-primary">•</span>
                              <span>Slightly smaller living room compared to similar flats in the area.</span>
                            </li>
                            <li className="flex items-start gap-1.5">
                              <span className="text-primary">•</span>
                              <span>No clubhouse or swimming pool amenities, unlike nearby premium projects.</span>
                            </li>
                            <li className="flex items-start gap-1.5">
                              <span className="text-primary">•</span>
                              <span>Older construction (2018) compared to newer developments in the vicinity.</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    {/* Questions to Ask Builder */}
                    <Collapsible open={isQuestionsOpen} onOpenChange={setIsQuestionsOpen}>
                      <CollapsibleTrigger asChild>
                        <div className="bg-secondary/5 p-4 rounded-lg border border-secondary/10 cursor-pointer hover:bg-secondary/10 transition-colors duration-200">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">🤔</span>
                              <p className="font-medium text-sm text-primary">Questions to Ask the Builder Before Finalizing</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground">
                                {isQuestionsOpen ? 'Hide' : 'Show'} questions
                              </span>
                              {isQuestionsOpen ? (
                                <ChevronUp className="w-4 h-4 text-muted-foreground" />
                              ) : (
                                <ChevronDown className="w-4 h-4 text-muted-foreground" />
                              )}
                            </div>
                          </div>
                        </div>
                      </CollapsibleTrigger>
                      
                      <CollapsibleContent className="mt-2">
                        <div className="bg-secondary/5 p-4 rounded-lg border border-secondary/10">
                          <div className="space-y-3">
                            {builderQuestions.map((question, index) => (
                              <div key={index} className="flex items-start gap-3 p-2 rounded hover:bg-background/50 transition-colors duration-200">
                                <HelpCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                <span className="text-xs text-muted-foreground leading-relaxed">{question}</span>
                              </div>
                            ))}
                            
                            <div className="mt-4 pt-3 border-t border-secondary/20">
                              <div className="flex items-start gap-2">
                                <span className="text-sm">💡</span>
                                <p className="text-xs text-muted-foreground italic">
                                  Tip: Always cross-check these answers with official documents before buying.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* What People Say */}
            <Card className="border-0 shadow-card bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center">
                  <Users className="w-6 h-6 mr-2" />
                  What People Say – Whitefield
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="all" className="w-full">
                  <div className="flex flex-wrap gap-2 mb-6">
                    <TabsList className="bg-transparent p-0 w-full justify-start">
                      <TabsTrigger value="all" className="px-4 py-2 rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                        All
                      </TabsTrigger>
                      <TabsTrigger value="youtube" className="px-4 py-2 rounded-full data-[state=active]:bg-red-100 data-[state=active]:text-red-700">
                        <Youtube className="w-4 h-4 mr-2" /> YouTube
                      </TabsTrigger>
                      <TabsTrigger value="twitter" className="px-4 py-2 rounded-full data-[state=active]:bg-blue-100 data-[state=active]:text-blue-700">
                        <Twitter className="w-4 h-4 mr-2" /> X
                      </TabsTrigger>
                      <TabsTrigger value="reddit" className="px-4 py-2 rounded-full data-[state=active]:bg-orange-100 data-[state=active]:text-orange-700">
                        <div className="w-4 h-4 mr-2 flex items-center justify-center bg-orange-500 text-white text-xs rounded">R</div>
                        Reddit
                      </TabsTrigger>
                      <TabsTrigger value="instagram" className="px-4 py-2 rounded-full data-[state=active]:bg-pink-100 data-[state=active]:text-pink-700">
                        <Instagram className="w-4 h-4 mr-2" /> Instagram
                      </TabsTrigger>
                    </TabsList>
                  </div>

                  <TabsContent value="all" className="mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {socialMediaPosts.map((post) => (
                        <SocialMediaCard key={post.id} post={post} />
                      ))}
                    </div>
                  </TabsContent>
                  
                  {['youtube', 'twitter', 'reddit', 'instagram'].map((platform) => (
                    <TabsContent key={platform} value={platform} className="mt-0">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {socialMediaPosts
                          .filter(post => post.platform.toLowerCase() === platform || 
                            (platform === 'twitter' && post.platform === 'Twitter'))
                          .map((post) => (
                            <SocialMediaCard key={post.id} post={post} />
                          ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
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