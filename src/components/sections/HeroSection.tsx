import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { HERO_CONTENT } from '../../data/siteContent';
import { smoothScrollTo } from '../../hooks/useLenisScroll';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const brandRef = useRef<HTMLSpanElement | null>(null);
  const subBrandRef = useRef<HTMLSpanElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);
  const ctasRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const syncSubBrandWidth = () => {
      const brandEl = brandRef.current;
      const subEl = subBrandRef.current;
      if (!brandEl || !subEl) return;

      subEl.style.letterSpacing = '0px';
      const targetWidth = brandEl.getBoundingClientRect().width;
      const naturalWidth = subEl.getBoundingClientRect().width;
      const textLength = (subEl.textContent ?? '').length;

      if (targetWidth > 0 && naturalWidth > 0 && textLength > 1) {
        const delta = targetWidth - naturalWidth;
        const perChar = delta / textLength;
        subEl.style.letterSpacing = `${perChar}px`;
      }
    };

    syncSubBrandWidth();

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) syncSubBrandWidth();
    });

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncSubBrandWidth) : null;
    if (observer && brandRef.current) {
      observer.observe(brandRef.current);
    }
    window.addEventListener('resize', syncSubBrandWidth);

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', syncSubBrandWidth);
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } });

      tl.fromTo(
        bgRef.current,
        { opacity: 0.45, scale: 1.05 },
        { opacity: 1, scale: 1, duration: 1.2 },
      )
        .fromTo(
          brandRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.85 },
          '-=0.75',
        )
        .fromTo(
          subBrandRef.current,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          '-=0.5',
        )
        .fromTo(
          [headlineRef.current, descRef.current],
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 },
          '-=0.4',
        )
        .fromTo(
          ctasRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55 },
          '-=0.3',
        );

      gsap.to(parallaxRef.current, {
        yPercent: 12,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      smoothScrollTo(target, -76);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="ACAS Green Energy Technology Hero"
      className="relative min-h-[100svh] w-full flex flex-col justify-end overflow-hidden bg-[#0E2922] text-[#F5F3EB]"
    >
      {/* Full-screen architectural solar home photograph with subtle scroll parallax */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <div ref={bgRef} className="w-full h-full will-change-transform">
          <SafeImage
            src={HERO_CONTENT.heroImage}
            alt={HERO_CONTENT.heroImageAlt}
            loading="eager"
            className="w-full h-full object-cover object-center brightness-[0.78] saturate-[0.88]"
            fallbackTitle="ACAS Green Energy Technology"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E2922]/92 via-[#153C32]/52 to-[#242A27]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0E2922]/75 via-[#0E2922]/25 to-transparent"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-10 sm:pb-14 lg:pb-16">
        {/* Monumental Brand Display: ACAS + Green Energy Technology (exact matched width) */}
        <div className="w-fit mb-5 sm:mb-6">
          <div className="overflow-hidden">
            <span
              ref={brandRef}
              className="inline-block font-display font-extrabold text-[clamp(5rem,22.5vw,20.5rem)] leading-[0.82] tracking-[-0.02em] text-[#F5F3EB] select-none"
            >
              {HERO_CONTENT.brandDisplay}
            </span>
          </div>
          <span
            ref={subBrandRef}
            className="inline-block whitespace-nowrap mt-2 sm:mt-3 font-display text-[clamp(0.875rem,3.4vw,3.1rem)] leading-tight font-medium text-[#F5F3EB]/92"
          >
            {HERO_CONTENT.brandSubDisplay}
          </span>
        </div>

        {/* Lower Editorial Split: Headline + Description + CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-3">
          <div className="lg:col-span-7">
            <h1
              ref={headlineRef}
              className="font-display text-[clamp(1.75rem,3.4vw,3.125rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance]"
            >
              {HERO_CONTENT.headline}
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p
              ref={descRef}
              className="text-sm sm:text-base leading-relaxed text-[#F5F3EB]/88 max-w-xl"
            >
              {HERO_CONTENT.description}
            </p>

            <div ref={ctasRef} className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#book-online"
                onClick={(e) => handleScrollTo(e, 'book-online')}
                className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-[#F5F3EB] text-[#153C32] hover:bg-white hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#services"
                onClick={(e) => handleScrollTo(e, 'services')}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium border border-[#F5F3EB]/45 text-[#F5F3EB] hover:bg-[#F5F3EB] hover:text-[#153C32] hover:border-[#F5F3EB] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
