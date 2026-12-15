import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { CORE_SERVICES, ServiceItem } from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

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

export function ServicesIndexSection({ onSelectQuoteService }: ServicesIndexSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [activeId, setActiveId] = useState<string>(CORE_SERVICES[0].id);

  const visibleServices = useMemo(() => {
    if (filter === 'All') return CORE_SERVICES;
    return CORE_SERVICES.filter((s) => s.category === filter);
  }, [filter]);

  const activeService = useMemo(() => {
    return (
      visibleServices.find((s) => s.id === activeId) ??
      visibleServices[0] ??
      CORE_SERVICES[0]
    );
  }, [visibleServices, activeId]);

  useEffect(() => {
    if (!visibleServices.some((s) => s.id === activeId) && visibleServices[0]) {
      setActiveId(visibleServices[0].id);
    }
  }, [visibleServices, activeId]);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [filter, activeId]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.js-services-head', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
      className="scroll-mt-20 bg-white text-[#242A27] py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header + Category Tabs */}
        <div className="js-services-head flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#242A27] [text-wrap:balance]">
              Our Services
            </h2>
            <p className="text-base text-[#242A27]/75">
              Complete residential, commercial, and industrial electrical and renewable energy
              solutions across Victoria.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F3EB] border border-[#242A27]/10 self-start"
          >
            {FILTERS.map((cat) => {
              const selected = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(cat)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 min-h-[40px] ${
                    selected
                      ? 'bg-[#153C32] text-[#F5F3EB] shadow-xs'
                      : 'text-[#242A27]/75 hover:text-[#242A27] hover:bg-white/70'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split: Clean Service List + Sticky Visual Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 items-start">
          <div className="lg:col-span-7 divide-y divide-[#242A27]/12 border-b border-[#242A27]/12">
            {visibleServices.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <div
                  key={service.id}
                  className={`transition-colors duration-150 ${
                    isActive ? 'bg-[#F5F3EB]/75' : 'hover:bg-[#F5F3EB]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-expanded={isActive}
                    className="w-full text-left py-6 px-4 sm:px-6 flex items-start justify-between gap-6 min-h-[44px]"
                  >
                    <div className="space-y-2">
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-[#242A27] leading-snug">
                        {service.title}
                      </h3>
                      {isActive && (
                        <p className="text-sm leading-relaxed text-[#242A27]/80 pt-1 max-w-xl">
                          {service.summary}
                        </p>
                      )}
                    </div>

                    <ChevronRight
                      aria-hidden="true"
                      className={`w-4 h-4 shrink-0 mt-1.5 transition-transform duration-200 ${
                        isActive ? 'rotate-90 text-[#153C32]' : 'text-[#242A27]/40'
                      }`}
                    />
                  </button>

                  {isActive && (
                    <div className="px-4 sm:px-6 pb-6 flex flex-wrap items-center gap-4">
                      {service.detailSlug ? (
                        <Link
                          to={`/service-page/${service.detailSlug}`}
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#153C32] hover:underline py-1"
                        >
                          <span>View Service Details &amp; Pricing</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleQuoteService(service.title)}
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#153C32] hover:underline py-1"
                        >
                          <span>Request Quote for {service.title}</span>
                          <ArrowUpRight
                            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Spotlight Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#242A27] border border-[#242A27]/12">
              <SafeImage
                key={activeService.image}
                src={activeService.image}
                alt={activeService.imageAlt}
                className="w-full h-full object-cover transition-opacity duration-200"
                fallbackTitle={activeService.title}
              />
            </div>

            <div className="space-y-3 border-t border-[#242A27]/12 pt-5">
              <h4 className="font-display text-xl font-bold text-[#242A27]">
                {activeService.title}
              </h4>
              <p className="text-sm leading-relaxed text-[#242A27]/80">{activeService.summary}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                {activeService.detailSlug ? (
                  <Link
                    to={`/service-page/${activeService.detailSlug}`}
                    className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>Open Service Page</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleQuoteService(activeService.title)}
                    className="group inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
                  >
                    <span>Get a Free Quote</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleQuoteService(activeService.title)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#242A27]/25 text-[#242A27] hover:bg-[#153C32] hover:text-[#F5F3EB] hover:border-[#153C32] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Book Online</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
