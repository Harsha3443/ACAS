import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
// Don't recalculate every trigger when a phone's address bar shows/hides mid-scroll (causes jumps).
ScrollTrigger.config({ ignoreMobileResize: true });

let activeLenis: Lenis | null = null;

export function smoothScrollTo(target: string | number | HTMLElement, offset = -76) {
  if (activeLenis) {
    // Lenis already honours an element's scroll-margin-top; don't stack the header offset on top of it.
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    const scrollMargin =
      el instanceof HTMLElement ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0;
    activeLenis.scrollTo(target, {
      offset: scrollMargin > 0 ? 0 : offset,
      duration: 1.15,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
    return;
  }

  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (el instanceof HTMLElement) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function immediateScrollTop() {
  if (activeLenis) {
    activeLenis.scrollTo(0, { immediate: true });
  } else {
    window.scrollTo(0, 0);
  }
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export function useLenisScroll() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    // Wheel/trackpad input is eased; touch keeps the device's native momentum scrolling,
    // which already feels right on phones and tablets.
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      autoRaf: false,
    });

    lenisRef.current = lenis;
    activeLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      if (activeLenis === lenis) {
        activeLenis = null;
      }
    };
  }, []);

  return lenisRef;
}
