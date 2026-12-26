'use client';

import { useState } from 'react';
import type { Product } from '../lib/products';
import { asset, cld } from '../lib/site';

type Mood = 'welcome' | 'movie' | 'night' | 'away';

/* Each scene is a Blender render of the same living room (3d/responds/mood_stills.py), crossfaded on tap. */
const MOODS: Record<Mood, { label: string; desc: string; lights: string; curtains: string; fan: string; plug: string }> = {
  welcome: {
    label: 'Welcome',
    desc: 'Lights on across the living room, curtains open, fan running.',
    lights: 'On · 100%',
    curtains: 'Open',
    fan: 'Speed 3',
    plug: 'On',
  },
  movie: {
    label: 'Movie',
    desc: 'Lights dim to a warm glow and the curtains close, so the screen is the brightest thing in the room.',
    lights: 'Dimmed · 30%',
    curtains: 'Closed',
    fan: 'Speed 2',
    plug: 'On',
  },
  night: {
    label: 'Night',
    desc: 'Everything off except one soft downlight. Curtains closed, fan on low.',
    lights: 'Downlight · 10%',
    curtains: 'Closed',
    fan: 'Speed 1',
    plug: 'Off',
  },
  away: {
    label: 'Away',
    desc: 'Every light, fan and plug off. The video doorbell still sends motion alerts to your phone.',
    lights: 'All off',
    curtains: 'Closed',
    fan: 'Off',
    plug: 'Off',
  },
};

export default function MoodRoom({ panel }: { panel?: Product }) {
  const [mood, setMood] = useState<Mood>('welcome');
  const m = MOODS[mood];

  return (
    <section id="scenes" aria-labelledby="scenes-title" className="scroll-mt-20 bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p data-reveal className="text-xs font-medium uppercase tracking-[0.32em] text-brand-700">Try it yourself</p>
          <h2 id="scenes-title" data-reveal className="mt-5 font-serif text-4xl leading-tight text-navy-950 sm:text-5xl">
            One tap. The whole room changes.
          </h2>
          <p data-reveal className="mt-5 text-navy-950/75">Pick a scene on the panel and watch the living room respond.</p>
        </div>

        <div data-reveal className="mt-12 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-white/10 lg:aspect-auto lg:min-h-[560px]">
            {(Object.keys(MOODS) as Mood[]).map((id) => (
              <picture key={id}>
                <source media="(max-width: 767px)" srcSet={asset(`/scenes/mood-${id}-m.webp`)} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset(`/scenes/mood-${id}.webp`)}
                  alt={mood === id ? `Living room in the ${MOODS[id].label} scene` : ''}
                  aria-hidden={mood !== id}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ opacity: mood === id ? 1 : 0, transition: 'opacity 1.4s ease' }}
                />
              </picture>
            ))}
            <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-navy-950/60 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md" aria-live="polite">
              Living room · {m.label}
            </div>
          </div>

          {/* A touch panel, styled like the real device */}
          <div className="flex flex-col gap-4">
            <div className="rounded-[28px] border border-white/10 bg-gradient-to-b from-[#16181c] to-[#0b0c0f] p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
              <div className="rounded-[20px] bg-gradient-to-br from-[#1a2333] to-[#0c1018] p-5">
                <div className="flex items-baseline justify-between text-white/80">
                  <span className="font-serif text-3xl text-white">19:50</span>
                  <span className="text-xs text-white/50">Living room</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {(Object.keys(MOODS) as Mood[]).map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setMood(id)}
                      aria-pressed={mood === id}
                      className={`rounded-2xl px-3 py-4 text-left text-sm font-medium transition ${mood === id ? 'bg-white text-navy-950' : 'bg-white/[0.06] text-white/80 hover:bg-white/[0.12]'}`}
                    >
                      <span className={`mb-2 block h-1.5 w-1.5 rounded-full ${mood === id ? 'bg-brand-500' : 'bg-white/30'}`} />
                      {MOODS[id].label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <p className="min-h-12 px-1 text-sm leading-relaxed text-navy-950/75" aria-live="polite">{m.desc}</p>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-navy-950/10 bg-navy-950/10 text-sm">
              {[
                ['Lights', m.lights],
                ['Curtains', m.curtains],
                ['Smart fan', m.fan],
                ['Smart plug', m.plug],
              ].map(([k, v]) => (
                <div key={k} className="bg-white px-4 py-3">
                  <dt className="text-xs text-navy-950/60">{k}</dt>
                  <dd className="mt-0.5 font-medium text-navy-950">{v}</dd>
                </div>
              ))}
            </dl>
            {panel && (
              <div className="flex items-center gap-3 px-1 text-xs text-navy-950/60">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cld(panel.image, 96)} alt="" className="h-10 w-10 rounded-lg bg-white object-contain p-1" loading="lazy" />
                Works with the {panel.title}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
