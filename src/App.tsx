import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { immediateScrollTop, smoothScrollTo, useLenisScroll } from './hooks/useLenisScroll';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';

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
    <div className="min-h-screen flex flex-col bg-[#F5F3EB] text-[#242A27]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#153C32] focus:text-[#F5F3EB] focus:text-sm focus:font-medium"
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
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
