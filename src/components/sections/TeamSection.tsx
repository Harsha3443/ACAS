import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TEAM_MEMBERS } from '../../data/siteContent';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function TeamSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('.js-team-card', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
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

  return (
    <section
      id="team"
      ref={sectionRef}
      className="scroll-mt-20 bg-white text-[#242A27] py-20 lg:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Intro Column */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#242A27]">
              Our Team
            </h2>
            <p className="text-base leading-relaxed text-[#242A27]/78">
              Licensed local specialists leading electrical compliance, solar engineering, and
              renewable transitions across Hallam and Victoria.
            </p>
          </div>

          {/* Portraits Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.name}
                className="js-team-card bg-[#F5F3EB] border border-[#242A27]/10 overflow-hidden"
              >
                <div className="aspect-square w-full bg-[#E8E5DA] overflow-hidden p-6 sm:p-8 flex items-center justify-center">
                  <SafeImage
                    src={member.image}
                    alt={member.imageAlt}
                    className="w-full h-full object-contain"
                    fallbackTitle={member.name}
                  />
                </div>
                <div className="p-6 sm:p-7 border-t border-[#242A27]/10 bg-white space-y-1">
                  <h3 className="font-display text-2xl font-bold text-[#242A27]">{member.name}</h3>
                  <p className="text-sm font-medium text-[#153C32]">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
