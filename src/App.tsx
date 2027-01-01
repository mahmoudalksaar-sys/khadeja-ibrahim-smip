import { useState, useCallback, lazy, Suspense } from 'react';
import { AppProvider } from './context/AppContext';
import { ConstellationBackdrop } from './components/ConstellationBackdrop';
import { ScrollGoldenPath } from './components/ScrollGoldenPath';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { ScrollytellingHero } from './components/ScrollytellingHero';
import { TransformationSection } from './components/TransformationSection';
import { ProgramBentoSection } from './components/ProgramBentoSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTopRing } from './components/ScrollToTopRing';
import { LuxuryCursor } from './components/LuxuryCursor';

const StoreShowcaseSection = lazy(() =>
  import('./components/StoreShowcaseSection').then((m) => ({ default: m.StoreShowcaseSection })),
);
const JourneyNodesSection = lazy(() =>
  import('./components/JourneyNodesSection').then((m) => ({ default: m.JourneyNodesSection })),
);
const EarningsSimulatorSection = lazy(() =>
  import('./components/EarningsSimulatorSection').then((m) => ({
    default: m.EarningsSimulatorSection,
  })),
);
const RoadmapAndCasesSection = lazy(() =>
  import('./components/RoadmapAndCasesSection').then((m) => ({ default: m.RoadmapAndCasesSection })),
);
const FaqAndApplySection = lazy(() =>
  import('./components/FaqAndApplySection').then((m) => ({ default: m.FaqAndApplySection })),
);
const AdminInvitePage = lazy(() =>
  import('./components/AdminInvitePage').then((m) => ({ default: m.AdminInvitePage })),
);
const PrivateVipPage = lazy(() =>
  import('./components/PrivateVipPage').then((m) => ({ default: m.PrivateVipPage })),
);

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
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isInviteRoute = pathname === '/invite' || pathname === '/invite/';
  const isVipRoute = pathname === '/vip' || pathname === '/vip/';

  if (isInviteRoute) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#0B0418]" />}>
        <AdminInvitePage />
      </Suspense>
    );
  }

  // Dedicated private unlisted video + Google Meet booking page (/vip)
  if (isVipRoute) {
    return (
      <AppProvider>
        <Suspense fallback={<div className="min-h-screen bg-[#120826]" />}>
          <PrivateVipPage />
        </Suspense>
      </AppProvider>
    );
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
          <Suspense fallback={null}>
            <StoreShowcaseSection />
            <JourneyNodesSection />
            <EarningsSimulatorSection />
            <RoadmapAndCasesSection />
            <FaqAndApplySection />
          </Suspense>
        </main>

        <FloatingWhatsApp />
        <ScrollToTopRing />
      </div>
    </AppProvider>
  );
}

export default App;
