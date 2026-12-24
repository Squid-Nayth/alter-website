import React, { useEffect, useState } from 'react';
import { AlterChatbotWidget } from './components/AlterChatbotWidget';
import { DemoModal } from './components/DemoModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ModulesExplorerSection } from './components/ModulesExplorerSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { SubPageView } from './components/SubPageView';
import { ValueFlowSection } from './components/ValueFlowSection';
import { useLiquidGlass } from './hooks/useLiquidGlass';
import type { PageId } from './data/navigationData';

const PAGE_IDS: PageId[] = [
  'home',
  'produit',
  'aide',
  'enterprise',
  'tarifs',
  'ressources-nouveautes',
  'ressources-temoignages',
  'ressources-webinars',
  'ressources-modeles',
  'ressources-academy',
  'ressources-blog',
  'ressources-pme',
  'ressources-startup',
  'ressources-devs',
  'legal',
];

const getPageFromLocation = (): PageId => {
  const hash = window.location.hash.replace(/^#\/?/, '');
  if (PAGE_IDS.includes(hash as PageId)) return hash as PageId;
  const path = window.location.pathname.replace(/^\/+/, '').replace(/\/+$/, '');
  if (PAGE_IDS.includes(path as PageId)) return path as PageId;
  return 'home';
};

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark'),
  );
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromLocation);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('growth');

  useLiquidGlass([currentPage, isDark]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.classList.toggle('light', !isDark);
    root.style.backgroundColor = isDark ? '#090a10' : '#f6f7f9';
    try {
      localStorage.setItem('alter-site-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  useEffect(() => {
    const syncPage = () => setCurrentPage(getPageFromLocation());
    window.addEventListener('popstate', syncPage);
    window.addEventListener('hashchange', syncPage);
    return () => {
      window.removeEventListener('popstate', syncPage);
      window.removeEventListener('hashchange', syncPage);
    };
  }, []);

  const navigate = (page: PageId) => {
    const targetHash = page === 'home' ? '' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDemo = (planId = 'growth') => {
    setSelectedPlan(planId);
    setDemoModalOpen(true);
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="alter-dot-bg" aria-hidden="true" />

      <Navbar
        currentPage={currentPage}
        isDark={isDark}
        onNavigate={navigate}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenDemo={() => openDemo('growth')}
      />

      <main>
        {currentPage === 'home' ? (
          <>
            <HeroSection onOpenDemo={() => openDemo('growth')} />
            <ValueFlowSection />
            <ModulesExplorerSection onRequestModuleDemo={() => openDemo('growth')} />
            <PricingSection onSelectPlan={(planId) => openDemo(planId)} />
            <FaqSection />
          </>
        ) : (
          <SubPageView
            page={currentPage}
            onNavigate={navigate}
            onOpenDemo={(planId) => openDemo(planId ?? 'growth')}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onOpenDemo={() => openDemo('growth')} />

      <AlterChatbotWidget onOpenDemo={() => openDemo('growth')} />

      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialPlan={selectedPlan}
      />
    </div>
  );
};

export default App;
