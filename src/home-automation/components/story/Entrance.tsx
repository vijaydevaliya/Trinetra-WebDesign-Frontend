'use client';

import type { Product } from '../../lib/products';
import { asset, cld } from '../../lib/site';
import ScrollStory, { type StoryMedia } from './ScrollStory';
import Phone, { Screen } from './Phone';
import { Copy, Device, Glyph } from './parts';

/* Section 1 — the entrance: video doorbell + face recognition lock.
   Scroll beats (0-1):
     0.00-0.13  title
     0.16-0.46  doorbell rings, live view on the phone
     0.49-0.77  face scan, door unlocks
     0.80-1.00  door open, entrance lights on, the two products
   The video for this section (see STORY_PROMPTS.md) should follow the same timing. */

const MEDIA: StoryMedia = {
  frames: { base: asset('/story/entrance'), count: 120 },
  // Drop the rendered files in public/story/ and uncomment:
  video: asset('/story/entrance.mp4'),
  videoM: asset('/story/entrance-m.mp4'),
  poster: asset('/story/entrance-poster.webp'),
  stills: [
    { src: asset('/scenes/doorbell.webp'), srcM: asset('/scenes/doorbell-m.webp'), beat: [0, 0.47], pos: '70% 50%', alt: 'A modern home at dusk' },
    { src: asset('/scenes/lock.webp'), srcM: asset('/scenes/lock-m.webp'), beat: [0.47, 0.79], pos: '50% 55%', dark: true },
    { src: asset('/scenes/lock.webp'), srcM: asset('/scenes/lock-m.webp'), beat: [0.79, 1], pos: '50% 55%', alt: 'The front entrance with its lights on' },
  ],
};

