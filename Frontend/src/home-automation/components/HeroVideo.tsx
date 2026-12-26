'use client';

import { useEffect, useRef } from 'react';
import { asset } from '../lib/site';

/** Looping 3D hero shot. The poster paints first; visitors who prefer reduced motion keep the still. */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      autoPlay
      preload="auto"
      poster={asset('/story/hero-poster.webp')}
      aria-hidden
      className="absolute inset-0 h-full w-full object-cover object-[58%_50%]"
    >
      <source src={asset('/story/hero.mp4')} type="video/mp4" />
    </video>
  );
}
