'use client';

/* Scroll-driven story section, built the way keus.in does it:
   - a pinned full-screen stage,
   - a pre-rendered 3D video whose playhead follows the scroll position
     (scroll down = the camera moves, the door opens, lights come on; scroll up = it rewinds),
   - overlay "beats" (headlines, app screens, icons, captions) that fade in and out at set points.

   Mark any overlay element with data-beat="from,to" (scroll progress 0-1).
   Inside a beat, CSS can use --b (0-1 progress within that beat); the whole stage gets --p.
   Playback, best first:
   - `frames`: a WebP image sequence drawn on a canvas. No video seeking, so it never stutters, and the two frames
     either side of the scroll position are blended, so motion stays fluid between rendered frames. Frames load
     coarse-to-fine (every 16th, then 8th, 4th, 2nd, all), so the story is scrubbable within a few hundred KB.
   - `video`: an MP4 whose playhead follows the scroll (seeking is slower and can step on some devices).
   - `stills`: photos that cross-fade at set points, until a render exists. */

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export type Still = {
  src: string;
  srcM?: string;
  beat: [number, number];
  pos?: string;
  dark?: boolean;
  /** Any CSS filter, e.g. a dimmed "movie" look. Overrides `dark`. */
  filter?: string;
  alt?: string;
};
export type StoryMedia = {
  /** Image sequence: `${base}/d/0000.webp` (desktop) and `${base}/m/0000.webp` (phones), `count` frames each. */
  frames?: { base: string; count: number };
  /** Landscape render for tablets and desktops, e.g. /home-automations/story/entrance.mp4 */
  video?: string;
  /** Portrait render for phones. Falls back to `video`, then to `stills`. */
  videoM?: string;
  poster?: string;
  stills: Still[];
};

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export default function ScrollStory({
  id,
  label,
  media,
  length = 6,
  children,
}: {
  id: string;
  label: string;
  media: StoryMedia;
  /** Section height in screens. More screens = slower story. */
  length?: number;
  children: ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);

    const beats = Array.from(el.querySelectorAll<HTMLElement>('[data-beat]')).map((b) => {
      const [a, z] = (b.dataset.beat ?? '0,1').split(',').map(Number);
      return { b, a, z };
    });

    const isPhone = window.matchMedia('(max-width: 767px)').matches;
    const video = el.querySelector<HTMLVideoElement>('video[data-scrub]');
    const canvas = el.querySelector<HTMLCanvasElement>('canvas[data-seq]');
    const seq = canvas ? frameSequence(canvas, isPhone) : null;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let target = 0;
    let shown = 0;
    let raf = 0;
    let active = false;

    const apply = (p: number) => {
      el.style.setProperty('--p', p.toFixed(4));
      for (const { b, a, z } of beats) {
        const edge = Math.min(0.035, (z - a) / 4);
        let o: number;
        if (p < a) o = a <= 0 ? 1 : clamp((p - (a - edge)) / edge);
        else if (p > z) o = z >= 1 ? 1 : clamp(1 - (p - z) / edge);
        else o = 1;
        b.style.setProperty('--o', o.toFixed(3));
        b.style.setProperty('--b', clamp((p - a) / (z - a)).toFixed(3));
        b.style.visibility = o > 0.001 ? 'visible' : 'hidden';
      }
      target = p;
    };

    // Ease the playhead toward the scroll position, so fast scrolling still looks like camera motion.
    const tick = () => {
      if (seq) {
        shown = smooth ? shown + (target - shown) * 0.22 : target;
        if (Math.abs(target - shown) < 0.0002) shown = target;
        seq.draw(shown, shown === target);
      } else if (video && video.duration && video.readyState >= 1) {
        shown = smooth ? shown + (target - shown) * 0.14 : target;
        const t = shown * (video.duration - 0.05);
        if (Math.abs(video.currentTime - t) > 0.016 && !video.seeking) video.currentTime = t;
      }
      if (active) raf = requestAnimationFrame(tick);
    };

    // iOS only allows seeking a video after it has been played once from a user gesture.
    const unlock = () => {
      if (!video) return;
      video.play().then(() => video.pause()).catch(() => {});
      window.removeEventListener('touchstart', unlock);
    };
    if (video && isPhone) window.addEventListener('touchstart', unlock, { once: true, passive: true });

    apply(0);
    // Lazy-load: fetch the video only when the visitor is about two screens away from this section,
    // so a page with many story videos still opens light.
    const loader = video || seq
      ? ScrollTrigger.create({
          trigger: el,
          start: 'top bottom+=200%',
          once: true,
          onEnter: () => {
            if (seq) {
              seq.load(() => seq.draw(shown, shown === target));
            } else if (video) {
              video.preload = 'auto';
              video.load();
            }
          },
        })
      : null;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (s) => apply(s.progress),
      onToggle: (s) => {
        active = s.isActive;
        cancelAnimationFrame(raf);
        if (active && (video || seq)) raf = requestAnimationFrame(tick);
        else if (seq) {
          shown = target; // leaving the section: settle on the first or last frame
          seq.draw(shown, true);
        }
      },
    });
    apply(st.progress);
    shown = target;
    const onResize = () => seq?.resize(shown);
    window.addEventListener('resize', onResize);

    return () => {
      st.kill();
      loader?.kill();
      cancelAnimationFrame(raf);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('resize', onResize);
      seq?.dispose();
    };
  }, []);

  const hasFrames = !!media.frames;
  const hasVideo = !hasFrames && !!(media.video || media.videoM);

  return (
    <section ref={root} id={id} aria-label={label} className="story relative" style={{ height: `${length * 100}vh` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-navy-950">
        {hasFrames ? (
          <>
            {media.poster && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img src={media.poster} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover" />
            )}
            <canvas
              data-seq
              data-base={media.frames!.base}
              data-count={media.frames!.count}
              className="absolute inset-0 h-full w-full"
              aria-hidden
            />
          </>
        ) : hasVideo ? (
          <video
            data-scrub
            muted
            playsInline
            preload="none"
            poster={media.poster}
            className="absolute inset-0 h-full w-full object-cover"
            aria-hidden
          >
            {media.videoM && <source src={media.videoM} media="(max-width: 767px)" type="video/mp4" />}
            {media.video && <source src={media.video} type="video/mp4" />}
          </video>
        ) : (
          media.stills.map((s, i) => (
            <picture key={i} data-beat={`${s.beat[0]},${s.beat[1]}`} data-first={s.beat[0] === 0 ? '' : undefined} className="beat-fade absolute inset-0">
              {s.srcM && <source media="(max-width: 767px)" srcSet={s.srcM} />}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={s.src}
                alt={s.alt ?? ''}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`story-still absolute inset-0 h-full w-full object-cover ${s.dark ? 'story-still-dark' : ''}`}
                style={{ objectPosition: s.pos, filter: s.filter }}
              />
            </picture>
          ))
        )}
        {/* legibility */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-950/75 via-navy-950/15 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-navy-950/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/80 to-transparent" />
        <div className="relative h-full">{children}</div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- image-sequence player */

function frameSequence(canvas: HTMLCanvasElement, isPhone: boolean) {
  const base = canvas.dataset.base!;
  const count = Number(canvas.dataset.count);
  const dir = isPhone ? 'm' : 'd';
  const url = (i: number) => `${base}/${dir}/${String(i).padStart(4, '0')}.webp`;
  const imgs: (HTMLImageElement | null)[] = new Array(count).fill(null);
  const ctx = canvas.getContext('2d', { alpha: false })!;
  let lastKey = '';
  let disposed = false;

  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (w && h && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
      ctx.imageSmoothingQuality = 'high';
      lastKey = '';
    }
  };

  const cover = (img: HTMLImageElement, alpha: number) => {
    const { width: w, height: h } = canvas;
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s;
    const dh = img.naturalHeight * s;
    ctx.globalAlpha = alpha;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  };

  let lastP = 0;
  let snap = 0; // 0 = blending while moving, 1 = settled on a single sharp frame

  // Blend the nearest loaded frames either side of the exact position. Only neighbours are blended (never
  // frames far apart while the sequence is still loading), the cross-fade is kept short, and once the
  // scroll comes to rest the picture eases onto the nearest single frame, so a still screen is always sharp.
  function draw(p: number, settled = false) {
    snap = settled ? Math.min(1, snap + 0.12) : 0;
    lastP = p;
    fit(); // always match the on-screen size (a canvas starts at 300x150, which would be stretched and blurry)
    const f = Math.max(0, Math.min(count - 1, p * (count - 1)));
    let lo = Math.floor(f);
    let hi = Math.ceil(f);
    while (lo > 0 && !imgs[lo]) lo--;
    while (hi < count - 1 && !imgs[hi]) hi++;
    const a = imgs[lo];
    const b = imgs[hi];
    if (!a && !b) return;
    const raw = a && b && hi > lo ? (f - lo) / (hi - lo) : 0;
    let t = hi - lo <= 2 ? Math.min(1, Math.max(0, (raw - 0.2) / 0.6)) : raw < 0.5 ? 0 : 1;
    t += (Math.round(t) - t) * snap;
    const key = `${lo}|${hi}|${t.toFixed(3)}`;
    if (key === lastKey) return;
    lastKey = key;
    cover((a ?? b)!, 1);
    if (a && b && t > 0.004) {
      if (t > 0.996) cover(b, 1);
      else cover(b, t);
    }
    ctx.globalAlpha = 1;
  }

  const load = (onFrame: () => void) => {
    const order: number[] = [];
    const seen = new Set<number>();
    const add = (i: number) => {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    };
    for (const step of [16, 8, 4, 2, 1]) {
      for (let i = 0; i < count; i += step) add(i);
      add(count - 1);
    }
    let next = 0;
    const worker = async () => {
      while (!disposed && next < order.length) {
        const i = order[next++];
        const img = new Image();
        img.decoding = 'async';
        img.src = url(i);
        try {
          await img.decode();
        } catch {
          continue;
        }
        if (disposed) return;
        imgs[i] = img;
        lastKey = '';
        onFrame();
      }
    };
    for (let k = 0; k < 6; k++) worker();
  };

  // re-fit when the stage changes size (phone rotation, address bar, window resize)
  const ro = new ResizeObserver(() => {
    lastKey = '';
    draw(lastP, true);
  });
  ro.observe(canvas);

  return {
    draw,
    load,
    resize: (p: number) => {
      fit();
      draw(p, true);
    },
    dispose: () => {
      disposed = true;
      ro.disconnect();
    },
  };
}
