import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import Home from "@/pages/home";
import Map from "@/pages/map";
import Contacts from "@/pages/contacts";
import Settings from "@/pages/settings";
import NotFound from "@/pages/not-found";
import PermissionModal from "@/components/permission-modal";

function Router() {
  return (
    <div className="max-w-sm mx-auto bg-white shadow-2xl min-h-screen relative">
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/map" component={Map} />
        <Route path="/contacts" component={Contacts} />
        <Route path="/settings" component={Settings} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  const [showPermissionModal, setShowPermissionModal] = useState(false);

  useEffect(() => {
    const hasSeenPermissions = localStorage.getItem('hasSeenPermissions');
    if (!hasSeenPermissions) {
      setTimeout(() => setShowPermissionModal(true), 1000);
    }
  }, []);

  const handlePermissionModalClose = () => {
    setShowPermissionModal(false);
    localStorage.setItem('hasSeenPermissions', 'true');
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <PermissionModal 
          isOpen={showPermissionModal} 
          onClose={handlePermissionModalClose}
        />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
