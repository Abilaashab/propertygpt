import { ArrowLeft, MapPin, TrendingUp, Shield, Droplets, Users2, GraduationCap, Dumbbell, Moon, Heart, Home, Youtube, Twitter, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";

const SocialMediaCard = ({ post }: { post: any }) => (
  <Card className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full flex flex-col">
    {post.image && (
      <div className="relative h-40 overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title || post.content.substring(0, 30)} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 left-2 flex items-center space-x-1 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
          {post.icon}
          <span>{post.platform}</span>
        </div>
      </div>
    )}
    <CardContent className="p-4 flex-1 flex flex-col">
      <div className="flex-1">
        {post.title && (
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{post.title}</h3>
        )}
        <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
          {post.content}
        </p>
      </div>
      
      <div className="mt-auto">
        <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
          <div className="flex items-center space-x-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={`https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=random`} />
              <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{post.author}</span>
          </div>
          <span>{post.date}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">{post.stats}</span>
          <a 
            href={post.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm font-medium text-primary hover:underline flex items-center"
          >
            View on {post.platform} <ArrowLeft className="w-4 h-4 ml-1 transform rotate-180" />
          </a>
        </div>
      </div>
    </CardContent>
  </Card>
);

const NeighborhoodInsights = () => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('Whitefield');
  
  const neighborhoodOptions = [
    { value: 'Whitefield', label: 'Whitefield' },
    { value: 'Koramangala', label: 'Koramangala' },
    { value: 'Indiranagar', label: 'Indiranagar' },
    { value: 'HSR Layout', label: 'HSR Layout' },
    { value: 'JP Nagar', label: 'JP Nagar' },
  ];
  
  const socialMediaPosts = {
    Whitefield: [
      {
        id: 1,
        platform: 'YouTube',
        icon: <Youtube className="w-5 h-5 text-red-600" />,
        title: 'Whitefield vs Electronic City – Which is Better to Live?',
        content: 'Comparing two of Bangalore\'s most popular IT hubs for living, schools, and amenities.',
        author: 'Bangalore Living Guide',
        date: '1 week ago',
        stats: '2.4K views',
        image: '/youtube_thumbnail.jpeg',
        url: 'https://youtube.com/whitefield-vs-electronic-city',
      },
      {
        id: 2,
        platform: 'Reddit',
        icon: <div className="w-5 h-5 flex items-center justify-center bg-orange-500 text-white rounded text-xs">R</div>,
        title: 'How is Whitefield for families? Schools & safety?',
        content: 'Moving to Whitefield with family. How are the international schools and overall safety in the area?',
        author: 'u/relocating_family',
        date: '2 weeks ago',
        stats: '157 upvotes',
        image: '/reddit_thumbnail.jpeg',
        url: 'https://reddit.com/whitefield-families',
      },
      {
        id: 3,
        platform: 'Twitter',
        icon: <Twitter className="w-5 h-5 text-blue-400" />,
        title: '',
        content: 'Whitefield metro extension is finally here 🙌 #Bangalore #Whitefield #Metro',
        author: '@BangaloreUpdates',
        date: '3 days ago',
        stats: '523 retweets',
        image: '/twitter_thumbnail.jpeg',
        url: 'https://twitter.com/bangaloreupdates/status/12345',
      },
      {
        id: 4,
        platform: 'Instagram',
        icon: <Instagram className="w-5 h-5 text-pink-600" />,
        title: '',
        content: 'Evenings at Phoenix Mall, Whitefield ✨ #WhitefieldLife #Bangalore',
        author: 'explore_whitefield',
        date: '2 days ago',
        stats: '1.2K likes',
        image: '/instagram_thumbnail.jpeg',
        url: 'https://instagram.com/p/whitefield-mall',
      },
    ],
    Koramangala: [
      // Similar structure for other neighborhoods
    ],
    Indiranagar: [
      // Similar structure for other neighborhoods
    ],
    'HSR Layout': [
      // Similar structure for other neighborhoods
    ],
    'JP Nagar': [
      // Similar structure for other neighborhoods
    ],
  };
  // Dummy map component with property pins
  const MapContainer = () => (
    <div className="relative w-full h-full rounded-lg overflow-hidden">
      {/* Map image background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/map_image.png)' }}
      >
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-black/10">
          <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} className="border border-primary/30" />
            ))}
          </div>
        </div>
      </div>
      
      {/* Current property pin with home icon */}
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
        <div className="relative">
          <MapPin className="w-8 h-8 text-red-500 fill-current drop-shadow-lg" />
          <Home className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white" />
        </div>
        <div className="text-xs font-semibold mt-1 whitespace-nowrap text-red-500">Lakshmi Enclave</div>
      </div>
      
      {/* Similar property pins */}
      <div className="absolute top-1/4 left-1/3">
        <MapPin className="w-6 h-6 text-orange-500 fill-current drop-shadow-md" />
      </div>
      <div className="absolute top-2/3 left-2/3">
        <MapPin className="w-6 h-6 text-orange-500 fill-current drop-shadow-md" />
      </div>
      <div className="absolute top-1/2 left-1/4">
        <MapPin className="w-6 h-6 text-orange-500 fill-current drop-shadow-md" />
      </div>
      <div className="absolute top-3/4 left-3/4">
        <MapPin className="w-6 h-6 text-orange-500 fill-current drop-shadow-md" />
      </div>
      
      {/* Map controls */}
      <div className="absolute top-4 right-4 space-y-3">
        <Button size="lg" className="bg-gray-200 hover:bg-gray-300 text-black h-10 w-10 flex items-center justify-center text-xl font-bold">+</Button>
        <Button size="lg" className="bg-gray-200 hover:bg-gray-300 text-black h-10 w-10 flex items-center justify-center text-xl font-bold">-</Button>
      </div>
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg">
        <div className="text-xs font-medium text-card-foreground mb-2">Legend</div>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-red-500 fill-current" />
            <span className="text-xs text-muted-foreground">Current Property</span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-orange-500 fill-current" />
            <span className="text-xs text-muted-foreground">Similar Properties</span>
          </div>
        </div>
      </div>
    </div>
  );

  // Simple trend line chart component
  const TrendChart = () => (
    <div className="h-16 w-full relative">
      <svg className="w-full h-full" viewBox="0 0 100 50">
        <path
          d="M 10 40 Q 30 35 50 30 Q 70 25 90 20"
          stroke="hsl(var(--secondary))"
          strokeWidth="2"
          fill="none"
          className="drop-shadow-sm"
        />
        <circle cx="90" cy="20" r="2" fill="hsl(var(--secondary))" />
      </svg>
      <div className="absolute bottom-0 left-0 text-xs text-muted-foreground">2024</div>
      <div className="absolute bottom-0 right-0 text-xs text-muted-foreground">2029</div>
    </div>
  );

  const insightsData = [
    {
      title: "Lifestyle Score",
      score: "8.5/10",
      details: [
        { icon: GraduationCap, label: "Schools", value: "3 within 2 km", color: "text-primary" },
        { icon: Dumbbell, label: "Gyms", value: "5 nearby", color: "text-secondary" },
        { icon: Moon, label: "Nightlife", value: "Moderate", color: "text-purple-600" },
        { icon: Heart, label: "Family Friendly", value: "Yes", color: "text-red-500" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-header border-b border-header/20 sticky top-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link to="/property/lakshmi-enclave">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-header-foreground/10">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Property
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
            Neighborhood Insights
          </h1>
          <p className="text-xl text-muted-foreground flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            Lakshmi Enclave, Bengaluru
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Side - Map and Supporting Cards */}
          <div className="space-y-6">
            {/* Interactive Map */}
            <Card className="border-0 shadow-card-hover bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-xl text-primary flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Interactive Neighborhood Map
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-96 md:h-[500px]">
                  <MapContainer />
                </div>
              </CardContent>
            </Card>

            {/* Risk Indicators and Community Vibe - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Risk Indicators */}
              <Card className="border-0 shadow-card hover:shadow-card-hover transition-all duration-300 bg-gradient-card">
                <CardHeader>
                  <CardTitle className="text-lg text-primary flex items-center">
                    <Shield className="w-4 h-4 mr-2" />
                    Risk Indicators
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 bg-pastel-green/30 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Shield className="w-3 h-3 text-secondary" />
                        <span className="text-sm font-medium text-card-foreground">Flood Risk</span>
                      </div>
                      <span className="text-secondary font-semibold text-sm">Low</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-pastel-blue/30 rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Droplets className="w-3 h-3 text-primary" />
                        <span className="text-sm font-medium text-card-foreground">Water Supply</span>
                      </div>
                      <span className="text-primary font-semibold text-sm">Stable</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Community Vibe */}
              <Card className="border-0 shadow-card hover:shadow-card-hover transition-all duration-300 bg-gradient-card">
                <CardHeader>
                  <CardTitle className="text-lg text-primary flex items-center">
                    <Heart className="w-4 h-4 mr-2" />
                    Community Vibe
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-gradient-pastel p-3 rounded-lg">
                    <p className="text-card-foreground text-center text-sm">
                      <span className="font-semibold">Calm, family-oriented, pet friendly</span>
                    </p>
                    <div className="flex justify-center space-x-2 mt-2">
                      <span className="px-2 py-1 bg-white/50 rounded-full text-xs font-medium">Peaceful</span>
                      <span className="px-2 py-1 bg-white/50 rounded-full text-xs font-medium">Safe</span>
                      <span className="px-2 py-1 bg-white/50 rounded-full text-xs font-medium">Green</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Side - Primary Insights */}
          <div className="space-y-6">
            {/* Lifestyle Score */}
            <Card className="border-0 shadow-card hover:shadow-card-hover transition-all duration-300 bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-xl text-primary flex items-center justify-between">
                  <span className="flex items-center">
                    <Users2 className="w-5 h-5 mr-2" />
                    Lifestyle Score
                  </span>
                  <span className="text-2xl font-bold text-secondary">8.5/10</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {insightsData[0].details.map((detail, index) => (
                    <div key={index} className="bg-pastel-blue/30 p-3 rounded-lg">
                      <div className="flex items-center space-x-2 mb-1">
                        <detail.icon className={`w-4 h-4 ${detail.color}`} />
                        <span className="text-sm font-medium text-card-foreground">{detail.label}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">{detail.value}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Future Price Projection */}
            <Card className="border-0 shadow-card hover:shadow-card-hover transition-all duration-300 bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-xl text-primary flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Future Price Projection
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-secondary">+12%</span>
                    <span className="text-sm text-muted-foreground">next 5 years</span>
                  </div>
                  <TrendChart />
                  <div className="bg-pastel-green/30 p-3 rounded-lg">
                    <p className="text-sm text-card-foreground">
                      <span className="font-semibold text-secondary">Metro expansion</span> planned nearby, driving future growth
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Community Buzz Section */}
        <div className="mt-12">
          <Card className="border-0 shadow-card bg-gradient-card">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <CardTitle className="text-2xl text-primary flex items-center">
                  <Users2 className="w-6 h-6 mr-2" />
                  Community Buzz – {selectedNeighborhood}
                </CardTitle>
                <div className="mt-3 md:mt-0
                  ">
                  <select
                    value={selectedNeighborhood}
                    onChange={(e) => setSelectedNeighborhood(e.target.value)}
                    className="bg-white/50 border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {neighborhoodOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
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
                    {socialMediaPosts[selectedNeighborhood as keyof typeof socialMediaPosts]?.map((post: any) => (
                      <SocialMediaCard key={post.id} post={post} />
                    ))}
                  </div>
                </TabsContent>
                
                {['youtube', 'twitter', 'reddit', 'instagram'].map((platform) => (
                  <TabsContent key={platform} value={platform} className="mt-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {socialMediaPosts[selectedNeighborhood as keyof typeof socialMediaPosts]
                        ?.filter((post: any) => post.platform.toLowerCase() === platform || 
                          (platform === 'twitter' && post.platform === 'X'))
                        .map((post: any) => (
                          <SocialMediaCard key={post.id} post={post} />
                        ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <Link to="/compare-neighborhoods">
            <Button className="bg-gradient-primary hover:shadow-glow transition-all duration-300">
              Compare with Other Neighborhoods →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NeighborhoodInsights;
