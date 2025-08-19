import { useState } from "react";
import Header from "@/components/Header";
import SearchSection from "@/components/SearchSection";
import PropertyGrid from "@/components/PropertyGrid";
import FeaturesSection from "@/components/FeaturesSection";
import AIMode from "./AIMode";

const Index = () => {
  const [isAIMode, setIsAIMode] = useState(false);

  if (isAIMode) {
    return <AIMode onToggleAIMode={() => setIsAIMode(false)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        isAIMode={isAIMode}
        onAIModeToggle={setIsAIMode}
      />
      <main>
        <SearchSection />
        <PropertyGrid />
        <FeaturesSection />
      </main>
    </div>
  );
};

export default Index;
