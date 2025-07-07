import { useState } from "react";
import StatusBar from "@/components/status-bar";
import AppHeader from "@/components/app-header";
import EmergencyButton from "@/components/emergency-button";
import SafetyStatus from "@/components/safety-status";
import EmergencyContacts from "@/components/emergency-contacts";
import AIStatus from "@/components/ai-status";
import RecentActivity from "@/components/recent-activity";
import BottomNavigation from "@/components/bottom-navigation";
import SOSModal from "@/components/sos-modal";

export default function Home() {
  const [showSOSModal, setShowSOSModal] = useState(false);

  const handleSOSTriggered = () => {
    setShowSOSModal(true);
  };

  const handleCloseSOSModal = () => {
    setShowSOSModal(false);
  };

  return (
    <>
      <StatusBar />
      <AppHeader />
      <EmergencyButton onSOSTriggered={handleSOSTriggered} />
      <SafetyStatus />
      <EmergencyContacts />
      <AIStatus />
      <RecentActivity />
      <div className="h-20"></div>
      <BottomNavigation />
      <SOSModal isOpen={showSOSModal} onClose={handleCloseSOSModal} />
    </>
  );
}
