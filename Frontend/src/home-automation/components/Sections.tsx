import type { Product } from '../lib/products';
import { SITE, cld, waLink } from '../lib/site';

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <section id="products" aria-labelledby="products-title" className="scroll-mt-20 bg-stone-50 py-24 text-navy-950 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p data-reveal className="text-xs font-medium uppercase tracking-[0.32em] text-brand-700">The hardware</p>
            <h2 id="products-title" data-reveal className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Designed to disappear into your walls.
            </h2>
          </div>
          <a href={`${SITE.mainSite}/products`} className="border-b border-navy-950/30 pb-1 text-sm font-medium hover:border-navy-950">
            See the full range
          </a>
        </div>
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.key} data-reveal className="group flex flex-col">
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-b from-white to-stone-100 p-12 ring-1 ring-black/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cld(p.image, 640)}
                  alt={p.title}
                  loading="lazy"
                  width={320}
                  height={320}
                  className="h-full w-full object-contain mix-blend-multiply transition duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>
              <p className="mt-6 text-[11px] uppercase tracking-[0.24em] text-navy-950/50">{p.category}</p>
              <h3 className="mt-2 font-serif text-2xl">{p.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-950/65">{p.description}</p>
              <a href="#demo" data-interest={p.short} className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-brand-700 hover:text-navy-950">
                Ask about this <span aria-hidden>→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const STEPS = [
  { t: 'See it working', d: 'Book a demo and see the devices in action before you decide.' },
  { t: 'Plan your home', d: 'We go room by room and suggest what fits your home, your routine and your budget.' },
  { t: 'Installation', d: 'Our team installs the devices, sets up the app and creates your scenes.' },
  { t: 'Support', d: 'Questions or changes later? Call or WhatsApp our Rajkot team.' },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="border-t border-navy-950/10 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p data-reveal className="text-xs font-medium uppercase tracking-[0.32em] text-brand-700">How it works</p>
        <h2 id="process-title" data-reveal className="mt-5 font-serif text-4xl leading-tight text-navy-950 sm:text-5xl">
          From first call to a smart home.
        </h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[28px] border border-navy-950/10 bg-navy-950/10 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} data-reveal className="bg-white p-7">
              <span className="font-serif text-3xl text-brand-700">0{i + 1}</span>
              <h3 className="mt-4 text-lg font-semibold text-navy-950">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-950/75">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  const a = SITE.address;
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 border-t border-navy-950/10 bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3">
        <div data-reveal className="lg:col-span-1">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-brand-700">Visit us</p>
          <h2 id="contact-title" className="mt-5 font-serif text-4xl leading-tight text-navy-950">Talk to our Rajkot team.</h2>
        </div>
        <address data-reveal className="rounded-3xl bg-stone-50 p-6 not-italic ring-1 ring-black/5">
          <p className="text-xs uppercase tracking-[0.18em] text-navy-950/60">Office</p>
          <p className="mt-2 leading-relaxed text-navy-950/75">
            {a.street}, {a.city}, {a.region} {a.postalCode}
          </p>
          <a href={SITE.mapUrl} target="_blank" rel="noopener" className="mt-4 inline-block text-sm font-medium text-brand-700 hover:text-brand-700">
            Open in Google Maps →
          </a>
        </address>
        <div data-reveal className="rounded-3xl bg-stone-50 p-6 ring-1 ring-black/5">
          <p className="text-xs uppercase tracking-[0.18em] text-navy-950/60">Call, WhatsApp or email</p>
          <a href={SITE.phoneHref} className="mt-2 block text-lg font-semibold text-navy-950 hover:text-brand-700">{SITE.phoneDisplay}</a>
          <a href={waLink('Hi Trinetra, I would like a home automation demo.')} target="_blank" rel="noopener" className="mt-1 block text-sm text-emerald-700 hover:text-emerald-800">
            Chat on WhatsApp
          </a>
          <a href={`mailto:${SITE.email}`} className="mt-3 block text-sm text-navy-950/75 hover:text-navy-950">{SITE.email}</a>
          <div className="mt-4 flex gap-4 text-sm">
            <a href={SITE.instagram} target="_blank" rel="noopener" className="text-navy-950/60 hover:text-navy-950">Instagram</a>
            <a href={SITE.facebook} target="_blank" rel="noopener" className="text-navy-950/60 hover:text-navy-950">Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const links = [
    ['About', '/about'],
    ['Projects', '/projects'],
    ['Blogs', '/blogs'],
    ['Contact', '/contact'],
  ];
  return (
    <footer className="border-t border-white/5 py-10 text-sm text-white/50">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {SITE.company}. Product images are from the Trinetra catalog.</p>
        <nav aria-label="Main site" className="flex flex-wrap gap-5">
          {links.map(([l, h]) => (
            <a key={h} href={`${SITE.mainSite}${h}`} className="hover:text-white">{l}</a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
