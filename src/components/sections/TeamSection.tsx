import { useRef } from 'react';
import { TEAM_MEMBERS } from '../../data/siteContent';
import { useSectionReveal } from '../../hooks/useSectionReveal';
import { SafeImage } from '../ui/SafeImage';

export function TeamSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useSectionReveal(sectionRef);

  return (
    <section
      id="team"
      ref={sectionRef}
      aria-labelledby="team-heading"
      className="scroll-mt-20 bg-ivory text-charcoal py-20 lg:py-28"
    >
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-10">
        {/* Intro */}
        <div className="lg:col-span-5 lg:pb-14" data-reveal-group>
          <h2
            id="team-heading"
            className="font-serif text-[clamp(3rem,6vw,6rem)] leading-[0.95] tracking-[-0.03em]"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-reveal="mask" className="block">
                Our <em className="font-light text-olive-deep">Team</em>
              </span>
            </span>
          </h2>
          <p data-reveal className="mt-6 max-w-sm text-base leading-relaxed text-charcoal/70">
            Licensed local specialists leading electrical compliance, solar engineering, and
            renewable transitions across Hallam and Victoria.
          </p>
        </div>

        {/* Portraits — side by side at every size */}
        <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.name} className="group" data-reveal-group>
              <div data-reveal-image className="relative aspect-[4/5] overflow-hidden bg-stone">
                <div className="h-full w-full">
                  {/* Source portraits are circular cut-outs; scaling crops them to a clean rectangular frame. */}
                  <SafeImage
                    src={member.image}
                    alt={member.imageAlt}
                    className="h-full w-full object-cover scale-[1.32] saturate-[0.8] transition-[transform,filter] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.38] group-hover:saturate-100"
                    fallbackTitle={member.name}
                  />
                </div>
              </div>
              <div data-reveal className="mt-4">
                <h3 className="font-serif text-[clamp(1.375rem,2vw,2rem)] leading-tight">{member.name}</h3>
                <p className="mt-1 text-xs text-charcoal/65 sm:text-sm">{member.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
