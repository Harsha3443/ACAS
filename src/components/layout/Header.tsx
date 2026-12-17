import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { COMPANY_INFO } from '../../data/siteContent';

const NAV_LINKS = [
  { label: 'Services', href: '/#services', sectionId: 'services' },
  { label: 'Rebates', href: '/#rebates', sectionId: 'rebates' },
  { label: 'Team', href: '/#team', sectionId: 'team' },
  { label: 'Reviews', href: '/#reviews', sectionId: 'reviews' },
  { label: 'Book Online', href: '/#book-online', sectionId: 'book-online' },
] as const;

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  // Lock page scroll while the full-screen mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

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

  const transparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,color] duration-500 ${
        transparent ? 'bg-transparent text-charcoal' : 'bg-charcoal/[0.94] backdrop-blur-md text-ivory'
      }`}
    >
      <div className="shell animate-nav-in">
        <div
          className={`flex items-center justify-between gap-8 transition-[height] duration-500 ${
            transparent ? 'h-20 lg:h-24' : 'h-16 lg:h-[4.5rem]'
          }`}
        >
          {/* Wordmark */}
          <Link
            to="/"
            className={`relative z-10 inline-flex flex-col whitespace-nowrap shrink-0 text-ivory ${
              transparent ? '[text-shadow:0_0_18px_rgba(0,0,0,0.65),0_1px_3px_rgba(0,0,0,0.55)]' : ''
            }`}
            aria-label="ACAS Green Energy Technology Home"
          >
            <span className="font-serif text-[1.75rem] lg:text-[2rem] leading-none tracking-[0.02em]">
              {COMPANY_INFO.brandShort}
            </span>
            <span className="mt-1 font-sans text-[0.625rem] font-semibold uppercase leading-none tracking-[0.14em]">
              Green Energy Technology
            </span>
          </Link>

          {/* Primary navigation */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-7 lg:gap-10 text-[0.8125rem] font-medium tracking-[0.02em]">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.href}
                    onClick={(e) => handleSectionClick(e, item.sectionId)}
                    className="link-line py-1 opacity-85 hover:opacity-100 transition-opacity transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2 shrink-0">
            <Link
              to="/#book-online"
              onClick={(e) => handleSectionClick(e, 'book-online')}
              aria-label="Get a free quote"
              className={`btn btn-sm max-sm:px-4 ${mobileOpen ? 'max-md:hidden' : ''} ${
                transparent ? 'btn-dark' : 'btn-ivory'
              }`}
            >
              <span className="sm:hidden">Quote</span>
              <span className="hidden sm:inline">Free Quote</span>
              <ArrowUpRight className="hidden w-4 h-4 -mr-1 sm:block" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden relative inline-flex items-center justify-center w-11 h-11 -mr-2"
            >
              <span className="sr-only">Menu</span>
              <span aria-hidden="true" className="relative block w-6 h-3">
                <span
                  className={`absolute left-0 right-0 h-px bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? 'top-1/2 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 h-px bg-current transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileOpen ? 'top-1/2 -rotate-45' : 'top-full'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>

      {/* Full-screen mobile navigation (outside <header> so its fixed positioning is viewport-relative) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-charcoal text-ivory overflow-y-auto"
            data-lenis-prevent
          >
            <div className="shell flex min-h-full flex-col justify-between pt-8 pb-10">
              <ul>
                {NAV_LINKS.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.06 + i * 0.05 }}
                    className=""
                  >
                    <Link
                      to={item.href}
                      onClick={(e) => handleSectionClick(e, item.sectionId)}
                      className="flex items-baseline py-3 min-h-[44px]"
                    >
                      <span className="font-serif text-[2.5rem] leading-none">{item.label}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.35 }}
                className="pt-10 space-y-6"
              >
                <Link
                  to="/#book-online"
                  onClick={(e) => handleSectionClick(e, 'book-online')}
                  className="btn btn-ivory w-full"
                >
                  Get a Free Quote
                  <span className="btn-icon">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
                <div className="flex flex-wrap justify-between gap-3 text-sm text-ivory/65 tabular-nums">
                  <a href="tel:0414555144" className="py-2">{COMPANY_INFO.phones[0]}</a>
                  <a href="tel:0452576050" className="py-2">{COMPANY_INFO.phones[1]}</a>
                </div>
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
