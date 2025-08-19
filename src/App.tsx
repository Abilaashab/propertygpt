import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Index from "./pages/Index";
import PropertyDetails from "./pages/PropertyDetails";
import PropertyAssistant from "./pages/PropertyAssistant";
import HomeHub from "./pages/HomeHub";
import NeighborhoodInsights from "./pages/NeighborhoodInsights";
import NeighborhoodComparison from "./pages/NeighborhoodComparison";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/property/:id" element={<PropertyDetails />} />
            <Route path="/assistant/:id" element={<PropertyAssistant />} />
            <Route path="/home-hub" element={<HomeHub />} />
            <Route path="/neighborhood/:id" element={<NeighborhoodInsights />} />
            <Route path="/compare-neighborhoods" element={<NeighborhoodComparison />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
