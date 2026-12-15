import { AnatomyRig } from "@/components/AnatomyRig";
import { BeyondWorkSection } from "@/components/BeyondWorkSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ContactFooter } from "@/components/ContactFooter";
import { HeroSection } from "@/components/HeroSection";
import { ManifestoSection } from "@/components/ManifestoSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { LanguageProvider } from "@/context/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <div
        id="top"
        className="min-h-screen overflow-x-clip bg-background text-foreground"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection />
          <ManifestoSection />
          <AnatomyRig />
          <ProjectsSection />
          <CapabilitiesSection />
          <BeyondWorkSection />
        </main>

        <ContactFooter />
      </div>
    </LanguageProvider>
  );
}
