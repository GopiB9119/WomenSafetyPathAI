import { Settings as SettingsIcon, MapPin, Mic, Smartphone, Shield, Volume2 } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import StatusBar from "@/components/status-bar";
import BottomNavigation from "@/components/bottom-navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import type { AppSettings } from "@shared/schema";

export default function Settings() {
  const { toast } = useToast();

  const { data: settings, isLoading } = useQuery({
    queryKey: ['/api/app-settings'],
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (updates: Partial<AppSettings>) => {
      const response = await apiRequest('PUT', '/api/app-settings', updates);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/app-settings'] });
      toast({
        title: "Settings updated",
        description: "Your preferences have been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update settings. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleSettingChange = (key: keyof AppSettings, value: boolean) => {
    updateSettingsMutation.mutate({ [key]: value });
  };

  const settingsOptions = [
    {
      key: 'locationEnabled' as keyof AppSettings,
      label: 'Location Tracking',
      description: 'Allow the app to track your location for safety monitoring',
      icon: MapPin,
      color: 'text-safety-blue'
    },
    {
      key: 'audioEnabled' as keyof AppSettings,
      label: 'Audio Monitoring',
      description: 'Monitor audio for distress signals and emergency sounds',
      icon: Mic,
      color: 'text-trust-green'
    },
    {
      key: 'motionEnabled' as keyof AppSettings,
      label: 'Motion Detection',
      description: 'Detect unusual movement patterns that might indicate danger',
      icon: Smartphone,
      color: 'text-caution-orange'
    },
    {
      key: 'sosEnabled' as keyof AppSettings,
      label: 'SOS Emergency Alerts',
      description: 'Enable emergency SOS functionality and automatic alerts',
      icon: Shield,
      color: 'text-alert-red'
    },
    {
      key: 'aiMonitoring' as keyof AppSettings,
      label: 'AI Monitoring',
      description: 'AI-powered threat detection and safety analysis',
      icon: Volume2,
      color: 'text-purple-600'
    }
  ];

  return (
    <>
      <StatusBar />
      <div className="px-6 py-4 space-y-4">
        <div className="flex items-center space-x-3">
          <SettingsIcon className="w-6 h-6 text-safety-blue" />
          <h1 className="text-xl font-semibold">Settings</h1>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Safety & Monitoring</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-gray-100 rounded-lg animate-pulse">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 bg-gray-300 rounded"></div>
                      <div className="space-y-1">
                        <div className="h-4 bg-gray-300 rounded w-24"></div>
                        <div className="h-3 bg-gray-300 rounded w-32"></div>
                      </div>
                    </div>
                    <div className="w-10 h-6 bg-gray-300 rounded-full"></div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {settingsOptions.map((option) => (
                  <div key={option.key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <option.icon className={`w-5 h-5 ${option.color}`} />
                      <div>
                        <Label htmlFor={option.key} className="text-sm font-medium">
                          {option.label}
                        </Label>
                        <p className="text-xs text-gray-500">{option.description}</p>
                      </div>
                    </div>
                    <Switch
                      id={option.key}
                      checked={settings?.[option.key] || false}
                      onCheckedChange={(checked) => handleSettingChange(option.key, checked)}
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>About SafePathAI</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="text-sm text-gray-600">
              <p className="font-medium">Version 1.0.0</p>
              <p>AI-powered safety companion for women</p>
            </div>
            <div className="text-xs text-gray-500">
              <p>• Automatic threat detection</p>
              <p>• Emergency contact alerts</p>
              <p>• Real-time safety monitoring</p>
              <p>• Privacy-focused design</p>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="h-20"></div>
      <BottomNavigation />
    </>
  );
}
