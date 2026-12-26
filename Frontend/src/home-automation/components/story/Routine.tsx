'use client';

import type { Product } from '../../lib/products';
import { asset } from '../../lib/site';
import ScrollStory, { type StoryMedia } from './ScrollStory';
import Phone, { Screen } from './Phone';
import { Copy, Device, Glyph, Icon, ProductCards, Row, Title } from './parts';

/* Section 4 — a home that saves: the 16A smart plug with energy monitoring.
   Only what the catalogue lists: 16A, 240V, heavy appliances, energy monitoring.
     0.00-0.12 title · 0.15-0.55 switch the geyser on · 0.56-0.84 see its energy use · 0.86-1 product */

const MEDIA: StoryMedia = {
  frames: { base: asset('/story/routine'), count: 120 },
  // video: asset('/story/routine.mp4'),
  // videoM: asset('/story/routine-m.mp4'),
  poster: asset('/story/routine-poster.webp'),
  stills: [
    { src: asset('/scenes/plug.webp'), srcM: asset('/scenes/plug-m.webp'), beat: [0, 0.4], pos: '50% 60%', filter: 'brightness(0.3) saturate(0.55) hue-rotate(200deg) sepia(0.1)' },
    { src: asset('/scenes/plug.webp'), srcM: asset('/scenes/plug-m.webp'), beat: [0.4, 1], pos: '50% 60%', alt: 'A bright kitchen in the morning' },
  ],
};

export default function Routine({ plug }: { plug?: Product }) {
  return (
    <ScrollStory id="routine" label="Energy aware: 16A smart plug with energy monitoring" media={MEDIA} length={5}>
      <Title eyebrow="A home that saves" title="Energy aware">
        See what your heavy appliances use, and switch them from anywhere.
      </Title>

      <Copy beat="0.15,1" n="01" tag="Smart plug 16A" title="Heavy appliances, under control">
        A 240V, 16A smart plug made for geysers, ACs and other heavy appliances, with built-in energy monitoring.
      </Copy>

      <Device beat="0.15,0.84">
        <Phone>
          <Screen beat="0.15,0.56">
            <p className="text-[13px] font-semibold">Smart Plug 16A</p>
            <p className="text-white/50">Bathroom · Geyser</p>
            <div className="relative mx-auto mt-8 flex h-32 w-32 items-center justify-center rounded-full border border-white/10">
              <span data-beat="0.4,0.56" className="beat-fade absolute inset-0 rounded-full bg-emerald-500/20 ring-2 ring-emerald-400" />
              <Icon d="M12 3v8M7 6.5a7 7 0 1 0 10 0" className="relative h-12 w-12" />
            </div>
            <p className="relative mt-4 h-5 text-center text-[12px]">
              <span data-beat="0.15,0.4" className="beat-fade absolute inset-x-0 text-white/60">Tap to switch on</span>
              <span data-beat="0.4,0.56" className="beat-fade absolute inset-x-0 font-semibold text-emerald-300">On</span>
            </p>
            <div className="mt-10 space-y-2 text-[11px]">
              <Row k="Rated" v="16A · 240V" />
              <Row k="Appliance" v="Geyser" />
            </div>
          </Screen>

          <Screen beat="0.56,1">
            <p className="text-[13px] font-semibold">Energy</p>
            <p className="text-white/50">Geyser · this week</p>
            <div className="mt-6 flex h-32 items-end justify-between gap-1.5 px-1">
              {[0.55, 0.7, 0.45, 0.8, 0.6, 0.5, 0.65].map((h, i) => (
                <span key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span
                    className={`w-full rounded-md ${i === 6 ? 'bg-warm-400' : 'bg-white/25'}`}
                    style={{ height: `calc(${h * 100}% * clamp(0, calc(var(--b) * 2.2 - ${i * 0.12}), 1))` }}
                  />
                  <span className="text-[9px] text-white/40">{'MTWTFSS'[i]}</span>
                </span>
              ))}
            </div>
            <div className="mt-6 space-y-2 text-[11px]">
              <Row k="Power now" v="2.0 kW" />
              <Row k="Today" v="1.3 kWh" />
              <Row k="This week" v="8.4 kWh" />
            </div>
          </Screen>
        </Phone>
      </Device>

      <Glyph beat="0.4,0.56" label="Geyser on">
        <Icon d="M12 3v8M7 6.5a7 7 0 1 0 10 0" />
      </Glyph>
      <Glyph beat="0.58,0.84" label="Energy monitoring">
        <Icon d="M13 2 4 14h7l-1 8 9-12h-7z" />
      </Glyph>

      <ProductCards beat="0.86,1" products={[plug]} />
    </ScrollStory>
  );
}
