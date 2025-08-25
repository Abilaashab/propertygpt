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
      <div className="container mx-auto px-2 sm:px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg sm:text-xl">N</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-header-foreground text-lg sm:text-xl font-bold">NextGen Realty</h1>
              <p className="text-header-foreground/70 text-xs sm:text-sm">Powered by PropertyGPT</p>
            </div>
          </div>

          {/* Navigation and AI Mode Toggle */}
          <div className="flex items-center space-x-1 sm:space-x-4">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-4">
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
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden flex items-center space-x-2">
              <Link to="/compare-neighborhoods">
                <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-header-foreground/10 p-2">
                  <LayoutGrid className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/home-hub">
                <Button variant="ghost" size="sm" className="text-header-foreground hover:bg-header-foreground/10 p-2">
                  <Home className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* AI Mode Toggle */}
            <div className="flex items-center space-x-1 sm:space-x-2 bg-header-foreground/10 rounded-lg px-2 sm:px-3 py-1 sm:py-2">
              <Bot className="w-3 h-3 sm:w-4 sm:h-4 text-secondary" />
              <span className="text-header-foreground text-xs sm:text-sm font-medium hidden sm:inline">AI Mode</span>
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