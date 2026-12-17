import { useRef } from 'react';
import { COMPANY_INFO, HERITAGE_CONTENT } from '../../data/siteContent';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { SafeImage } from '../ui/SafeImage';

const ABOUT_IMAGE = {
  src: '/src/assets/images/solar_battery_wall_1797335140956.jpg',
  alt: 'Residential solar battery storage unit and hybrid inverter mounted cleanly on an architectural concrete wall',
};
const ABOUT_DETAIL_IMAGE = {
  src: '/src/assets/images/electrical_drafting_studio_1797335140880.jpg',
  alt: 'Electrical layout diagrams and drafting schematics on a studio desk',
};

/** Splits the heritage heading so its final phrase can be set in italic. */
function HeritageHeading() {
  const heading = HERITAGE_CONTENT.heading; // "50+ years of Electrical Service Excellence"
  const split = heading.indexOf('Electrical');
  const lead = split > -1 ? heading.slice(0, split).trim() : heading;
  const tail = split > -1 ? heading.slice(split) : '';
  return (
    <h2
      id="about-heading"
      className="font-serif text-[clamp(3rem,8.4vw,8.75rem)] leading-[0.92] tracking-[-0.03em] text-charcoal"
    >
      <span className="block overflow-hidden pb-[0.06em]">
        <span data-reveal="mask" className="block">{lead}</span>
      </span>
      {tail && (
        <span className="block overflow-hidden pb-[0.08em]">
          <span data-reveal="mask" className="block italic font-light text-olive-deep">{tail}</span>
        </span>
      )}
    </h2>
  );
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  const ledger = [
    { label: 'Electrical Licence', value: COMPANY_INFO.recLicense },
    { label: 'Australian Business Number', value: `ABN ${COMPANY_INFO.abn}` },
    {
      label: 'ServiceSeeking Track Record',
      value: `${COMPANY_INFO.ratingSummary.score} / 5.0 · ${COMPANY_INFO.ratingSummary.count} Reviews`,
    },
    { label: 'Registered Base', value: COMPANY_INFO.locationShort },
    { label: 'Member Since', value: COMPANY_INFO.memberSince },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative bg-ivory text-charcoal pt-24 pb-24 lg:pt-36 lg:pb-40"
    >
      <div className="shell">
        <div data-reveal-group>
          <HeritageHeading />
        </div>

        <div className="mt-16 lg:mt-28 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Layered photography */}
          <div className="relative lg:col-span-6 pb-16 sm:pb-24 lg:pb-0">
            <div data-reveal-image className="relative aspect-[4/5] w-[86%] overflow-hidden bg-stone sm:w-[78%]">
              <div className="h-full w-full">
                <SafeImage
                  src={ABOUT_IMAGE.src}
                  alt={ABOUT_IMAGE.alt}
                  className="h-full w-full object-cover"
                  fallbackTitle="ACAS Green Energy Technology"
                />
              </div>
            </div>
            <div
              data-reveal-image
              className="absolute bottom-0 right-0 aspect-[5/4] w-[52%] overflow-hidden border-[6px] border-ivory bg-stone sm:border-[10px] lg:-bottom-20"
            >
              <div className="h-full w-full">
                <SafeImage
                  src={ABOUT_DETAIL_IMAGE.src}
                  alt={ABOUT_DETAIL_IMAGE.alt}
                  className="h-full w-full object-cover"
                  fallbackTitle="Electrical drafting"
                />
              </div>
            </div>
          </div>

          {/* Narrative + credentials */}
          <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-between gap-14" data-reveal-group>
            <p data-reveal className="font-serif text-[clamp(1.5rem,2.1vw,2.125rem)] leading-[1.3] text-charcoal/90">
              {HERITAGE_CONTENT.description}
            </p>

            <dl data-reveal className="space-y-3 text-sm">
              {ledger.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-6">
                  <dt className="text-charcoal/55">{row.label}</dt>
                  <dd className="text-right font-medium tabular-nums text-charcoal">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
