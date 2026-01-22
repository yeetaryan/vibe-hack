import HeroSection from "@/components/HeroSection";
import EventFlowSection from "@/components/EventFlowSection";
import PrizesSection from "@/components/PrizesSection";
import RegistrationSection from "@/components/RegistrationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />
      
      {/* Main content */}
      <main>
        <HeroSection />
        <EventFlowSection />
        <PrizesSection />
        <RegistrationSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
