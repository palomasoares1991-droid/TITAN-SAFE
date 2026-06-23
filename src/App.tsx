import React, { startTransition } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ImmersiveHelmet from "./components/ImmersiveHelmet";
import TechnologySection from "./components/TechnologySection";
import EmergencySOS from "./components/EmergencySOS";
import MobileApp from "./components/MobileApp";
import TitanConfigurator from "./components/TitanConfigurator";
import ProductShowcase from "./components/ProductShowcase";
import HelmetGallery from "./components/HelmetGallery";
import PromoVideoSection from "./components/PromoVideoSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import { LanguageProvider } from "./context/LanguageContext";

export default function App() {
  // Smooth scroll handler targeting component ids
  const scrollToSection = (sectionId: string) => {
    startTransition(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  };

  return (
    <LanguageProvider>
      <div className="relative bg-[#EDEEF5] text-titan-text min-h-screen selection:bg-brand selection:text-titan-dark overflow-x-hidden">
        
        {/* Premium Navigation Header */}
        <Header onNavigate={scrollToSection} />

        {/* Main Page Layout Wrapper */}
        <main className="relative z-10">
          
          {/* Hero Section: Cinematic Landing Stage */}
          <Hero onLearnMore={() => scrollToSection("visor")} />

          {/* Immersive Helmet Section: "See Through The Future" HUD Simulator */}
          <ImmersiveHelmet />

          {/* Interactive Promo Video & HUD Telemetry Simulator */}
          <PromoVideoSection />

          {/* Technology Section: Integrated 12 Technology Grid */}
          <TechnologySection />

          {/* Emergency SOS Section: Storytelling Interactive Timeline */}
          <EmergencySOS />

          {/* Mobile App Section: SpaceX/Tesla Safety Command Dashboard */}
          <MobileApp />

          {/* Dynamic 3D Configurator and Customizer Section */}
          <TitanConfigurator />

          {/* Product Showcase Section: Interactive Carbon Shell Subsystems */}
          <ProductShowcase />

          {/* Extreme Zoom & Detailed Helmet Gallery Section */}
          <HelmetGallery />

          {/* Final CTA Section: Demands conversion */}
          <CTASection />

        </main>

        {/* Modern, clean Footer */}
        <Footer onNavigate={scrollToSection} />

      </div>
    </LanguageProvider>
  );
}

