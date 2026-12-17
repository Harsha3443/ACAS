import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CORE_SERVICES, ServiceItem } from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { SafeImage } from '../ui/SafeImage';

type CategoryFilter = 'All' | ServiceItem['category'];

const FILTERS: CategoryFilter[] = [
  'All',
  'Electrical',
  'Renewable Energy',
  'Compliance & Design',
];

interface ServicesIndexSectionProps {
  onSelectQuoteService?: (serviceTitle: string) => void;
}

interface ServiceRowProps {
  service: ServiceItem;
  active: boolean;
  onActivate: () => void;
  onQuote: (title: string) => void;
}

function ServiceActions({ service, onQuote }: { service: ServiceItem; onQuote: (title: string) => void }) {
  if (service.detailSlug) {
    return (
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link
          to={`/service-page/${service.detailSlug}`}
          className="link-line gap-2 group/link text-sm font-semibold text-charcoal"
        >
          View Service Details &amp; Pricing
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
        <button
          type="button"
          onClick={() => onQuote(service.title)}
          className="link-line py-1 text-sm font-medium text-charcoal/65 hover:text-charcoal transition-colors"
        >
          Book Online
        </button>
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onQuote(service.title)}
      aria-label={`Request Quote for ${service.title}`}
      className="link-line gap-2 group/link text-left text-sm font-semibold text-charcoal"
    >
      <span>
        Request Quote<span className="hidden sm:inline"> for {service.title}</span>
      </span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-500 group-hover/link:translate-x-1"
        aria-hidden="true"
      />
    </button>
  );
}

function ServiceRow({ service, active, onActivate, onQuote }: ServiceRowProps) {
  return (
    <article
      data-reveal
      onMouseEnter={onActivate}
      onFocusCapture={onActivate}
      className="flex gap-4 py-4 sm:gap-7 sm:py-5 lg:py-6"
    >
      {/* Thumbnail on phones and tablets; desktop uses the shared preview */}
      <div className="relative aspect-square w-20 shrink-0 self-start overflow-hidden bg-stone sm:w-32 lg:hidden">
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          className="h-full w-full object-cover"
          fallbackTitle={service.title}
        />
      </div>

      <div className="min-w-0 flex-1">
        <h3
          className={`font-serif text-[clamp(1.5rem,2.3vw,2.375rem)] leading-[1.08] tracking-[-0.015em] [text-wrap:balance] transition-colors duration-500 ${
            active ? 'lg:text-charcoal' : 'lg:text-charcoal/40'
          }`}
        >
          {service.title}
        </h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal/70 lg:text-[0.9375rem]">
          {service.summary}
        </p>
        <div className="mt-3">
          <ServiceActions service={service} onQuote={onQuote} />
        </div>
      </div>
    </article>
  );
}

export function ServicesIndexSection({ onSelectQuoteService }: ServicesIndexSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [activeId, setActiveId] = useState<string>(CORE_SERVICES[0]?.id ?? '');
  useSectionReveal(sectionRef);

  const visibleServices = useMemo(() => {
    if (filter === 'All') return CORE_SERVICES;
    return CORE_SERVICES.filter((s) => s.category === filter);
  }, [filter]);

  const active = visibleServices.find((s) => s.id === activeId) ?? visibleServices[0];

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [filter]);

  const handleQuoteService = (serviceTitle: string) => {
    onSelectQuoteService?.(serviceTitle);
    const target = document.getElementById('enquiry-form') || document.getElementById('book-online');
    if (target) {
      smoothScrollTo(target, -84);
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-ivory text-charcoal pt-8 pb-24 lg:pt-12 lg:pb-32"
    >
      <div className="shell">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10" data-reveal-group>
          <h2
            id="services-heading"
            className="lg:col-span-7 font-serif text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.03em]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-reveal="mask" className="block">
                Our <em className="font-light text-olive-deep">Services</em>
              </span>
            </span>
          </h2>
          <p data-reveal className="lg:col-span-4 lg:col-start-9 max-w-md text-base leading-relaxed text-charcoal/72 lg:pb-3">
            Complete residential, commercial, and industrial electrical and renewable energy
            solutions across Victoria.
          </p>
        </div>

        {/* Discipline filter */}
        <div
          role="tablist"
          aria-label="Filter services by discipline"
          className="mt-8 lg:mt-12 -mx-5 flex items-center gap-x-7 overflow-x-auto whitespace-nowrap px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:gap-y-1 sm:overflow-visible sm:px-0"
        >
          {FILTERS.map((cat) => {
            const selected = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-current={selected}
                onClick={() => setFilter(cat)}
                className={`link-line min-h-[40px] text-sm font-medium transition-colors duration-300 ${
                  selected ? 'text-charcoal' : 'text-charcoal/50 hover:text-charcoal'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="mt-6 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 lg:gap-10">
          {/* Pinned preview (desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-28">
              <div data-reveal-image className="relative aspect-[4/5] max-h-[calc(100vh-9rem)] w-full overflow-hidden bg-stone">
                <div className="absolute inset-0">
                  {CORE_SERVICES.map((service) => (
                    <SafeImage
                      key={service.id}
                      src={service.image}
                      alt={service.id === active?.id ? service.imageAlt : ''}
                      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        service.id === active?.id ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.04]'
                      }`}
                      fallbackTitle={service.title}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Service list */}
          <div className="lg:col-span-7" data-reveal-group>
            {visibleServices.map((service) => (
              <ServiceRow
                key={service.id}
                service={service}
                active={service.id === active?.id}
                onActivate={() => setActiveId(service.id)}
                onQuote={handleQuoteService}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
