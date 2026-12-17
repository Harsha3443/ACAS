import { RefObject, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Restrained, shared scroll motion for editorial sections.
 *
 * Inside the referenced section:
 *  - [data-reveal]          fades and lifts in once, staggered with its siblings
 *  - [data-reveal="mask"]   text line slides up from behind an overflow mask (parent must clip)
 *  - [data-reveal-image]    image frame rises and fades in while the image settles from a slight zoom
 *                           (transform + opacity only, so it runs on the compositor without repainting)
 *  - [data-parallax="n"]    drifts vertically by n% while the section passes through the viewport
 *
 * Everything is skipped under prefers-reduced-motion, leaving content static and fully visible.
 */
export function useSectionReveal(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Group text reveals by their closest [data-reveal-group] (or the section) so staggers feel intentional.
      const groups = new Map<Element, HTMLElement[]>();
      root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
        const group = el.closest('[data-reveal-group]') ?? root;
        const list = groups.get(group) ?? [];
        list.push(el);
        groups.set(group, list);
      });

      groups.forEach((elements, group) => {
        const masks = elements.filter((el) => el.dataset.reveal === 'mask');
        const fades = elements.filter((el) => el.dataset.reveal !== 'mask');
        const trigger = { trigger: group, start: 'top 84%', once: true };

        if (masks.length) {
          gsap.from(masks, {
            yPercent: 105,
            duration: 1.15,
            stagger: 0.09,
            ease: 'expo.out',
            scrollTrigger: trigger,
          });
        }
        if (fades.length) {
          gsap.from(fades, {
            y: 28,
            opacity: 0,
            duration: 1.1,
            stagger: 0.08,
            delay: masks.length ? 0.15 : 0,
            ease: 'power3.out',
            scrollTrigger: trigger,
          });
        }
      });

      root.querySelectorAll<HTMLElement>('[data-reveal-image]').forEach((frame) => {
        // Scale the frame's inner wrapper (not the <img>) so CSS hover zoom on the image keeps working.
        const inner = frame.firstElementChild;
        const tl = gsap.timeline({
          scrollTrigger: { trigger: frame, start: 'top 88%', once: true },
        });
        tl.fromTo(
          frame,
          { autoAlpha: 0, y: 48 },
          { autoAlpha: 1, y: 0, duration: 1.4, ease: 'expo.out', clearProps: 'transform,opacity,visibility,willChange' },
        );
        if (inner) {
          tl.fromTo(
            inner,
            { scale: 1.12, willChange: 'transform' },
            { scale: 1, duration: 1.8, ease: 'expo.out', clearProps: 'transform,willChange' },
            0,
          );
        }
      });

      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax) || 8;
        gsap.fromTo(
          el,
          { yPercent: -amount, force3D: true },
          {
            yPercent: amount,
            ease: 'none',
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [ref]);
}
