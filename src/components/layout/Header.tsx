import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { smoothScrollTo } from '../../hooks/useLenisScroll';

const NAV_LINKS = [
  { label: 'Services', href: '/#services', sectionId: 'services' },
  { label: 'Rebates', href: '/#rebates', sectionId: 'rebates' },
  { label: 'Team', href: '/#team', sectionId: 'team' },
  { label: 'Reviews', href: '/#reviews', sectionId: 'reviews' },
  { label: 'Book Online', href: '/#book-online', sectionId: 'book-online' },
] as const;

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      smoothScrollTo(target, -76);
    }
  };

  const overHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        overHero
          ? 'bg-transparent text-[#F5F3EB]'
          : 'bg-[#F5F3EB]/95 text-[#242A27] backdrop-blur-md border-b border-[#242A27]/10'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark lockup */}
        <Link
          to="/"
          className="inline-flex flex-col leading-none whitespace-nowrap shrink-0 focus-visible:outline-2"
          aria-label="ACAS Green Energy Technology Home"
        >
          <span className="font-display text-xl lg:text-2xl font-bold tracking-tight">
            ACAS
          </span>
          <span className="text-[10px] lg:text-[11px] font-medium tracking-[0.03em] opacity-85 mt-0.5">
            Green Energy Technology
          </span>
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              onClick={(e) => handleSectionClick(e, item.sectionId)}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-current/70 transition-colors duration-150"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA + Mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/#book-online"
            onClick={(e) => handleSectionClick(e, 'book-online')}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold tracking-tight whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 ${
              overHero
                ? 'bg-[#F5F3EB] text-[#153C32] hover:bg-white hover:shadow-md'
                : 'bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] hover:shadow-md'
            }`}
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 transition-colors ${
              overHero
                ? 'text-[#F5F3EB] hover:bg-white/10'
                : 'text-[#242A27] hover:bg-[#242A27]/5'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#F5F3EB] text-[#242A27] border-b border-[#242A27]/12 px-5 pb-6 pt-2"
          >
            <div className="flex flex-col divide-y divide-[#242A27]/10">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={(e) => handleSectionClick(e, item.sectionId)}
                  className="py-3.5 text-base font-medium text-[#242A27] hover:text-[#153C32] min-h-[44px] flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="pt-4">
              <Link
                to="/#book-online"
                onClick={(e) => handleSectionClick(e, 'book-online')}
                className="w-full inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] transition-colors min-h-[44px]"
              >
                Get a Free Quote
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
