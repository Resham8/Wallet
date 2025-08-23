import FeaturesSection from "../components/sections/FeaturesSection";
import Footer from "../components/sections/Footer";
import HeroSection from "../components/sections/HeroSection";
import WalletCTA from "../components/sections/WalletCTA";

export default function HomePage() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden">
      <HeroSection />
      <FeaturesSection/>
      <WalletCTA/>
      <Footer/>
    </div>
  );
}
