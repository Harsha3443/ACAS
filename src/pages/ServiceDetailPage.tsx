import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ChevronRight, Mail, MapPin, Phone } from 'lucide-react';
import { BOOKABLE_SERVICES, COMPANY_INFO, getBookableServiceBySlug } from '../data/siteContent';
import { SafeImage } from '../components/ui/SafeImage';
import { QuoteEnquiryForm } from '../components/sections/QuoteEnquiryForm';

export function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const service = getBookableServiceBySlug(slug);

  useEffect(() => {
    if (service) {
      document.title = `${service.title} | ACAS Green Energy Technology`;
    } else {
      document.title = 'Service Not Found | ACAS Green Energy Technology';
    }
  }, [service]);

  if (!service) {
    return (
      <div className="bg-[#F5F3EB] text-[#242A27] pt-32 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-6">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">Service Not Found</h1>
          <p className="text-base text-[#242A27]/75 max-w-xl">
            The requested service page could not be located. Browse all available services below.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/#book-online"
              className="px-6 py-3 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#1f5345] hover:-translate-y-0.5 hover:shadow-md transition-all duration-300 min-h-[44px] inline-flex items-center"
            >
              View All Services
            </Link>
            <Link
              to="/"
              className="px-6 py-3 text-sm font-medium border border-[#242A27]/25 text-[#242A27] hover:bg-[#242A27]/5 hover:border-[#242A27]/50 hover:-translate-y-0.5 transition-all duration-300 min-h-[44px] inline-flex items-center"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F5F3EB] text-[#242A27] pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#242A27]/65">
          <Link to="/" className="hover:text-[#153C32] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link to="/#book-online" className="hover:text-[#153C32] transition-colors">
            Book Online
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-[#242A27] font-medium">{service.title}</span>
        </nav>

        {/* Service Header & Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch pb-14 border-b border-[#242A27]/12">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#242A27] [text-wrap:balance]">
                {service.title}
              </h1>
              <p className="text-lg text-[#242A27]/80">{service.subtitle}</p>
            </div>

            {service.status === 'unavailable' && service.statusNote && (
              <div
                role="note"
                className="flex items-start gap-3 p-4 bg-white border border-[#242A27]/20 text-sm text-[#242A27]"
              >
                <AlertCircle className="w-5 h-5 text-[#153C32] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{service.statusNote}</span>
              </div>
            )}

            {/* Pricing & Duration Ledger */}
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-6 py-5 border-y border-[#242A27]/12">
              <div>
                <dt className="text-xs text-[#242A27]/60">Rate</dt>
                <dd className="font-mono text-2xl font-semibold tabular-nums text-[#153C32]">
                  {service.priceDisplay}{' '}
                  <span className="text-xs font-sans font-normal text-[#242A27]/65">AUD</span>
                </dd>
              </div>
              {service.duration && (
                <div>
                  <dt className="text-xs text-[#242A27]/60">Duration</dt>
                  <dd className="font-mono text-xl font-medium tabular-nums text-[#242A27]">
                    {service.duration}
                  </dd>
                </div>
              )}
              {service.locationNote && (
                <div>
                  <dt className="text-xs text-[#242A27]/60">Base Location</dt>
                  <dd className="text-base font-medium text-[#242A27]">{service.locationNote}</dd>
                </div>
              )}
            </dl>

            {/* Service Description */}
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#242A27]">
                Service Description
              </h2>
              <p className="text-base leading-relaxed text-[#242A27]/82">{service.description}</p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[320px] bg-[#242A27] border border-[#242A27]/12 overflow-hidden">
              <SafeImage
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover"
                fallbackTitle={service.title}
              />
            </div>
          </div>
        </div>

        {/* Booking / Enquiry Form + Contact Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <QuoteEnquiryForm
              defaultService={service.title}
              heading={
                service.status === 'available'
                  ? `Book ${service.title}`
                  : `Enquire About ${service.title}`
              }
              subheading="Submit your preferred schedule and property location in Victoria."
            />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#242A27]/12 p-7 space-y-5">
              <h2 className="font-display text-xl font-bold text-[#242A27] pb-4 border-b border-[#242A27]/10">
                Contact Details
              </h2>
              <ul className="space-y-3.5 text-sm text-[#242A27]/82">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#153C32] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{COMPANY_INFO.addressShort}</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#153C32] shrink-0" aria-hidden="true" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:underline">
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li className="flex items-start gap-3 font-mono tabular-nums">
                  <Phone className="w-4 h-4 text-[#153C32] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <a href="tel:0414555144" className="block hover:underline">
                      {COMPANY_INFO.phones[0]}
                    </a>
                    <a href="tel:0452576050" className="block hover:underline">
                      {COMPANY_INFO.phones[1]}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-[#242A27]/12 p-7 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#242A27]">
                Other Services
              </h3>
              <ul className="divide-y divide-[#242A27]/10 text-sm">
                {BOOKABLE_SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
                  <li key={other.slug} className="py-2.5 flex items-center justify-between gap-3">
                    <Link
                      to={`/service-page/${other.slug}`}
                      className="font-medium text-[#242A27] hover:text-[#153C32]"
                    >
                      {other.title}
                    </Link>
                    <span className="font-mono text-xs tabular-nums text-[#242A27]/65">
                      {other.priceDisplay}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
