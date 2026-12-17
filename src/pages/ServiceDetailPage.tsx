import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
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
      <div className="bg-ivory text-charcoal pt-40 pb-32">
        <div className="shell space-y-8">
          <h1 className="font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.03em]">
            Service Not Found
          </h1>
          <p className="max-w-xl text-base text-charcoal/70">
            The requested service page could not be located. Browse all available services below.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/#book-online" className="btn btn-dark">
              View All Services
              <span className="btn-icon">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
            <Link to="/" className="btn btn-outline-dark">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ivory text-charcoal pt-28 lg:pt-36 pb-24 lg:pb-36">
      <div className="shell">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-charcoal/60">
          <Link to="/" className="link-line hover:text-charcoal transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link to="/#book-online" className="link-line hover:text-charcoal transition-colors">
            Book Online
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-charcoal">{service.title}</span>
        </nav>

        {/* Title */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="lg:col-span-8 font-serif text-[clamp(2.75rem,6.4vw,6.5rem)] leading-[0.95] tracking-[-0.03em] [text-wrap:balance]">
            {service.title}
          </h1>
          <p className="lg:col-span-4 font-serif italic text-2xl text-olive-deep lg:pb-3">{service.subtitle}</p>
        </div>

        {/* Image + details */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="aspect-[4/3] overflow-hidden bg-stone">
              <SafeImage
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                className="h-full w-full object-cover"
                fallbackTitle={service.title}
              />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 flex flex-col gap-10">
            {service.status === 'unavailable' && service.statusNote && (
              <p role="note" className="text-sm leading-relaxed text-charcoal/85">
                {service.statusNote}
              </p>
            )}

            {/* Pricing & duration */}
            <dl className="grid grid-cols-2 gap-y-6">
              <div className="pr-4">
                <dt className="text-sm text-charcoal/55">Rate</dt>
                <dd className="mt-2 font-serif text-4xl leading-none tabular-nums">
                  {service.priceDisplay}{' '}
                  <span className="font-sans text-xs text-charcoal/55">AUD</span>
                </dd>
              </div>
              {service.duration && (
                <div className="pl-4">
                  <dt className="text-sm text-charcoal/55">Duration</dt>
                  <dd className="mt-2 font-serif text-4xl leading-none tabular-nums">{service.duration}</dd>
                </div>
              )}
              {service.locationNote && (
                <div className="pl-4">
                  <dt className="text-sm text-charcoal/55">Base Location</dt>
                  <dd className="mt-2 font-serif text-2xl leading-tight">{service.locationNote}</dd>
                </div>
              )}
            </dl>

            <div className="space-y-4">
              <h2 className="sr-only">Service Description</h2>
              <p className="text-base leading-relaxed text-charcoal/80">{service.description}</p>
            </div>
          </div>
        </div>

        {/* Booking / enquiry */}
        <div className="mt-24 lg:mt-36 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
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

          <aside className="lg:col-span-4 lg:col-start-9 space-y-14">
            <div>
              <h2 className="font-serif text-3xl leading-tight">Contact Details</h2>
              <dl className="mt-6 space-y-4 text-sm">
                <div>
                  <dt className="sr-only">Address</dt>
                  <dd className="mt-2 text-charcoal/85">{COMPANY_INFO.addressShort}</dd>
                </div>
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd className="mt-2">
                    <a href={`mailto:${COMPANY_INFO.email}`} className="link-line text-charcoal/85">
                      {COMPANY_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Phone</dt>
                  <dd className="mt-2 space-y-1 tabular-nums">
                    <a href="tel:0414555144" className="link-line block w-fit text-charcoal/85">
                      {COMPANY_INFO.phones[0]}
                    </a>
                    <a href="tel:0452576050" className="link-line block w-fit text-charcoal/85">
                      {COMPANY_INFO.phones[1]}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="font-serif text-3xl leading-tight">Other Services</h3>
              <ul className="mt-4 text-sm">
                {BOOKABLE_SERVICES.filter((s) => s.slug !== service.slug).map((other) => (
                  <li key={other.slug}>
                    <Link
                      to={`/service-page/${other.slug}`}
                      className="group flex items-center justify-between gap-3 py-2"
                    >
                      <span className="font-serif text-xl transition-transform duration-500 group-hover:translate-x-1">
                        {other.title}
                      </span>
                      <span className="tabular-nums text-charcoal/55">{other.priceDisplay}</span>
                    </Link>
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
