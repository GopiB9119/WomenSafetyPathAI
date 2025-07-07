import { MapPin, Navigation, Shield } from "lucide-react";
import StatusBar from "@/components/status-bar";
import BottomNavigation from "@/components/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Map() {
  return (
    <>
      <StatusBar />
      <div className="px-6 py-4 space-y-4">
        <div className="flex items-center space-x-3">
          <MapPin className="w-6 h-6 text-safety-blue" />
          <h1 className="text-xl font-semibold">Safety Map</h1>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-trust-green" />
              <span>Safe Route Planning</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              AI-powered route suggestions based on safety data and real-time monitoring.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <div className="w-3 h-3 bg-trust-green rounded-full"></div>
                <span className="text-sm">Current location: Safe zone</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <Navigation className="w-4 h-4 text-safety-blue" />
                <span className="text-sm">Recommended route available</span>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">Interactive map will be displayed here</p>
          <p className="text-sm text-gray-500 mt-2">
            Real-time safety overlays and route planning
          </p>
        </div>
      </div>
      <div className="h-20"></div>
      <BottomNavigation />
    </>
  );
}
