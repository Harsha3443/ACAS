import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, HERITAGE_CONTENT, REBATES_CONTENT } from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function HeritageAndRebatesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.js-rebate-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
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

  const handleGoToQuote = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('book-online');
    if (target) {
      smoothScrollTo(target, -76);
    }
  };

  return (
    <section
      id="rebates"
      ref={sectionRef}
      className="scroll-mt-20 bg-[#F5F3EB] text-[#242A27] py-16 lg:py-24"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-16 lg:space-y-20">
        {/* Top Row: 50+ Years Heritage + Factual Credential Ledger */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 js-rebate-reveal space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#242A27] leading-[1.08] [text-wrap:balance]">
              {HERITAGE_CONTENT.heading}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#242A27]/80 max-w-2xl">
              {HERITAGE_CONTENT.description}
            </p>
          </div>

          <div className="lg:col-span-5 js-rebate-reveal bg-white border border-[#242A27]/12 p-7 sm:p-8">
            <h3 className="font-display text-lg font-semibold text-[#242A27] pb-4 border-b border-[#242A27]/10">
              ACAS Green Energy Technology
            </h3>
            <dl className="divide-y divide-[#242A27]/10 text-sm">
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#242A27]/65">Electrical License</dt>
                <dd className="font-mono font-medium tabular-nums text-[#242A27]">
                  {COMPANY_INFO.recLicense}
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#242A27]/65">Australian Business Number</dt>
                <dd className="font-mono font-medium tabular-nums text-[#242A27]">
                  ABN {COMPANY_INFO.abn}
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#242A27]/65">ServiceSeeking Track Record</dt>
                <dd className="font-mono font-medium tabular-nums text-[#153C32]">
                  {COMPANY_INFO.ratingSummary.score} / 5.0 · {COMPANY_INFO.ratingSummary.count}{' '}
                  Reviews
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#242A27]/65">Registered Base</dt>
                <dd className="font-medium text-[#242A27] text-right">
                  {COMPANY_INFO.locationShort}
                </dd>
              </div>
              <div className="py-3.5 flex items-baseline justify-between gap-4">
                <dt className="text-[#242A27]/65">Member Since</dt>
                <dd className="font-mono tabular-nums text-[#242A27]">
                  {COMPANY_INFO.memberSince}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Row: Government Subsidised Schemes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 js-rebate-reveal space-y-6">
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#242A27] leading-[1.1] [text-wrap:balance]">
                {REBATES_CONTENT.heading}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#242A27]/80 max-w-xl">
                {REBATES_CONTENT.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#book-online"
                onClick={handleGoToQuote}
                className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#153C32] text-[#F5F3EB] hover:bg-[#0E2922] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Check Eligibility &amp; Quote</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
                className="text-sm font-mono tabular-nums text-[#153C32] hover:underline py-2"
              >
                Call {COMPANY_INFO.phones[0]}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 js-rebate-reveal">
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#242A27]">
              <SafeImage
                src={REBATES_CONTENT.image}
                alt={REBATES_CONTENT.imageAlt}
                className="w-full h-full object-cover object-[50%_28%]"
                fallbackTitle="Government Subsidised Solar & Rebates"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
