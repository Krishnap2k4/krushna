import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, MapPin, Ship, Route } from "lucide-react";
import { useState } from "react";

export const LeftSidebar = () => {
  const [destinations, setDestinations] = useState(['']);

  const addDestination = () => {
    setDestinations([...destinations, '']);
  };

  return (
    <div className="w-80 bg-card border-r shadow-panel p-4 space-y-6 overflow-y-auto">
      {/* Route Details */}
      <Card className="shadow-panel">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5 text-accent" />
            Route Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="source" className="text-sm font-medium">Source Port</Label>
            <Input 
              id="source" 
              placeholder="Mumbai Port, India"
              className="mt-1.5"
            />
          </div>
          
          <div className="space-y-3">
            <Label className="text-sm font-medium">Destination Ports</Label>
            {destinations.map((_, index) => (
              <Input
                key={index}
                placeholder={`Destination ${index + 1}`}
                className="transition-all duration-300"
              />
            ))}
            <Button 
              onClick={addDestination}
              variant="outline" 
              size="sm" 
              className="w-full border-dashed hover:bg-accent/10"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Destination
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Ship Details */}
      <Card className="shadow-panel">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Ship className="h-5 w-5 text-accent" />
            Ship Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="ship-type" className="text-sm font-medium">Ship Type</Label>
            <Select>
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="Select ship type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="container">Container Ship</SelectItem>
                <SelectItem value="bulk">Bulk Carrier</SelectItem>
                <SelectItem value="tanker">Oil Tanker</SelectItem>
                <SelectItem value="cargo">General Cargo</SelectItem>
                <SelectItem value="ro-ro">RoRo Ship</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="length" className="text-sm font-medium">Length (m)</Label>
              <Input id="length" placeholder="200" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="width" className="text-sm font-medium">Width (m)</Label>
              <Input id="width" placeholder="32" className="mt-1.5" />
            </div>
          </div>

          <div>
            <Label htmlFor="load-weight" className="text-sm font-medium">Load Weight (tons)</Label>
            <Input id="load-weight" placeholder="15000" className="mt-1.5" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="fuel-capacity" className="text-sm font-medium">Fuel Capacity (L)</Label>
              <Input id="fuel-capacity" placeholder="500000" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="avg-speed" className="text-sm font-medium">Avg Speed (knots)</Label>
              <Input id="avg-speed" placeholder="18" className="mt-1.5" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Optimization */}
      <Card className="shadow-panel">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Route className="h-5 w-5 text-accent" />
            Route Optimization
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="optimization" className="text-sm font-medium">Optimization Type</Label>
            <Select>
              <SelectTrigger className="mt-1.5">
                <SelectValue placeholder="Select optimization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="optimal">Optimal Route</SelectItem>
                <SelectItem value="fastest">Fastest Route</SelectItem>
                <SelectItem value="safest">Safest Route</SelectItem>
                <SelectItem value="economic">Most Economic</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3 pt-2">
            <Button 
              className="w-full bg-primary hover:bg-primary/90 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Calculate Route
            </Button>
            <Button 
              variant="outline" 
              className="w-full border-accent text-accent hover:bg-accent/10"
            >
              Voyage Information
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};