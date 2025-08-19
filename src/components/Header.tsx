import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Bot, Home, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";

interface HeaderProps {
  isAIMode?: boolean;
  onAIModeToggle?: (enabled: boolean) => void;
}

const Header = ({ isAIMode = false, onAIModeToggle }: HeaderProps) => {
  return (
    <header className="bg-header border-b border-header/20 sticky top-0 z-50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <div>
              <h1 className="text-header-foreground text-xl font-bold">NextGen Realty</h1>
              <p className="text-header-foreground/70 text-sm">Powered by PropertyGPT</p>
            </div>
          </div>

          {/* Navigation and AI Mode Toggle */}
          <div className="flex items-center space-x-4">
            <Link to="/compare-neighborhoods">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-header-foreground/10">
                <LayoutGrid className="w-4 h-4 mr-2" />
                Local Lens
              </Button>
            </Link>
            <Link to="/home-hub">
              <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-header-foreground/10">
                <Home className="w-4 h-4 mr-2" />
                Home Hub
              </Button>
            </Link>
            <div className="flex items-center space-x-2 bg-header-foreground/10 rounded-lg px-3 py-2">
              <Bot className="w-4 h-4 text-secondary" />
              <span className="text-header-foreground text-sm font-medium">AI Mode</span>
              <Switch 
                checked={isAIMode}
                onCheckedChange={onAIModeToggle}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;