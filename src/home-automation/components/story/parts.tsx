import type { ReactNode } from 'react';
import type { Product } from '../../lib/products';
import { cld } from '../../lib/site';

/* Shared overlay pieces for the scroll stories. */

export function Title({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <div data-beat="0,0.12" data-first className="beat absolute inset-x-0 top-[22%] px-5 text-center">
      <p className="text-[11px] uppercase tracking-[0.34em] text-white/75 sm:text-sm">{eyebrow}</p>
      <h2 className="mt-4 font-serif text-5xl leading-none text-white sm:text-7xl lg:text-8xl">{title}</h2>
      <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">{children}</p>
    </div>
  );
}

export function Copy({ beat, n, tag, title, children }: { beat: string; n: string; tag: string; title: string; children: ReactNode }) {
  return (
    <div
      data-beat={beat}
      className="beat absolute inset-x-5 top-24 max-w-sm sm:inset-x-8 md:inset-x-auto md:left-[max(2.5rem,calc(50%-34rem))] md:top-1/2 md:w-[22rem] md:-translate-y-1/2"
    >
      <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-white/65">
        <span className="text-brand-300">{n}</span>
        <span className="h-px w-8 bg-white/30" />
        {tag}
      </p>
      <h3 className="mt-4 font-serif text-[2rem] leading-[1.1] text-white sm:text-[2.6rem]">{title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[15px]">{children}</p>
    </div>
  );
}

/** Holds a phone or panel at the right edge on desktop (the copy is on the left, so the 3D scene stays clear in the middle), bottom-right on phones. */
export function Device({ beat, children }: { beat: string; children: ReactNode }) {
  return (
    <div
      data-beat={beat}
      className="beat absolute bottom-6 right-4 origin-bottom-right scale-[0.62] sm:scale-75 md:bottom-auto md:right-[max(2.5rem,calc(50%-36rem))] md:top-1/2 md:-translate-y-1/2 md:origin-right md:scale-[0.82] xl:scale-90"
    >
      {children}
    </div>
  );
}

export function Glyph({ beat, label, children }: { beat: string; label: string; children: ReactNode }) {
  return (
    <div data-beat={beat} className="beat absolute left-6 top-[58%] flex flex-row items-center gap-4 md:left-[max(2.5rem,calc(50%-34rem))] md:top-auto md:bottom-[10%]">
      <div className="story-icon relative scale-75 md:scale-100">{children}</div>
      <p className="text-sm font-medium tracking-wide text-white drop-shadow md:text-base">{label}</p>
    </div>
  );
}

export function ProductCards({ beat, products }: { beat: string; products: (Product | undefined)[] }) {
  return (
    <div data-beat={beat} className="beat absolute inset-x-4 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col gap-3 sm:flex-row md:inset-x-auto md:bottom-10 md:right-10">
      {products.filter((p): p is Product => !!p).map((p) => (
        <a
          key={p.key}
          href="#demo"
          data-interest={p.short}
          className="flex items-center gap-3 rounded-2xl bg-white/95 p-2.5 pr-5 text-navy-950 shadow-xl shadow-black/40 transition hover:bg-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cld(p.image, 160)} alt="" className="h-14 w-14 rounded-xl bg-stone-100 object-contain p-1 mix-blend-multiply" />
          <span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-navy-950/50">{p.category}</span>
            <span className="block text-sm font-semibold leading-tight">{p.short}</span>
            <span className="mt-0.5 block text-xs font-medium text-brand-700">Ask about this →</span>
          </span>
        </a>
      ))}
    </div>
  );
}

/** Thin line icon for the floating glyphs. */
export function Icon({ d, className = 'h-11 w-11', style }: { d: string; className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

export function Row({ k, v, dim }: { k: string; v: string; dim?: boolean }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/[0.06] px-3 py-2.5">
      <span className={dim ? 'text-white/50' : ''}>{k}</span>
      <span className="text-[10px] text-white/55">{v}</span>
    </div>
  );
}
