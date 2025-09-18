import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  FileText, 
  MapPin, 
  Clock, 
  Anchor, 
  AlertTriangle,
  CheckCircle,
  Navigation
} from "lucide-react";

export const BottomPanel = () => {
  const routeDetails = [
    {
      waypoint: "Mumbai Port (INNSA)",
      coordinates: "18°57'N, 72°50'E",
      eta: "00:00 UTC",
      status: "departure",
      notes: "Departure port - All clearances obtained"
    },
    {
      waypoint: "Arabian Sea Waypoint 1",
      coordinates: "16°30'N, 68°15'E",
      eta: "18:30 UTC",
      status: "transit",
      notes: "Open water navigation - Monitor weather"
    },
    {
      waypoint: "Strait of Hormuz",
      coordinates: "26°34'N, 56°15'E",
      eta: "Day 2 - 14:00 UTC",
      status: "critical",
      notes: "High traffic area - Reduce speed, maintain VHF watch"
    },
    {
      waypoint: "Red Sea Entry",
      coordinates: "12°40'N, 43°20'E",
      eta: "Day 4 - 08:00 UTC",
      status: "transit",
      notes: "Weather favorable - Continue planned route"
    },
    {
      waypoint: "Suez Canal",
      coordinates: "30°30'N, 32°20'E",
      eta: "Day 5 - 12:00 UTC",
      status: "critical",
      notes: "Canal transit scheduled - Pilot boarding required"
    },
    {
      waypoint: "Singapore Port (SGSIN)",
      coordinates: "1°17'N, 103°51'E",
      eta: "Day 6 - 16:30 UTC",
      status: "arrival",
      notes: "Final destination - Berth allocation confirmed"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "departure":
        return <Anchor className="h-4 w-4 text-primary" />;
      case "arrival":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      default:
        return <Navigation className="h-4 w-4 text-accent" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "departure":
        return <Badge className="bg-primary">Departure</Badge>;
      case "arrival":
        return <Badge className="bg-green-600">Arrival</Badge>;
      case "critical":
        return <Badge variant="destructive">Critical</Badge>;
      default:
        return <Badge variant="outline">Transit</Badge>;
    }
  };

  return (
    <div className="h-80 p-4">
      <Card className="h-full shadow-panel">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FileText className="h-5 w-5 text-accent" />
            Detailed Route Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-60 px-6">
            <div className="space-y-4">
              {routeDetails.map((detail, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/30 transition-colors"
                >
                  <div className="flex flex-col items-center gap-2">
                    {getStatusIcon(detail.status)}
                    {index < routeDetails.length - 1 && (
                      <div className="w-px h-12 bg-border"></div>
                    )}
                  </div>
                  
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{detail.waypoint}</h4>
                      {getStatusBadge(detail.status)}
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {detail.coordinates}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {detail.eta}
                      </div>
                    </div>
                    
                    <p className="text-sm text-foreground bg-muted/50 p-2 rounded">
                      {detail.notes}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
};