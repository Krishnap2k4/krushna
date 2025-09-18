import { Navbar } from "@/components/maritime/Navbar";
import { LeftSidebar } from "@/components/maritime/LeftSidebar";
import { MapPanel } from "@/components/maritime/MapPanel";
import { RightSidebar } from "@/components/maritime/RightSidebar";
import { BottomPanel } from "@/components/maritime/BottomPanel";

const Index = () => {
  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Top Navbar */}
      <Navbar />
      
      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Left Sidebar - Inputs */}
        <LeftSidebar />
        
        {/* Center Map Panel */}
        <MapPanel />
        
        {/* Right Sidebar - Output */}
        <RightSidebar />
      </div>
      
      {/* Bottom Panel - Route Details */}
      <BottomPanel />
    </div>
  );
};

export default Index;
