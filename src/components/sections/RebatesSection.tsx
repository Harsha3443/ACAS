import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO, REBATES_CONTENT } from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { SafeImage } from '../ui/SafeImage';

export function RebatesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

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
      aria-labelledby="rebates-heading"
      className="scroll-mt-20 relative overflow-hidden bg-charcoal text-ivory py-24 lg:py-36"
    >
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Photograph */}
        <div className="lg:col-span-5">
          <div data-reveal-image className="relative aspect-[4/3] overflow-hidden bg-charcoal-soft lg:aspect-[4/5]">
            <div className="h-full w-full">
              <SafeImage
                src={REBATES_CONTENT.image}
                alt={REBATES_CONTENT.imageAlt}
                className="h-full w-full object-cover object-[50%_28%] saturate-[0.85]"
                fallbackTitle="Government Subsidised Solar & Rebates"
              />
            </div>
          </div>
        </div>

        {/* Statement */}
        <div className="lg:col-span-6 lg:col-start-7" data-reveal-group>
          <h2
            id="rebates-heading"
            data-reveal
            className="font-serif text-[clamp(2.5rem,5vw,5.25rem)] leading-[0.98] tracking-[-0.025em] text-ivory [text-wrap:balance]"
          >
            {REBATES_CONTENT.heading}
          </h2>
          <p data-reveal className="mt-8 max-w-xl text-base leading-relaxed text-ivory/72 lg:text-lg">
            {REBATES_CONTENT.description}
          </p>

          <div data-reveal className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
            <a href="#book-online" onClick={handleGoToQuote} className="btn btn-ivory">
              Check Eligibility &amp; Quote
              <span className="btn-icon">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
            <a
              href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
              className="link-line text-sm font-semibold tabular-nums text-ivory"
            >
              Call {COMPANY_INFO.phones[0]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
