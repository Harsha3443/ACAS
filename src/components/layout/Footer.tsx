import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { BOOKABLE_SERVICES, COMPANY_INFO } from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { openCookieSettings } from '../../lib/consent';
import { SafeImage } from '../ui/SafeImage';

const SECTION_LINKS = [
  { label: 'Services', id: 'services' },
  { label: 'Rebates', id: 'rebates' },
  { label: 'Team', id: 'team' },
  { label: 'Reviews', id: 'reviews' },
] as const;

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id);
    if (target) smoothScrollTo(target, -76);
  };

  return (
    <footer className="bg-ink text-ivory">
      <div className="shell pt-20 lg:pt-28">
        <div className="grid grid-cols-1 gap-14 pb-16 md:grid-cols-12 md:gap-8 lg:pb-24">
          {/* Brand */}
          <div className="md:col-span-5 lg:col-span-4 space-y-7">
            <div className="inline-block rounded-sm bg-ivory px-3 py-2">
              <SafeImage
                src={COMPANY_INFO.logoSrc}
                alt="ACAS Green Energy Technology logo"
                className="h-9 w-auto object-contain"
                fallbackTitle="ACAS Green Energy Technology"
              />
            </div>
            <p className="max-w-sm font-serif text-2xl leading-snug text-ivory/85">
              Serving Victorian homes and businesses with electrical excellence since 1971 and
              renewable energy solutions since 2018.
            </p>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation" className="md:col-span-3 lg:col-span-2 lg:col-start-5">
            <ul className="space-y-3 text-sm text-ivory/80">
              <li>
                <Link to="/" className="link-line hover:text-ivory transition-colors">
                  Home
                </Link>
              </li>
              {SECTION_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => goToSection(e, item.id)}
                    className="link-line hover:text-ivory transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/#book-online" className="link-line hover:text-ivory transition-colors">
                  Book Online &amp; Get a Free Quote
                </Link>
              </li>
            </ul>
          </nav>

          {/* Service pages */}
          <nav aria-label="Service pages" className="md:col-span-4 lg:col-span-3">
            <ul className="space-y-3 text-sm text-ivory/80">
              {BOOKABLE_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/service-page/${service.slug}`}
                    className="link-line hover:text-ivory transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <address className="md:col-span-12 lg:col-span-3 lg:col-start-10 not-italic">
            <ul className="space-y-3 text-sm text-ivory/80">
              <li className="leading-relaxed">{COMPANY_INFO.addressFull}</li>
              <li className="flex flex-wrap gap-x-5 gap-y-1 tabular-nums">
                <a href="tel:0414555144" className="link-line hover:text-ivory transition-colors">
                  {COMPANY_INFO.phones[0]}
                </a>
                <a href="tel:0452576050" className="link-line hover:text-ivory transition-colors">
                  {COMPANY_INFO.phones[1]}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY_INFO.email}`} className="link-line hover:text-ivory transition-colors">
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        {/* Policies */}
        <nav aria-label="Legal" className="pb-8">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-ivory/75">
            <li>
              <Link to="/privacy-policy" className="link-line hover:text-ivory transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions" className="link-line hover:text-ivory transition-colors">
                Terms &amp; Conditions
              </Link>
            </li>
            <li>
              <Link to="/cookie-policy" className="link-line hover:text-ivory transition-colors">
                Cookie Policy
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openCookieSettings}
                className="link-line hover:text-ivory transition-colors"
              >
                Cookie settings
              </button>
            </li>
          </ul>
        </nav>

        {/* Legal line */}
        <div className="flex flex-col gap-5 pb-10 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>{COMPANY_INFO.copyright}</p>
          <p className="flex flex-wrap gap-x-5 gap-y-1 tabular-nums">
            <span>{COMPANY_INFO.recLicense}</span>
            <span>ABN {COMPANY_INFO.abn}</span>
            <span>{COMPANY_INFO.locationShort}</span>
            <span>
              {COMPANY_INFO.ratingSummary.score} / 5.0 · {COMPANY_INFO.ratingSummary.count} Verified Reviews
            </span>
          </p>
          <button
            type="button"
            onClick={() => smoothScrollTo(0, 0)}
            className="link-line inline-flex w-fit items-center gap-2 text-ivory/70 hover:text-ivory"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
