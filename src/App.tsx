import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SystemsSection } from './components/SystemsSection';
import { WorkSection } from './components/WorkSection';
import { AgentCanvasOverlay } from './engine/AgentCanvasOverlay';
import { BuilderProvider } from './engine/BuilderContext';
import { ControlPill } from './engine/ControlPill';

export function App() {
  return (
    <BuilderProvider>
      <div className="relative min-h-screen bg-black bg-blueprint-grid text-white selection:bg-[#D4193C] selection:text-white">
        {/* Floating Swiss Glass Navbar */}
        <Navbar />

        {/* Original Joh Solutions Agency Portfolio — Built Live by 18 Agents on Scroll */}
        <main>
          <HeroSection />
          <ServicesSection />
          <WorkSection />
          <SystemsSection />
          <AboutSection />
          <ContactSection />
        </main>

        {/* Full-Viewport 60fps Figma Drafting + 18 Agents + Interactive Mouse Aura Overlay */}
        <AgentCanvasOverlay />

        {/* Floating Bottom Agent Telemetry & Auto-Scroll Tour Pill */}
        <ControlPill />
      </div>
    </BuilderProvider>
  );
}

export default App;
