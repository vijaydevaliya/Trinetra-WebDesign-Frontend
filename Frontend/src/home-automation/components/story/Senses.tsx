'use client';

import type { Product } from '../../lib/products';
import { asset } from '../../lib/site';
import ScrollStory, { type StoryMedia } from './ScrollStory';
import Phone, { Screen } from './Phone';
import { Copy, Device, Glyph, Icon, ProductCards, Row, Title } from './parts';

/* Section 2 — a home that senses: motion sensor + smart panel light.
     0.00-0.12 title · 0.15-0.52 motion lights the stairs · 0.54-0.84 light tuned warm · 0.86-1 products */

const MEDIA: StoryMedia = {
  frames: { base: asset('/story/senses'), count: 120 },
  video: asset('/story/senses.mp4'),
  videoM: asset('/story/senses-m.mp4'),
  poster: asset('/story/senses-poster.webp'),
  stills: [
    { src: asset('/scenes/motion.webp'), srcM: asset('/scenes/motion-m.webp'), beat: [0, 0.3], pos: '55% 50%', dark: true },
    { src: asset('/scenes/motion.webp'), srcM: asset('/scenes/motion-m.webp'), beat: [0.3, 0.53], pos: '55% 50%', alt: 'A staircase with its lights on' },
    { src: asset('/scenes/light.webp'), srcM: asset('/scenes/light-m.webp'), beat: [0.53, 0.66], pos: '40% 60%', filter: 'brightness(0.55) saturate(0.7) hue-rotate(-8deg)' },
    { src: asset('/scenes/light.webp'), srcM: asset('/scenes/light-m.webp'), beat: [0.66, 1], pos: '40% 60%', filter: 'sepia(0.18) saturate(1.1)', alt: 'A bedroom in warm evening light' },
  ],
};

export default function Senses({ motion, light }: { motion?: Product; light?: Product }) {
  return (
    <ScrollStory id="senses" label="Intelligent spaces: motion sensor and smart panel light" media={MEDIA} length={6}>
      <Title eyebrow="A home that senses" title="Intelligent spaces">
        Lights that notice you walk in, and set themselves to the hour.
      </Title>

      <Copy beat="0.15,0.52" n="01" tag="Motion sensor" title="The corridor lights itself">
        A high-sensitivity microwave radar sensor notices you on the stairs, even through walls, and the lights come on. Made for corridors and staircases.
      </Copy>
      <Copy beat="0.54,1" n="02" tag="Smart panel light" title="Light that matches the hour">
        An ultra-slim 40W panel with dimming and colour-temperature tuning: crisp white while you work, warm and low for the evening.
      </Copy>

      <Device beat="0.15,0.84">
        <Phone>
          <Screen beat="0.15,0.53">
            <p className="border-b border-white/10 pb-2 text-[13px] font-semibold">Motion sensors</p>
            <div className="mt-3 space-y-2">
              {[
                ['Staircase', 'Downlights', '60%'],
                ['Corridor', 'Panel light', '40%'],
                ['Powder room', 'Downlight', '50%'],
              ].map(([room, when, what], i) => (
                <div key={room} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3 py-2.5">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ${i === 0 ? 'bg-brand-300/20 text-brand-300' : 'bg-white/10 text-white/60'}`}>
                    <Icon className="h-4 w-4" d="M13 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM9 21l2-6 2 2v4M8 12l2-4 4 2 2 3M11 15l-1-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12px] font-medium">{room}</span>
                    <span className="block text-[9.5px] text-white/50">Turns on {when} · {what}</span>
                  </span>
                  <span className="h-4 w-7 rounded-full bg-emerald-500/80 p-0.5"><span className="ml-auto block h-3 w-3 rounded-full bg-white" /></span>
                </div>
              ))}
            </div>
            <div data-beat="0.3,0.53" className="beat mt-auto rounded-2xl border border-brand-300/30 bg-brand-300/10 p-3">
              <p className="text-[12px] font-semibold text-brand-200">Movement on the staircase</p>
              <p className="text-white/60">Downlights on · 60%</p>
            </div>
          </Screen>

          <Screen beat="0.54,1">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold">Bedroom lights</span>
              <span className="h-4 w-7 rounded-full bg-emerald-500/80 p-0.5"><span className="ml-auto block h-3 w-3 rounded-full bg-white" /></span>
            </div>
            <div className="mx-auto mt-6 h-28 w-28 rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(255,196,120,0.55),rgba(255,170,90,0.08)_60%,transparent_72%)]" />
            <p className="mt-5 text-white/55">Brightness</p>
            <div className="mt-2 h-2 rounded-full bg-white/10">
              <div className="h-2 rounded-full bg-white" style={{ width: 'calc(95% - var(--b) * 35%)' }} />
            </div>
            <p className="mt-4 text-white/55">Colour temperature</p>
            <div className="relative mt-2 h-2 rounded-full bg-gradient-to-r from-[#ffb867] via-[#fff4e2] to-[#cfe3ff]">
              <span className="absolute -top-1 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-navy-950" style={{ left: 'calc(85% - var(--b) * 70%)' }} />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[10px]">
              <span className="rounded-xl bg-white/[0.06] py-2 text-white/50">Cool 6500K</span>
              <span className="rounded-xl bg-white/[0.06] py-2 text-white/50">Neutral 4000K</span>
              <span className="rounded-xl bg-warm-400/20 py-2 font-semibold text-warm-300">Warm 2700K</span>
            </div>
          </Screen>
        </Phone>
      </Device>

      <Glyph beat="0.2,0.52" label="Motion detected">
        <Icon d="M13 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM9 21l2-6 2 2v4M8 12l2-4 4 2 2 3M11 15l-1-5M4 9c-1 1.8-1 4.2 0 6M20 9c1 1.8 1 4.2 0 6" />
      </Glyph>
      <Glyph beat="0.58,0.84" label="Warm white · dimmed">
        <Icon d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </Glyph>

      <ProductCards beat="0.86,1" products={[motion, light]} />
    </ScrollStory>
  );
}
