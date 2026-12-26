'use client';

import type { Product } from '../../lib/products';
import { asset } from '../../lib/site';
import ScrollStory, { type StoryMedia } from './ScrollStory';
import { Copy, Device, Glyph, Icon, ProductCards, Title } from './parts';

/* Section 3 — a home that responds: the touch screen panel.
     0.00-0.12 title · 0.15-0.38 Welcome · 0.38-0.62 Movie · 0.62-0.84 Night · 0.86-1 product */

const MEDIA: StoryMedia = {
  frames: { base: asset('/story/responds'), count: 120 },
  video: asset('/story/responds.mp4'),
  videoM: asset('/story/responds-m.mp4'),
  poster: asset('/story/responds-poster.webp'),
  stills: [
    { src: asset('/scenes/panel.webp'), srcM: asset('/scenes/panel-m.webp'), beat: [0, 0.39], pos: '50% 60%', alt: 'A warm living room' },
    { src: asset('/scenes/panel.webp'), srcM: asset('/scenes/panel-m.webp'), beat: [0.39, 0.63], pos: '50% 60%', filter: 'brightness(0.45) saturate(0.85) sepia(0.25)' },
    { src: asset('/scenes/panel.webp'), srcM: asset('/scenes/panel-m.webp'), beat: [0.63, 1], pos: '50% 60%', filter: 'brightness(0.22) saturate(0.5) hue-rotate(190deg) sepia(0.15)' },
  ],
};

const SCENES = [
  { name: 'Welcome', beat: '0.15,0.38', d: 'M3 11l9-7 9 7M5 10v10h14V10' },
  { name: 'Movie', beat: '0.38,0.62', d: 'M3 6h18v12H3zM8 21h8M10 10l5 2-5 2z' },
  { name: 'Night', beat: '0.62,0.84', d: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z' },
  { name: 'Away', beat: '', d: 'M5 12h14M13 6l6 6-6 6' },
];

export default function Responds({ panel }: { panel?: Product }) {
  return (
    <ScrollStory id="responds" label="Intuitive interfaces: touch screen panel" media={MEDIA} length={6}>
      <Title eyebrow="A home that responds" title="Intuitive interfaces">
        One panel on the wall for scenes, lighting and climate.
      </Title>

      <Copy beat="0.15,1" n="01" tag="Touch screen panel" title="One tap sets the whole home">
        A 4-inch wall panel for scenes, lighting and climate. Tap Welcome, Movie or Night, and every connected device follows.
      </Copy>

      {/* The wall panel */}
      <Device beat="0.15,0.84">
        <div className="w-[290px] rounded-[30px] bg-gradient-to-b from-[#2a2d31] to-[#15171a] p-3 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/20">
          <div className="rounded-[22px] bg-[#07090c] p-4 text-white">
            <div className="flex items-center justify-between text-[11px] text-white/60">
              <span>Living room</span>
              <span>24°C</span>
            </div>
            <p className="mt-1 text-[22px] font-light">19:50</p>
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {SCENES.map((s) => (
                <div key={s.name} className="relative flex h-[84px] flex-col justify-between overflow-hidden rounded-2xl bg-white/[0.07] p-3">
                  {s.beat && <span data-beat={s.beat} className="beat-fade absolute inset-0 bg-white" />}
                  <Icon d={s.d} className="relative h-5 w-5 mix-blend-difference" />
                  <span className="relative text-[12px] font-medium mix-blend-difference">{s.name}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-between px-1 text-[10px] text-white/45">
              <span>Lights</span><span>Climate</span><span>Scenes</span>
            </div>
          </div>
        </div>
      </Device>

      <Glyph beat="0.17,0.38" label="Welcome · all lights on">
        <Icon d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </Glyph>
      <Glyph beat="0.4,0.62" label="Movie · lights down to 20%">
        <Icon d="M3 6h18v12H3zM8 21h8M10 10l5 2-5 2z" />
      </Glyph>
      <Glyph beat="0.64,0.84" label="Night · one downlight at 10%">
        <Icon d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
      </Glyph>

      <ProductCards beat="0.86,1" products={[panel]} />
    </ScrollStory>
  );
}
