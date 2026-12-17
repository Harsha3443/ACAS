import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { immediateScrollTop, smoothScrollTo, useLenisScroll } from './hooks/useLenisScroll';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { LegalPage } from './pages/LegalPage';
import { CookieBanner } from './components/layout/CookieBanner';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        setTimeout(() => smoothScrollTo(target, -76), 60);
        return;
      }
    }
    immediateScrollTop();
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  useLenisScroll();

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-charcoal focus:text-ivory focus:text-sm focus:font-medium focus:rounded-full"
      >
        Skip to Main Content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        <ScrollManager />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book-online" element={<Navigate to="/#book-online" replace />} />
          <Route path="/service-page/:slug" element={<ServiceDetailPage />} />
          <Route path="/privacy-policy" element={<LegalPage key="privacy" doc="privacy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage key="terms" doc="terms" />} />
          <Route path="/cookie-policy" element={<LegalPage key="cookies" doc="cookies" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