export default function Entrance({ doorbell, lock }: { doorbell?: Product; lock?: Product }) {
  return (
    <ScrollStory id="entrance" label="Smart entrance: video doorbell and face recognition lock" media={MEDIA} length={7}>
      {/* Title */}
      <div data-beat="0,0.13" data-first className="beat absolute inset-x-0 top-[22%] px-5 text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-white/75 sm:text-sm">A home that welcomes</p>
        <h2 className="mt-4 font-serif text-5xl leading-none text-white sm:text-7xl lg:text-8xl">Smart entrance</h2>
        <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
          Know who is at the door from anywhere, and let your family in without a key.
        </p>
      </div>

      {/* Copy blocks, one per beat */}
      <Copy beat="0.16,0.46" n="01" tag="Video doorbell" title="See who is at the door">
        A guest presses the bell and your phone shows them live in 1080p HD. Talk to them through two-way audio, wherever you are.
      </Copy>
      <Copy beat="0.49,0.77" n="02" tag="Face recognition lock-1" title="Your face is the key">
        Face unlock in 0.3 seconds. A wide-angle infrared camera recognises family even in complete darkness.
      </Copy>
      <Copy beat="0.8,1" n="03" tag="Welcome home" title="The door opens. The lights are already on.">
        Then one tap on the touch panel, or in the app, switches on the entrance lights.
      </Copy>

      {/* Phone with the app screens */}
      <Device beat="0.16,0.46">
        <Phone>
          <Screen beat="0.16,0.47">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-semibold">Front door</span>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-red-400">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-red-500" /> LIVE
              </span>
            </div>
            <div className="relative mt-3 aspect-[4/5] overflow-hidden rounded-2xl bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset('/story/entrance-cam.webp')} alt="" className="h-full w-full scale-110 object-cover" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_45%,rgba(0,0,0,0.65)_100%)]" />
              <span className="absolute left-2 top-2 rounded bg-black/50 px-1.5 py-0.5 text-[9px]">1080p</span>
              <span className="absolute bottom-2 left-2 text-[9px] text-white/80">7:42 PM · Motion alert</span>
            </div>
            <p className="mt-3 text-[13px] font-semibold">Someone is at the door</p>
            <p className="text-white/50">Doorbell pressed · just now</p>
            <div className="mt-auto grid grid-cols-2 gap-2 text-center text-[10px] text-white/70">
              <CallBtn color="bg-red-500" label="End" d="M3 15c5-5 13-5 18 0l-2.5 2.5-3-1.5v-2.5a10 10 0 0 0-5 0V16l-3 1.5z" />
              <CallBtn color="bg-white/15" label="Talk" d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zm-6 9a6 6 0 0 0 12 0M12 18v3" stroke />
            </div>
          </Screen>

        </Phone>
      </Device>

      {/* Function icons floating over the scene, like Keus's "set time" / "Motion sensor" */}
      <Glyph beat="0.19,0.46" label="Doorbell pressed">
        <span className="ring absolute inset-0 rounded-full border border-white/60" />
        <span className="ring absolute inset-0 rounded-full border border-white/60" style={{ animationDelay: '1.2s' }} />
        <svg viewBox="0 0 24 24" className="bell-swing h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /><path d="M12 3v2" />
        </svg>
      </Glyph>
      <Glyph beat="0.5,0.63" label="Infrared face scan">
        <FaceGlyph scan className="h-12 w-12" />
      </Glyph>
      <Glyph beat="0.65,0.77" label="Unlocked in 0.3 s">
        <LockGlyph open className="h-11 w-11" />
      </Glyph>
      <Glyph beat="0.82,1" label="Entrance lights on">
        <svg viewBox="0 0 24 24" className="h-11 w-11" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
          <path d="M12 0.5v0M3 9H1.5M22.5 9H21M5 3.5 4 2.5M19 3.5l1-1" />
        </svg>
      </Glyph>

      {/* The two products, at the end */}
      <div data-beat="0.84,1" className="beat absolute inset-x-4 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex flex-col gap-3 sm:flex-row md:inset-x-auto md:bottom-10 md:right-10">
        {[doorbell, lock].filter(Boolean).map((p) => (
          <a
            key={p!.key}
            href="#demo"
            data-interest={p!.short}
            className="flex items-center gap-3 rounded-2xl bg-white/95 p-2.5 pr-5 text-navy-950 shadow-xl shadow-black/40 transition hover:bg-white"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cld(p!.image, 160)} alt="" className="h-14 w-14 rounded-xl bg-stone-100 object-contain p-1 mix-blend-multiply" />
            <span>
              <span className="block text-[10px] uppercase tracking-[0.18em] text-navy-950/50">{p!.category}</span>
              <span className="block text-sm font-semibold leading-tight">{p!.short}</span>
              <span className="mt-0.5 block text-xs font-medium text-brand-700">Ask about this →</span>
            </span>
          </a>
        ))}
      </div>
    </ScrollStory>
  );
}



function CallBtn({ color, label, d, stroke }: { color: string; label: string; d: string; stroke?: boolean }) {
  return (
    <span className="flex flex-col items-center gap-1">
      <span className={`flex h-11 w-11 items-center justify-center rounded-full ${color}`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill={stroke ? 'none' : 'currentColor'} stroke={stroke ? 'currentColor' : 'none'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} />
        </svg>
      </span>
      {label}
    </span>
  );
}

function FaceGlyph({ className = '', scan }: { className?: string; scan?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M4 14V8a4 4 0 0 1 4-4h6M34 4h6a4 4 0 0 1 4 4v6M44 34v6a4 4 0 0 1-4 4h-6M14 44H8a4 4 0 0 1-4-4v-6" />
      <path d="M17 19v3M31 19v3M24 20v8h-2M18 33c3.5 3 8.5 3 12 0" />
      {scan && (
        <line x1="6" x2="42" y1="24" y2="24" stroke="#67dfe8" strokeWidth="1.4" style={{ transform: 'translateY(calc((var(--b) * 2 - 1) * 16px))' }} />
      )}
    </svg>
  );
}

function LockGlyph({ className = '', open }: { className?: string; open?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d={open ? 'M8 11V7a4 4 0 0 1 7.7-1.5' : 'M8 11V7a4 4 0 0 1 8 0v4'} />
      <path d="M12 15v2" />
    </svg>
  );
}
