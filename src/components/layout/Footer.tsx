import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BOOKABLE_SERVICES, COMPANY_INFO } from '../../data/siteContent';
import { SafeImage } from '../ui/SafeImage';

export function Footer() {
  return (
    <footer className="bg-[#1B201E] text-[#F5F3EB]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 pb-10">
          {/* Brand & Legal Credentials */}
          <div className="md:col-span-5 space-y-6">
            <div className="inline-block bg-white px-4 py-2.5">
              <SafeImage
                src={COMPANY_INFO.logoSrc}
                alt="ACAS Green Energy Technology logo"
                className="h-12 w-auto object-contain"
                fallbackTitle="ACAS Green Energy Technology"
              />
            </div>

            <p className="text-sm leading-relaxed text-[#F5F3EB]/75 max-w-md">
              Serving Victorian homes and businesses with electrical excellence since 1971 and
              renewable energy solutions since 2018.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono tabular-nums text-[#A7B58A]">
              <span>{COMPANY_INFO.recLicense}</span>
              <span aria-hidden="true">/</span>
              <span>ABN {COMPANY_INFO.abn}</span>
              <span aria-hidden="true">/</span>
              <span>{COMPANY_INFO.locationShort}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm text-[#F5F3EB]/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/#book-online" className="hover:text-white transition-colors">
                  Book Online &amp; Get a Free Quote
                </Link>
              </li>
              {BOOKABLE_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/service-page/${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              Contact Details
            </h2>
            <ul className="space-y-3 text-sm text-[#F5F3EB]/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#A7B58A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.addressFull}</span>
              </li>
              <li className="flex items-center gap-3 font-mono tabular-nums">
                <Phone className="w-4 h-4 text-[#A7B58A] shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href="tel:0414555144"
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.phones[0]}
                  </a>
                  <span className="text-white/30" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href="tel:0452576050"
                    className="hover:text-white transition-colors"
                  >
                    {COMPANY_INFO.phones[1]}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#A7B58A] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F3EB]/60">
          <p>{COMPANY_INFO.copyright}</p>
          <p className="font-mono tabular-nums">
            {COMPANY_INFO.ratingSummary.score} / 5.0 · {COMPANY_INFO.ratingSummary.count} Verified
            Reviews
          </p>
        </div>
      </div>
    </footer>
  );
}
