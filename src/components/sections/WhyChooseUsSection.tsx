import { useRef } from 'react';
import { WHY_CHOOSE_US } from '../../data/siteContent';
import { useSectionReveal } from '../../hooks/useSectionReveal';

export function WhyChooseUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-heading"
      className="bg-olive-deep text-ivory py-24 lg:py-36"
    >
      <div className="shell grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4" data-reveal-group>
          <h2
            id="why-heading"
            className="font-serif text-[clamp(3rem,6.5vw,6.5rem)] leading-[0.92] tracking-[-0.03em]"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-reveal="mask" className="block">Why</span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-reveal="mask" className="block italic font-light">Choose Us</span>
            </span>
          </h2>
        </div>

        <div
          className="lg:col-span-7 lg:col-start-6 grid grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 sm:gap-y-16"
          data-reveal-group
        >
          {WHY_CHOOSE_US.map((item) => (
            <div key={item.index} data-reveal>
              <h3 className="font-serif text-[clamp(1.75rem,2.4vw,2.375rem)] leading-tight">{item.title}</h3>
              <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/75">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
