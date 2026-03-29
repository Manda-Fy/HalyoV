
import Navbar from "./composant/Navbar";
import HeroSection from "./composant/HeroSection";
import FeaturesSection from "./composant/FeaturesSection";
import AssociationsSection from "./composant/AssociationsSection";
import ActivitiesSection from "./composant/ActivitiesSection";
import CtaSection from "./composant/CtaSection";
import Footer from "./composant/Footer";
 
export default function App() {
  return (
    <div className="font-sans bg-[#FFFBF5] text-[#2D2D2D] overflow-x-hidden">
      <Navbar />
 
      <main>
        <HeroSection />
        <FeaturesSection />
        <AssociationsSection />
        <ActivitiesSection />
        <CtaSection />
      </main>
 
      <Footer />
    </div>
  );
}