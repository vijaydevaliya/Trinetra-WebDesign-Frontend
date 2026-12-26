'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

/** Smooth scrolling + fade-up reveals. Content is visible without JS; this only adds motion. */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    // the site sets CSS smooth scrolling, which competes with Lenis: switch it off while this page is open
    document.documentElement.style.scrollBehavior = 'auto';

    const lenis = new Lenis({ anchors: { offset: -88 }, lerp: 0.085 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const all = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    const vh = window.innerHeight;
    // Already on screen: animate in now. Below the fold: hide, then reveal on scroll.
    const inView = all.filter((el) => el.getBoundingClientRect().top < vh * 0.95);
    const below = all.filter((el) => !inView.includes(el));
    gsap.from(inView, { autoAlpha: 0, y: 24, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'all' });
    gsap.set(below, { autoAlpha: 0, y: 28 });
    const triggers = ScrollTrigger.batch(below, {
      start: 'top 92%',
      once: true,
      onEnter: (batch) => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 }),
    });
    // Safety net: never leave content hidden if a trigger fails to fire.
    const safety = window.setTimeout(() => {
      below.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight && getComputedStyle(el).visibility === 'hidden') {
          gsap.to(el, { autoAlpha: 1, y: 0, duration: 0.6 });
        }
      });
    }, 2500);

    return () => {
      window.clearTimeout(safety);
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);
  return null;
}
