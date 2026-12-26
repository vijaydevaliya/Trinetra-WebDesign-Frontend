'use client';

import type { Product } from '../../lib/products';
import { asset } from '../../lib/site';
import ScrollStory, { type StoryMedia } from './ScrollStory';
import Phone, { Screen } from './Phone';
import { Copy, Device, Glyph, Icon, ProductCards, Row, Title } from './parts';

/* Section — private storage: Smart Lock for Cabinet.
   Only what the catalogue lists: compact electromechanical cabinet lock, RFID and app control.
     0.00-0.12 title · 0.15-0.5 locked, tap a card · 0.5-0.84 unlocked · 0.86-1 product */

const MEDIA: StoryMedia = {
  // video: asset('/story/storage.mp4'),
  // videoM: asset('/story/storage-m.mp4'),
  // poster: asset('/story/storage-poster.webp'),
  stills: [
    { src: asset('/scenes/cabinet.webp'), srcM: asset('/scenes/cabinet-m.webp'), beat: [0, 0.5], pos: '25% 60%', filter: 'brightness(0.32) saturate(0.6) hue-rotate(200deg) sepia(0.1)' },
    { src: asset('/scenes/cabinet.webp'), srcM: asset('/scenes/cabinet-m.webp'), beat: [0.5, 1], pos: '25% 60%', filter: 'brightness(0.8) sepia(0.22) saturate(1.05)', alt: 'A bedroom with a bedside chest of drawers' },
  ],
};

const LOCK = 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2';
const OPEN = 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 7.7-1.5M12 15v2';
const CARD = 'M3 6h18v12H3zM7 14h4M15 10a3 3 0 0 1 0 4M17.5 8.5a6 6 0 0 1 0 7';

export default function Storage({ cabinet }: { cabinet?: Product }) {
  return (
    <ScrollStory id="storage" label="Private storage: smart lock for cabinet" media={MEDIA} length={5}>
      <Title eyebrow="A home that protects" title="Private storage">
        Jewellery, documents and medicines, locked away and opened only by you.
      </Title>

      <Copy beat="0.15,1" n="01" tag="Smart lock for cabinet" title="Private things stay private">
        A compact electromechanical lock that fits inside cabinets and drawers. Open it with an RFID card or from the app.
      </Copy>

      <Device beat="0.15,0.84">
        <Phone>
          <Screen beat="0.15,0.5">
            <p className="text-[13px] font-semibold">Bedside drawer</p>
            <p className="text-white/50">Smart Lock for Cabinet</p>
            <div className="mx-auto mt-8 flex h-32 w-32 items-center justify-center rounded-full border border-white/15">
              <Icon d={LOCK} className="h-12 w-12" />
            </div>
            <p className="mt-4 text-center text-[13px] font-semibold">Locked</p>
            <div className="mt-8 space-y-2 text-[11px]">
              <Row k="Open with" v="RFID card or app" />
            </div>
            <span className="mt-auto rounded-full bg-white py-2.5 text-center text-[12px] font-semibold text-navy-950">Unlock</span>
          </Screen>
          <Screen beat="0.5,1">
            <p className="text-[13px] font-semibold">Bedside drawer</p>
            <p className="text-white/50">Smart Lock for Cabinet</p>
            <div className="mx-auto mt-8 flex h-32 w-32 items-center justify-center rounded-full bg-emerald-500/15 ring-2 ring-emerald-400">
              <Icon d={OPEN} className="h-12 w-12 text-emerald-300" />
            </div>
            <p className="mt-4 text-center text-[13px] font-semibold text-emerald-300">Unlocked</p>
            <div className="mt-8 space-y-2 text-[11px]">
              <Row k="Opened with" v="RFID card" />
            </div>
            <span className="mt-auto rounded-full bg-white/10 py-2.5 text-center text-[12px] font-semibold">Lock</span>
          </Screen>
        </Phone>
      </Device>

      <Glyph beat="0.2,0.48" label="RFID card tap">
        <Icon d={CARD} />
      </Glyph>
      <Glyph beat="0.52,0.84" label="Drawer unlocked">
        <Icon d={OPEN} />
      </Glyph>

      <ProductCards beat="0.86,1" products={[cabinet]} />
    </ScrollStory>
  );
}
