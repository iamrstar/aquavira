import { useState, useEffect, useCallback } from 'react';
import { WaterBackdrop } from './components/WaterBackdrop';
import { ScrollPourCanvas } from './components/ScrollPourCanvas';
import { InteractiveWaterPointer } from './components/InteractiveWaterPointer';
import { SplashEntrance } from './components/SplashEntrance';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MineralHeroSection } from './components/MineralHeroSection';
import { RangeSection } from './components/RangeSection';
import { StorySection } from './components/StorySection';
import { WaterExperienceSection } from './components/WaterExperienceSection';
import { EnquiryAndContactSection } from './components/EnquiryAndContactSection';
import { ProductVerificationPage } from './components/ProductVerificationPage';
import { Footer } from './components/Footer';

type PageRoute = 'home' | 'verification';

function detectInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  if (
    window.location.pathname.endsWith('/verification') ||
    window.location.hash === '#verification'
  ) {
    return 'verification';
  }
  return 'home';
}

function shouldPlaySessionIntro(): boolean {
  if (typeof window === 'undefined') return false;
  if (detectInitialRoute() === 'verification') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem('aquavira_intro_seen') !== '1';
  } catch {
    return true;
  }
}

export function App() {
  const [page, setPage] = useState<PageRoute>(detectInitialRoute);
  const [showSplash, setShowSplash] = useState<boolean>(shouldPlaySessionIntro);
  const [introKey, setIntroKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setPage(detectInitialRoute());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const openVerificationPage = useCallback(() => {
    setPage('verification');
    try {
      window.history.pushState({}, '', '/verification');
    } catch {
      window.location.hash = '#verification';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateHomeSection = useCallback((hash: string) => {
    setPage('home');
    try {
      window.history.pushState({}, '', `/${hash}`);
    } catch {
      window.location.hash = hash;
    }
    window.setTimeout(() => {
      if (hash === '#top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
  }, []);

  const handleReplayIntro = () => {
    if (page !== 'home') {
      navigateHomeSection('#top');
    }
    setIntroKey((prev) => prev + 1);
    setShowSplash(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-transparent overflow-x-clip">
      <WaterBackdrop />
      {page === 'home' && <ScrollPourCanvas />}
      <InteractiveWaterPointer soundEnabled={soundEnabled} />

      {showSplash && (
        <SplashEntrance
          key={introKey}
          onComplete={() => setShowSplash(false)}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
        />
      )}

      <Navbar
        onReplayIntro={handleReplayIntro}
        onOpenVerification={openVerificationPage}
        onNavigateHomeSection={navigateHomeSection}
        activePage={page}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main className="relative z-10 flex-1">
        {page === 'verification' ? (
          <ProductVerificationPage onBackHome={() => navigateHomeSection('#story')} />
        ) : (
          <>
            <HeroSection onReplayIntro={handleReplayIntro} />
            {/* Rising Translucent Crystal-Water Website Curtain Over Dhanbad Hero */}
            <div className="relative z-20 -mt-12 sm:-mt-16 rounded-t-[2.2rem] sm:rounded-t-[3rem] bg-[#F2FBFF]/95 md:bg-[#F2FBFF]/75 md:backdrop-blur-xl border-t border-white/95 shadow-[0_-24px_80px_rgba(10,17,86,0.18)] overflow-x-clip">
              <MineralHeroSection onOpenVerification={openVerificationPage} />
              <RangeSection soundEnabled={soundEnabled} />
              <StorySection onReadMore={openVerificationPage} />
              <WaterExperienceSection />
              <EnquiryAndContactSection />
            </div>
          </>
        )}
      </main>

      <div className="relative z-10">
        <Footer
          onReplayIntro={handleReplayIntro}
          onOpenVerification={openVerificationPage}
        />
      </div>
    </div>
  );
}

export default App;
