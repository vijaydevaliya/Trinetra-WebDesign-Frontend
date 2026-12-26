'use client';

import { useEffect, useState } from 'react';
import { SITE, waLink } from '../lib/site';

const PROPERTY = ['Independent house / bungalow', 'Villa in a gated community', 'Apartment', 'Office or shop', 'Architect / interior designer', 'Builder / developer'];
const SIZE = ['Under 1,500 sq ft', '1,500 – 3,000 sq ft', '3,000 – 5,000 sq ft', '5,000+ sq ft'];
const STAGE = ['Planning', 'Under construction', 'Interiors in progress', 'Ready to move / living in it'];
const INTEREST = ['Video Doorbell', 'Face Recognition Lock-1', 'Motion Sensor', 'Smart Panel Light', 'Touch Screen Panel', 'Smart Plug 16A', 'Smart Lock for Cabinet', 'Curtains', 'Full home'];

type Status = 'idle' | 'sending' | 'done' | 'error';

export default function DemoForm() {
  const [f, setF] = useState({ name: '', phone: '', email: '', city: 'Rajkot', property: '', size: '', stage: '', notes: '' });
  const [interest, setInterest] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  // "Ask about this" buttons on product cards pre-select that product.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>('[data-interest]');
      const v = a?.dataset.interest;
      if (v) setInterest((cur) => (cur.includes(v) ? cur : [...cur, v]));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((cur) => ({ ...cur, [k]: e.target.value }));

  const summary = () =>
    [
      'Home automation demo request (from /home-automations)',
      `Phone: ${f.phone}`,
      `City: ${f.city || '-'}`,
      `Property: ${f.property || '-'}`,
      `Size: ${f.size || '-'}`,
      `Stage: ${f.stage || '-'}`,
      `Interested in: ${interest.join(', ') || '-'}`,
      f.notes ? `Notes: ${f.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !/^[0-9+\s-]{10,15}$/.test(f.phone.trim())) {
      setError('Please add your name, a valid phone number and your email.');
      return;
    }
    setError('');
    setStatus('sending');
    try {
      // Same endpoint and fields as the main site's inquiry form, so leads land in the admin panel.
      const res = await fetch(`${SITE.apiBase}/api/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(),
          phone: f.phone.trim(),
          email: f.email.trim(),
          message: summary(),
          companyName: SITE.name,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const field = 'w-full rounded-xl border border-navy-950/10 bg-white px-4 py-3 text-base text-navy-950 sm:text-sm placeholder:text-navy-950/35 focus:border-brand-400 focus:outline-none';

  return (
    <section id="demo" aria-labelledby="demo-title" className="relative scroll-mt-24 overflow-hidden border-t border-navy-950/10 bg-stone-50 py-20 lg:py-28">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-brand-500/15 blur-[120px]" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <div data-reveal>
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-brand-700">Book a demo</p>
          <h2 id="demo-title" className="mt-5 font-serif text-4xl leading-tight text-navy-950 sm:text-5xl">
            See it working in your own home plan
          </h2>
          <p className="mt-4 max-w-md text-navy-950/75">
            Tell us a little about your home. Our team will call you to fix a time and walk you through what fits.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-navy-950/75">
            <li className="flex gap-3"><Dot /> Works for new builds and homes you already live in</li>
            <li className="flex gap-3"><Dot /> Start with one room or plan the whole home</li>
            <li className="flex gap-3"><Dot /> Prefer to talk? Call <a className="text-navy-950 underline-offset-4 hover:underline" href={SITE.phoneHref}>{SITE.phoneDisplay}</a></li>
          </ul>
        </div>

        <div data-reveal className="rounded-3xl bg-white p-6 shadow-xl shadow-black/5 ring-1 ring-black/5 sm:p-8">
          {status === 'done' ? (
            <div className="py-10 text-center" role="status">
              <p className="text-2xl font-semibold text-navy-950">Thank you, {f.name.split(' ')[0]}.</p>
              <p className="mt-3 text-navy-950/75">We have your request and will call you on {f.phone} soon.</p>
              <a href={waLink(`Hi Trinetra, I just booked a demo on your website. Name: ${f.name}`)} target="_blank" rel="noopener" className="mt-6 inline-block rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-navy-950">
                Message us on WhatsApp too
              </a>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-xs text-navy-950/60">Full name *</span>
                <input className={field} value={f.name} onChange={set('name')} autoComplete="name" required />
              </label>
              <label>
                <span className="mb-1.5 block text-xs text-navy-950/60">Phone *</span>
                <input className={field} value={f.phone} onChange={set('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" required />
              </label>
              <label>
                <span className="mb-1.5 block text-xs text-navy-950/60">Email *</span>
                <input className={field} value={f.email} onChange={set('email')} type="email" autoComplete="email" required />
              </label>
              <label>
                <span className="mb-1.5 block text-xs text-navy-950/60">Property type</span>
                <select className={field} value={f.property} onChange={set('property')}>
                  <option value="">Select</option>
                  {PROPERTY.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label>
                <span className="mb-1.5 block text-xs text-navy-950/60">Size</span>
                <select className={field} value={f.size} onChange={set('size')}>
                  <option value="">Select</option>
                  {SIZE.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label>
                <span className="mb-1.5 block text-xs text-navy-950/60">Construction stage</span>
                <select className={field} value={f.stage} onChange={set('stage')}>
                  <option value="">Select</option>
                  {STAGE.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label>
                <span className="mb-1.5 block text-xs text-navy-950/60">City</span>
                <input className={field} value={f.city} onChange={set('city')} autoComplete="address-level2" />
              </label>
              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-xs text-navy-950/60">Interested in</legend>
                <div className="flex flex-wrap gap-2">
                  {INTEREST.map((o) => {
                    const on = interest.includes(o);
                    return (
                      <button
                        type="button"
                        key={o}
                        aria-pressed={on}
                        onClick={() => setInterest((cur) => (on ? cur.filter((x) => x !== o) : [...cur, o]))}
                        className={`rounded-full border px-3 py-1.5 text-xs transition ${on ? 'border-brand-400 bg-brand-400/20 text-brand-700' : 'border-navy-950/10 text-navy-950/75 hover:border-navy-950/35'}`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
              <label className="sm:col-span-2">
                <span className="mb-1.5 block text-xs text-navy-950/60">Anything else?</span>
                <textarea className={`${field} min-h-24`} value={f.notes} onChange={set('notes')} />
              </label>
              {error && <p className="text-sm text-red-600 sm:col-span-2" role="alert">{error}</p>}
              {status === 'error' && (
                <p className="text-sm text-red-600 sm:col-span-2" role="alert">
                  We couldn&apos;t send that. Please{' '}
                  <a className="underline" href={waLink(`${f.name}\n${summary()}`)} target="_blank" rel="noopener">send it on WhatsApp</a>{' '}
                  or call {SITE.phoneDisplay}.
                </p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-2 rounded-xl bg-gradient-to-r from-brand-400 to-brand-500 px-6 py-3.5 text-sm font-semibold text-navy-950 transition hover:brightness-110 disabled:opacity-60 sm:col-span-2"
              >
                {status === 'sending' ? 'Sending…' : 'Book my demo'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Dot() {
  return <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300 shadow-[0_0_8px_#67dfe8]" />;
}
