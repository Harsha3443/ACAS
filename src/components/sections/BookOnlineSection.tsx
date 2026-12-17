import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  BOOKABLE_SERVICES,
  COMPANY_INFO,
  CONVERSION_CTA,
  HERO_CONTENT,
} from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { SafeImage } from '../ui/SafeImage';
import { QuoteEnquiryForm, ServiceRequest } from './QuoteEnquiryForm';

interface BookOnlineSectionProps {
  serviceRequest: ServiceRequest | null;
  onSelectService: (serviceTitle: string) => void;
}

export function BookOnlineSection({
  serviceRequest,
  onSelectService,
}: BookOnlineSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  const handleSelectForEnquiry = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const target = document.getElementById('enquiry-form');
    if (target) {
      smoothScrollTo(target, -84);
    }
  };

  const scrollToForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('enquiry-form');
    if (target) smoothScrollTo(target, -84);
  };

  return (
    <section
      id="book-online"
      ref={sectionRef}
      aria-labelledby="book-heading"
      className="scroll-mt-20 relative bg-charcoal text-ivory"
    >
      {/* ── Photographic closing statement ─────────────────── */}
      <div className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-parallax="7" className="absolute -inset-y-[12%] inset-x-0">
            <SafeImage
              src={HERO_CONTENT.heroImage}
              alt=""
              className="h-full w-full object-cover object-[60%_50%]"
            />
          </div>
          <div className="absolute inset-0 bg-charcoal/70" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,27,25,0.35)_0%,rgba(23,27,25,0)_40%,rgba(23,27,25,1)_100%)]" />
        </div>

        <div className="shell pt-28 pb-24 lg:pt-40 lg:pb-36">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end" data-reveal-group>
            <h2
              id="book-heading"
              data-reveal
              className="lg:col-span-8 font-serif text-[clamp(2.75rem,6.8vw,7rem)] leading-[0.95] tracking-[-0.03em] [text-wrap:balance]"
            >
              {CONVERSION_CTA.heading}
            </h2>
            <div className="lg:col-span-4 space-y-8" data-reveal>
              <p className="max-w-md text-base leading-relaxed text-ivory/78">{CONVERSION_CTA.description}</p>
              <a href="#enquiry-form" onClick={scrollToForm} className="btn btn-ivory">
                {CONVERSION_CTA.ctaLabel}
                <span className="btn-icon">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Direct contact */}
          <div data-reveal className="mt-14 lg:mt-22 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-14">
            <a
              href="tel:0414555144"
              className="py-2 font-serif text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none tabular-nums transition-colors hover:text-stone"
            >
              {COMPANY_INFO.phones[0]}
            </a>
            <a
              href="tel:0452576050"
              className="py-2 font-serif text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none tabular-nums transition-colors hover:text-stone"
            >
              {COMPANY_INFO.phones[1]}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="break-all py-2 font-serif text-[clamp(1.75rem,2.6vw,2.5rem)] leading-none transition-colors hover:text-stone"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      <div className="shell pb-24 lg:pb-36">
        {/* ── Bookable services ─────────────────────────────── */}
        <div className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-end sm:justify-between" data-reveal-group>
          <h3 data-reveal className="font-serif text-[clamp(2.25rem,3.6vw,3.5rem)] leading-none">
            Book Online
          </h3>
          <p data-reveal className="max-w-md text-sm leading-relaxed text-ivory/60">
            Select a listed inspection or drafting service, or submit a custom quote enquiry below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-16 md:grid-cols-3 md:gap-8 lg:gap-10">
          {BOOKABLE_SERVICES.map((service) => (
            <article key={service.slug} className="group flex flex-col" data-reveal-group>
              <Link
                to={`/service-page/${service.slug}`}
                data-reveal-image
                className="relative block aspect-[4/3] overflow-hidden bg-charcoal-soft"
                tabIndex={-1}
                aria-hidden="true"
              >
                <div className="img-zoom h-full w-full">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover"
                    fallbackTitle={service.title}
                  />
                </div>
              </Link>

              <div data-reveal className="mt-6 flex items-baseline justify-between gap-6">
                <h4 className="font-serif text-[1.875rem] leading-[1.05] md:min-h-[4rem]">
                  <Link
                    to={`/service-page/${service.slug}`}
                    className="transition-colors duration-300 hover:text-stone"
                  >
                    {service.title}
                  </Link>
                </h4>
                <p className="shrink-0 text-right">
                  <span className="block font-serif text-3xl leading-none tabular-nums">{service.priceDisplay}</span>
                  <span className="mt-1.5 block text-xs text-ivory/50">
                    AUD{service.duration ? ` · ${service.duration}` : ''}
                  </span>
                </p>
              </div>

              <p data-reveal className="mt-4 flex-1 text-sm leading-relaxed text-ivory/62 max-md:line-clamp-4">
                {service.description}
              </p>

              <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                <button
                  type="button"
                  onClick={() => handleSelectForEnquiry(service.title)}
                  className="btn btn-sm btn-ivory"
                >
                  {service.status === 'available' ? 'Book Now' : 'Enquire Now'}
                </button>
                <Link
                  to={`/service-page/${service.slug}`}
                  className="link-line group/link gap-1.5 text-sm font-semibold text-ivory"
                >
                  Details
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* ── Enquiry form + contact details ─────────────────── */}
        <div
          id="enquiry-form"
          className="scroll-mt-24 mt-28 lg:mt-40 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-7">
            <QuoteEnquiryForm serviceRequest={serviceRequest} tone="dark" />
          </div>

          <aside className="lg:col-span-4 lg:col-start-9 lg:pt-3">
            <h3 className="font-serif text-[2rem] leading-tight">{COMPANY_INFO.brandFull}</h3>
            <address className="mt-8 space-y-5 not-italic text-sm leading-relaxed text-ivory/80">
              <p>{COMPANY_INFO.addressFull}</p>
              <p>
                <a href={`mailto:${COMPANY_INFO.email}`} className="link-line hover:text-ivory">
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p className="tabular-nums text-ivory/60">
                {COMPANY_INFO.recLicense} · ABN {COMPANY_INFO.abn}
              </p>
            </address>
          </aside>
        </div>
      </div>
    </section>
  );
}
