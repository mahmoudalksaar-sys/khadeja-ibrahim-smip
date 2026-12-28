import { useState, useCallback } from 'react';
import { AppProvider } from './context/AppContext';
import { ConstellationBackdrop } from './components/ConstellationBackdrop';
import { ScrollGoldenPath } from './components/ScrollGoldenPath';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { ScrollytellingHero } from './components/ScrollytellingHero';
import { TransformationSection } from './components/TransformationSection';
import { ProgramBentoSection } from './components/ProgramBentoSection';
import { StoreShowcaseSection } from './components/StoreShowcaseSection';
import { JourneyNodesSection } from './components/JourneyNodesSection';
import { EarningsSimulatorSection } from './components/EarningsSimulatorSection';
import { RoadmapAndCasesSection } from './components/RoadmapAndCasesSection';
import { FaqAndApplySection } from './components/FaqAndApplySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTopRing } from './components/ScrollToTopRing';
import { LuxuryCursor } from './components/LuxuryCursor';
import { AdminInvitePage } from './components/AdminInvitePage';

export function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const handleLoadProgress = useCallback((pct: number) => {
    setLoadProgress(pct);
  }, []);

  const handleLoadComplete = useCallback(() => {
    setLoadProgress(100);
    setLoaded(true);
  }, []);

  // Dedicated private VIP Google Meet Invitation panel route (/invite)
  const isInviteRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname === '/invite' || window.location.pathname === '/invite/');

  if (isInviteRoute) {
    return <AdminInvitePage />;
  }

  return (
    <AppProvider>
      <div className="relative min-h-screen overflow-x-clip text-[#F4F0FC]">
        <LuxuryCursor />
        <Preloader progress={loadProgress} done={loaded} />
        <ConstellationBackdrop />
        <ScrollGoldenPath />
        <Navbar />

        <main className="relative z-10">
          <ScrollytellingHero
            onLoadProgress={handleLoadProgress}
            onLoadComplete={handleLoadComplete}
          />
          <TransformationSection />
          <ProgramBentoSection />
          <StoreShowcaseSection />
          <JourneyNodesSection />
          <EarningsSimulatorSection />
          <RoadmapAndCasesSection />
          <FaqAndApplySection />
        </main>

        <FloatingWhatsApp />
        <ScrollToTopRing />
      </div>
    </AppProvider>
  );
}

export default App;
