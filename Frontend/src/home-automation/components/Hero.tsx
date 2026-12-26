import { waLink } from '../lib/site';
import HeroVideo from './HeroVideo';

export default function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[620px] overflow-hidden" aria-labelledby="hero-title">
      <HeroVideo />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />

      <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-20 sm:px-6 lg:justify-center lg:pb-0">
        <p data-reveal className="text-[11px] font-medium uppercase tracking-[0.22em] text-brand-200/90 sm:text-xs sm:tracking-[0.32em]">
          Trinetra Home Automation · Rajkot
        </p>
        <h1 id="hero-title" data-reveal className="mt-5 max-w-3xl font-serif text-[2.6rem] leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          Your home,
          <br />
          <em className="text-brand-200 not-italic sm:italic">wide awake</em> to you.
        </h1>
        <p data-reveal className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
          Doors that know your face, lights that follow you in, and one panel for the whole house.
          Planned, installed and supported by Trinetra.
        </p>
        <div data-reveal className="mt-9 flex flex-wrap gap-3">
          <a href="#demo" className="rounded-full bg-white px-6 py-3.5 sm:px-7 text-sm font-semibold text-navy-950 transition hover:bg-brand-200">
            Book a home demo
          </a>
          <a
            href={waLink('Hi Trinetra, I would like to know more about home automation.')}
            target="_blank"
            rel="noopener"
            className="rounded-full border border-white/30 px-6 py-3.5 sm:px-7 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-white/70"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      <a href="#evening" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/60 lg:flex">
        Scroll
        <span className="h-10 w-px bg-gradient-to-b from-white/70 to-transparent" />
      </a>
    </section>
  );
}
