import { Card } from "@/components/ui/card";
import { MapPin, Navigation, Waves, Plus, Minus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import L from "leaflet";

export const MapPanel = () => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // prevent reinit on re-renders

    // Create map with optimized settings for smooth loading
    const map = L.map(mapContainerRef.current, {
      zoomControl: false, // We'll add custom controls
      attributionControl: true,
      fadeAnimation: true,
      zoomAnimation: true,
      markerZoomAnimation: true,
      preferCanvas: false, // Use SVG for better quality
      renderer: L.svg({ padding: 0.5 }),
    }).setView([20.5937, 78.9629], 5);
    
    mapInstanceRef.current = map;

    // Add tile layer with optimized settings to prevent chunky loading
    const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
      // Optimize tile loading
      tileSize: 256,
      zoomOffset: 0,
      detectRetina: true,
      // Reduce chunky loading by preloading adjacent tiles
      keepBuffer: 2,
      // Improve loading performance
      updateWhenIdle: false,
      updateWhenZooming: false,
      // Better error handling
      errorTileUrl: '',
      // Ensure smooth transitions
      opacity: 1,
      // Loading event handlers
    });

    tileLayer.on('loading', () => {
      setIsMapLoaded(false);
    });

    tileLayer.on('load', () => {
      setIsMapLoaded(true);
    });

    tileLayer.addTo(map);

    // Example markers for the sample cities
    const mumbai = L.marker([19.076, 72.8777]).addTo(map).bindTooltip("Mumbai");
    const singapore = L.marker([1.3521, 103.8198]).addTo(map).bindTooltip("Singapore");
    L.polyline([mumbai.getLatLng(), singapore.getLatLng()], { 
      color: "#22d3ee", 
      weight: 3,
      opacity: 0.8,
      smoothFactor: 1
    }).addTo(map);

    // Ensure map sizes correctly when container finishes layout
    // Use multiple approaches to ensure proper sizing
    const invalidateSize = () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize(true);
      }
    };

    // Initial size invalidation with different timings
    setTimeout(invalidateSize, 0);
    setTimeout(invalidateSize, 100);
    setTimeout(invalidateSize, 500);

    // Handle resize events
    const handleResize = () => {
      invalidateSize();
    };
    
    window.addEventListener("resize", handleResize);

    // Handle container size changes using ResizeObserver
    let resizeObserver: ResizeObserver | null = null;
    if (window.ResizeObserver && mapContainerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        invalidateSize();
      });
      resizeObserver.observe(mapContainerRef.current);
    }

    return () => {
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      map.remove();
      mapInstanceRef.current = null;
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut();
    }
  };

  return (
    <div className="flex-1 p-4 h-[72vh] min-h-[500px]">
      <Card className="h-full bg-map-container shadow-map relative overflow-hidden">
        {/* Map Header */}
        <div className="absolute top-4 left-4 z-10 bg-card/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-panel">
          <div className="flex items-center gap-2 text-sm font-medium">
            <Navigation className="h-4 w-4 text-accent" />
            Interactive Route Map
            {!isMapLoaded && (
              <div className="h-2 w-2 bg-accent rounded-full animate-pulse" />
            )}
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
          <button 
            onClick={handleZoomIn}
            className="bg-card/95 backdrop-blur-sm p-2 rounded-lg shadow-panel hover:bg-accent/10 transition-colors"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button 
            onClick={handleZoomOut}
            className="bg-card/95 backdrop-blur-sm p-2 rounded-lg shadow-panel hover:bg-accent/10 transition-colors"
          >
            <Minus className="h-4 w-4" />
          </button>
        </div>

        {/* Map Content */}
        <div className="h-full relative">
          <div 
            ref={mapContainerRef} 
            className="absolute inset-0"
            style={{ 
              width: '100%', 
              height: '100%',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0
            }} 
          />
        </div>
      </Card>
    </div>
  );
};