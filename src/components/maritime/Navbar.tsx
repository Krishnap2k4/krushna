import { Button } from "@/components/ui/button";
import { Anchor, Settings } from "lucide-react";

export const Navbar = () => {
  return (
    <nav className="h-16 bg-navbar text-navbar-foreground shadow-ship border-b">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Anchor className="h-8 w-8 text-accent animate-wave" />
          <h1 className="text-2xl font-bold tracking-tight">Jal-Marg</h1>
        </div>
        
        <Button 
          variant="outline" 
          className="bg-accent text-accent-foreground border-accent hover:bg-accent/90 transition-all duration-300"
        >
          <Settings className="h-4 w-4 mr-2" />
          Customize Route
        </Button>
      </div>
    </nav>
  );
};