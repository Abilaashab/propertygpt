import Header from "@/components/Header";
import SearchSection from "@/components/SearchSection";
import PropertyGrid from "@/components/PropertyGrid";
import FeaturesSection from "@/components/FeaturesSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <SearchSection />
        <PropertyGrid />
        <FeaturesSection />
      </main>
    </div>
  );
};

export default Index;
