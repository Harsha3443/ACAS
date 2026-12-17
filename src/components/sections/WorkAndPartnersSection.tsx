import { useRef } from 'react';
import { PARTNER_BRANDS, WORK_GALLERY } from '../../data/siteContent';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { SafeImage } from '../ui/SafeImage';

/**
 * Gap-free asymmetric mosaic, placed by gallery index.
 * Phone: 2 columns over 4 rows. Tablet/desktop: 4 columns (feature slightly wider) over 2 rows —
 * a large feature tile, a tall narrow tile, and three smaller tiles fitted between them.
 */
const TILES: Record<number, { cell: string; feature?: boolean }> = {
  // Solar & battery: dominant feature tile
  1: { cell: 'col-start-1 row-start-1 row-span-2 md:col-start-1 md:col-span-1 md:row-start-1 md:row-span-2', feature: true },
  // Switchboard before/after: wide tile, top middle
  0: { cell: 'col-start-2 row-start-1 md:col-start-2 md:col-span-2 md:row-start-1 md:row-span-1' },
  // Heat pump: tall narrow tile, far right
  2: { cell: 'col-start-2 row-start-3 row-span-2 md:col-start-4 md:col-span-1 md:row-start-1 md:row-span-2' },
  // Air conditioning: small tile, bottom middle
  3: { cell: 'col-start-2 row-start-2 md:col-start-2 md:col-span-1 md:row-start-2 md:row-span-1' },
  // Lighting: small tile, bottom middle
  4: { cell: 'col-start-1 row-start-3 row-span-2 md:col-start-3 md:col-span-1 md:row-start-2 md:row-span-1' },
};

export function WorkAndPartnersSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="bg-ivory text-charcoal py-20 lg:py-28"
    >
      <div className="shell">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10" data-reveal-group>
          <h2
            id="work-heading"
            data-reveal
            className="lg:col-span-7 max-w-[18ch] font-serif text-[clamp(2.5rem,5vw,5rem)] leading-[0.98] tracking-[-0.025em] [text-wrap:balance]"
          >
            Engineered for Reliability <em className="italic font-light text-olive-deep">Across Victoria</em>
          </h2>
          <p data-reveal className="lg:col-span-4 lg:col-start-9 max-w-md text-base leading-relaxed text-charcoal/70 lg:pb-2">
            From legacy switchboard modernisations to residential battery storage, hot water heat
            pumps, and architectural lighting.
          </p>
        </div>

        {/* Mosaic */}
        <div
          aria-label="Selected installations"
          className="mt-10 lg:mt-14 grid grid-cols-2 auto-rows-[44vw] md:grid-cols-[1.3fr_1fr_1fr_1fr] md:auto-rows-auto md:grid-rows-[repeat(2,clamp(13rem,18vw,18rem))]"
        >
          {WORK_GALLERY.map((item, i) => {
            const tile = TILES[i] ?? { cell: 'col-span-2 md:col-span-3' };
            return (
              <figure key={item.id} className={`group relative overflow-hidden bg-stone ${tile.cell}`}>
                <div data-reveal-image className="absolute inset-0">
                  <div className="img-zoom h-full w-full">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                      fallbackTitle={item.title}
                    />
                  </div>
                </div>
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent ${
                    tile.feature ? "h-1/2 from-black/70 via-black/30" : "h-3/4 from-black/85 via-black/50"
                  }`}
                />
                <figcaption
                  className={`absolute inset-x-0 bottom-0 text-ivory [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] ${tile.feature ? 'p-3.5 md:p-5 lg:p-6' : 'p-3.5 lg:p-5'}`}
                >
                  <span
                    className={`block font-serif leading-tight ${
                      tile.feature ? 'text-lg md:text-2xl lg:text-3xl' : 'text-base md:text-lg lg:text-xl'
                    }`}
                  >
                    {item.title}
                  </span>
                  <span
                    className={`mt-1 block leading-snug text-ivory/80 ${
                      tile.feature ? 'max-w-sm text-xs md:text-sm' : 'hidden text-xs md:block'
                    }`}
                  >
                    {item.caption}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Partners */}
        <div className="mt-20 lg:mt-28 grid grid-cols-1 gap-10 lg:grid-cols-12" data-reveal-group>
          <div className="lg:col-span-4 space-y-4" data-reveal>
            <h3 className="font-serif text-[clamp(2rem,3vw,3rem)] leading-none">Our Partners</h3>
            <p className="max-w-sm text-sm leading-relaxed text-charcoal/65">
              Proven solar module, inverter, and energy hardware brands supported by ACAS.
            </p>
          </div>
          <ul
            data-reveal
            className="lg:col-span-8 flex flex-wrap items-baseline gap-x-8 gap-y-2 font-serif text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.25] text-charcoal/85"
          >
            {PARTNER_BRANDS.map((brand) => (
              <li key={brand} className="transition-colors duration-300 hover:text-olive-deep">
                {brand}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
