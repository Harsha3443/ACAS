import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_CONTENT } from '../../data/siteContent';
import { SafeImage } from '../ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

/** Renders a headline line, setting the phrase "Green Energy" in italic as an editorial accent. */
function HeadlineLine({ text }: { text: string }) {
  const accent = 'Green Energy';
  const at = text.indexOf(accent);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em className="italic font-light">{accent}</em>
      {text.slice(at + accent.length)}
    </>
  );
}

/** Soft shadow keeps ivory type legible over the bright sky without dimming the photograph. */
const TEXT_SHADOW = '[text-shadow:0_2px_24px_rgba(0,0,0,0.35),0_1px_2px_rgba(0,0,0,0.25)]';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const wordmarkRef = useRef<HTMLParagraphElement | null>(null);
  const subRef = useRef<HTMLParagraphElement | null>(null);

  // Size "Green Energy Technology" so it spans exactly the width of the ACAS wordmark.
  useLayoutEffect(() => {
    const fit = () => {
      const mark = wordmarkRef.current;
      const sub = subRef.current;
      if (!mark || !sub) return;
      const target = mark.scrollWidth;
      sub.style.transition = 'none';
      sub.style.fontSize = '100px';
      const natural = sub.scrollWidth;
      if (target > 0 && natural > 0) {
        sub.style.fontSize = `${(100 * target) / natural}px`;
      }
    };
    fit();
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) fit();
    });
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null;
    if (observer && wordmarkRef.current) observer.observe(wordmarkRef.current);
    window.addEventListener('resize', fit);
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.fromTo(
        bgRef.current,
        { scale: 1.16, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2.8, ease: 'power3.out' },
      )
        .from('.js-hero-letter', { yPercent: 110, duration: 1.6, stagger: 0.075 }, 0.6)
        .from('.js-hero-sub', { opacity: 0, y: 14, duration: 1.3 }, 1.05)
        .from('.js-hero-line', { yPercent: 110, duration: 1.4, stagger: 0.1 }, 1.15);

      // Slow cinematic parallax as the hero scrolls away.
      gsap.to(parallaxRef.current, {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(contentRef.current, {
        yPercent: -6,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="ACAS Green Energy Technology"
      className="relative isolate min-h-[100svh] w-full overflow-hidden bg-charcoal text-ivory"
    >
      {/* Background photograph — shown as-is, no overlay */}
      <div ref={parallaxRef} className="absolute inset-0 -z-10 will-change-transform">
        <div ref={bgRef} className="absolute inset-0 will-change-transform">
          <SafeImage
            src={HERO_CONTENT.heroImage}
            alt={HERO_CONTENT.heroImageAlt}
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-[64%_50%] md:object-[58%_50%]"
            fallbackTitle="ACAS Green Energy Technology"
          />
        </div>
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className={`shell relative flex min-h-[100svh] flex-col justify-end pt-28 pb-14 lg:pt-36 lg:pb-20 will-change-[transform,opacity] ${TEXT_SHADOW}`}
      >
        {/* Wordmark + company subtext */}
        <div className="w-fit">
          <p
            ref={wordmarkRef}
            aria-label={HERO_CONTENT.brandDisplay}
            className="-ml-[0.04em] flex w-fit font-serif font-normal leading-[0.78] tracking-[-0.035em] text-ivory select-none text-[clamp(7rem,34vw,9rem)] sm:text-[min(25vw,38svh)] lg:text-[min(21.5vw,40svh,23rem)]"
          >
            {HERO_CONTENT.brandDisplay.split('').map((letter, i) => (
              <span
                key={`${letter}-${i}`}
                aria-hidden="true"
                className="inline-block overflow-hidden pt-[0.06em] pb-[0.08em] -mb-[0.08em]"
              >
                <span className="js-hero-letter inline-block">{letter}</span>
              </span>
            ))}
          </p>
          <p
            ref={subRef}
            className="js-hero-sub mt-2 lg:mt-3 w-max whitespace-nowrap font-serif font-medium text-ivory leading-none tracking-[0.01em]"
          >
            {HERO_CONTENT.brandSubDisplay}
          </p>
        </div>

        {/* Headline */}
        <h1 className="mt-10 lg:mt-14 max-w-[46rem] font-serif font-normal text-[clamp(1.75rem,3.3vw,3.5rem)] leading-[1.06] tracking-[-0.015em] text-ivory">
          {HERO_CONTENT.headlineLines.map((line) => (
            <span key={line} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <span className="js-hero-line block">
                <HeadlineLine text={line} />
              </span>
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
