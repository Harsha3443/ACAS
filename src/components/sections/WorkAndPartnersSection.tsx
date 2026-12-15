import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PARTNER_BRANDS, WORK_GALLERY } from '../../data/siteContent';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function WorkAndPartnersSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.js-work-tile', {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.07,
        ease: 'power3.out',
        force3D: true,
        scrollTrigger: {
          trigger: '.js-work-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [leadWork, ...secondaryWorks] = WORK_GALLERY;

  return (
    <section ref={sectionRef} className="bg-[#153C32] text-[#F5F3EB] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
        {/* Selected Installations & Field Work */}
        <div className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                Engineered for Reliability Across Victoria
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#F5F3EB]/75 max-w-md">
              From legacy switchboard modernisations to residential battery storage, hot water heat
              pumps, and architectural lighting.
            </p>
          </div>

          {/* Asymmetric Gallery */}
          <div className="js-work-grid grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Lead Featured Installation */}
            <article className="js-work-tile lg:col-span-6 flex flex-col justify-between bg-[#0E2922] border border-white/12 overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={leadWork.image}
                  alt={leadWork.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={leadWork.title}
                />
              </div>
              <div className="p-6 sm:p-8 space-y-2">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                  {leadWork.title}
                </h3>
                <p className="text-sm text-[#F5F3EB]/80 leading-relaxed">{leadWork.caption}</p>
              </div>
            </article>

            {/* 4 Supporting Installations in 2x2 Grid */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {secondaryWorks.map((item) => (
                <article
                  key={item.id}
                  className="js-work-tile flex flex-col bg-[#0E2922] border border-white/12 overflow-hidden"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={item.title}
                    />
                  </div>
                  <div className="p-5 space-y-1.5">
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F5F3EB]/75 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Partners Ledger (from ACAS Our Partners) */}
        <div className="pt-4 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Our Partners
            </h3>
            <p className="text-sm text-[#F5F3EB]/70">
              Proven solar module, inverter, and energy hardware brands supported by ACAS.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 border-t border-l border-white/12">
            {PARTNER_BRANDS.map((brand) => (
              <div
                key={brand}
                className="border-r border-b border-white/12 px-4 py-5 flex items-center justify-center text-center"
              >
                <span className="font-display text-sm sm:text-base font-semibold tracking-tight text-[#F5F3EB]/90">
                  {brand}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
