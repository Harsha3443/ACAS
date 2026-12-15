import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { BOOKABLE_SERVICES, COMPANY_INFO, CONVERSION_CTA } from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { SafeImage } from '../ui/SafeImage';
import { QuoteEnquiryForm } from './QuoteEnquiryForm';

interface BookOnlineSectionProps {
  selectedService: string;
  onSelectService: (serviceTitle: string) => void;
}

export function BookOnlineSection({
  selectedService,
  onSelectService,
}: BookOnlineSectionProps) {
  const handleSelectForEnquiry = (serviceTitle: string) => {
    onSelectService(serviceTitle);
    const target = document.getElementById('enquiry-form');
    if (target) {
      smoothScrollTo(target, -84);
    }
  };

  return (
    <section
      id="book-online"
      className="scroll-mt-20 bg-[#242A27] text-[#F5F3EB] py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16">
        {/* Top Conversion Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-4">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
              {CONVERSION_CTA.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#F5F3EB]/80 max-w-2xl">
              {CONVERSION_CTA.description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-x-6 gap-y-2 text-sm font-mono tabular-nums text-[#F5F3EB]/88">
            <a
              href="tel:0414555144"
              className="inline-flex items-center gap-2 hover:text-white transition-colors py-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#A7B58A]" aria-hidden="true" />
              <span>{COMPANY_INFO.phones[0]}</span>
            </a>
            <a
              href="tel:0452576050"
              className="inline-flex items-center gap-2 hover:text-white transition-colors py-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#A7B58A]" aria-hidden="true" />
              <span>{COMPANY_INFO.phones[1]}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-2 hover:text-white transition-colors py-1 font-sans"
            >
              <Mail className="w-3.5 h-3.5 text-[#A7B58A]" aria-hidden="true" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Bookable Services Row */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Book Online
            </h3>
            <p className="text-sm text-[#F5F3EB]/75">
              Select a listed inspection or drafting service, or submit a custom quote enquiry
              below.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {BOOKABLE_SERVICES.map((service) => (
              <article
                key={service.slug}
                className="bg-[#F5F3EB] text-[#242A27] border border-white/15 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <Link
                    to={`/service-page/${service.slug}`}
                    className="block aspect-[4/3] overflow-hidden bg-[#153C32]"
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                      fallbackTitle={service.title}
                    />
                  </Link>
                  <div className="p-6 sm:p-7 space-y-3">
                    <h4 className="font-display text-xl sm:text-2xl font-bold text-[#242A27] md:min-h-[3.75rem]">
                      <Link
                        to={`/service-page/${service.slug}`}
                        className="hover:text-[#153C32] transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h4>
                    <p className="font-mono text-lg font-semibold tabular-nums text-[#153C32]">
                      {service.priceDisplay}{' '}
                      <span className="text-xs font-sans font-normal text-[#242A27]/65">
                        AUD{service.duration ? ` · ${service.duration}` : ''}
                      </span>
                    </p>
                    <p className="text-sm leading-relaxed text-[#242A27]/78">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 pb-7 pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectForEnquiry(service.title)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 whitespace-nowrap min-h-[44px]"
                  >
                    <span>{service.status === 'available' ? 'Book Now' : 'Enquire Now'}</span>
                  </button>
                  <Link
                    to={`/service-page/${service.slug}`}
                    className="group inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-medium border border-[#242A27]/25 text-[#242A27] hover:bg-[#242A27] hover:text-[#F5F3EB] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap min-h-[44px]"
                  >
                    <span>Details</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Enquiry & Free Quote Form + Direct Contact Sidebar */}
        <div
          id="enquiry-form"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
        >
          <div className="lg:col-span-8">
            <QuoteEnquiryForm defaultService={selectedService} />
          </div>

          <aside className="lg:col-span-4 bg-[#153C32] text-[#F5F3EB] p-7 sm:p-9 space-y-6 border border-white/10">
            <div className="pb-5 border-b border-white/15">
              <h3 className="font-display text-2xl font-bold text-white">
                {COMPANY_INFO.brandFull}
              </h3>
            </div>

            <ul className="space-y-4 text-sm text-[#F5F3EB]/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#A7B58A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.addressFull}</span>
              </li>
              <li className="flex items-start gap-3 font-mono tabular-nums">
                <Phone className="w-4 h-4 text-[#A7B58A] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <a href="tel:0414555144" className="block hover:text-white">
                    {COMPANY_INFO.phones[0]}
                  </a>
                  <a href="tel:0452576050" className="block hover:text-white">
                    {COMPANY_INFO.phones[1]}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#A7B58A] shrink-0" aria-hidden="true" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>

            <div className="pt-4 border-t border-white/15 text-xs font-mono tabular-nums text-[#A7B58A] space-y-1">
              <p>{COMPANY_INFO.recLicense}</p>
              <p>ABN {COMPANY_INFO.abn}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
