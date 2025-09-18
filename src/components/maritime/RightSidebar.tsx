import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Cloud, 
  Wind, 
  Waves, 
  Navigation, 
  Eye, 
  TrendingUp,
  Fuel,
  MapPin,
  Clock,
  Gauge
} from "lucide-react";

export const RightSidebar = () => {
  return (
    <div className="w-80 bg-card border-l shadow-panel p-4 space-y-6 overflow-y-auto">
      {/* Weather Information */}
      <Card className="shadow-panel">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Cloud className="h-5 w-5 text-accent" />
            Weather Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Gauge className="h-4 w-4" />
                Temperature
              </div>
              <div className="text-lg font-semibold">28°C</div>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Wind className="h-4 w-4" />
                Wind Speed
              </div>
              <div className="text-lg font-semibold">15 kts</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Waves className="h-4 w-4" />
                Wave Height
              </div>
              <div className="text-lg font-semibold">2.1 m</div>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Navigation className="h-4 w-4" />
                Current Speed
              </div>
              <div className="text-lg font-semibold">1.8 kts</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Eye className="h-4 w-4" />
                Visibility
              </div>
              <div className="text-lg font-semibold">8.5 km</div>
            </div>
            
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                Swell Height
              </div>
              <div className="text-lg font-semibold">1.6 m</div>
            </div>
          </div>

          <div className="pt-2">
            <Badge variant="outline" className="bg-accent/10 text-accent border-accent">
              Favorable Conditions
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Route Summary */}
      <Card className="shadow-panel">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5 text-accent" />
            Route Summary
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <Fuel className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Fuel Consumption</span>
              </div>
              <span className="font-semibold">245 tons</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Total Distance</span>
              </div>
              <span className="font-semibold">2,847 NM</span>
            </div>

            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm font-medium">Estimated Arrival</span>
              </div>
              <span className="font-semibold">6.5 days</span>
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Cost Efficiency</span>
              <span className="text-accent font-medium">92%</span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-gradient-wave h-2 rounded-full transition-all duration-500" 
                style={{ width: '92%' }}
              />
            </div>
          </div>

          <div className="pt-2">
            <Badge className="bg-accent text-accent-foreground">
              Optimized Route
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};