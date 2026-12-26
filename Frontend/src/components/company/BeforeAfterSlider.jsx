import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Blinds, Fan, Lightbulb, MoveHorizontal, PanelLeftClose, Tv } from 'lucide-react';

// Both images show the same room from the same angle and are 4:3, so they line
// up exactly. If you swap the photo, replace both and update x / y below.
const PLAN_IMAGE = '/showcase/smart-bedroom-plan.webp';
const ROOM_IMAGE = '/projects/bedroom-contemporary-retreat.webp';

// x / y = position of the device on the image, in percent.
const DEVICES = [
  { id: 'fan', name: 'Smart Fan', desc: 'Control speed and timers from the app or a wall panel.', icon: Fan, x: 23.5, y: 5.5 },
  { id: 'curtains', name: 'Motorised Curtains', desc: 'Open and close by schedule, remote, or voice.', icon: PanelLeftClose, x: 30.5, y: 38 },
  { id: 'lighting', name: 'Cove & Accent Lighting', desc: 'Dim and change warmth to suit the time of day.', icon: Lightbulb, x: 79.5, y: 32 },
  { id: 'tv', name: 'Entertainment Scene', desc: 'One tap dims the lights and closes the curtains.', icon: Tv, x: 53.5, y: 50 },
  { id: 'blinds', name: 'Automated Blinds', desc: 'Adjust daylight and privacy without leaving bed.', icon: Blinds, x: 93.5, y: 28 },
];

const clamp = (n) => Math.min(100, Math.max(0, n));

export const BeforeAfterSlider = () => {
  // Percentage of the image, from the left, that shows the design plan.
  const [pos, setPos] = useState(45);
  const [dragging, setDragging] = useState(false);
  const [activeId, setActiveId] = useState('lighting');
  const frameRef = useRef(null);

  const moveTo = (clientX) => {
    const rect = frameRef.current.getBoundingClientRect();
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    moveTo(e.clientX);
  };

  const handleKeyDown = (e) => {
    const next = { ArrowLeft: pos - 5, ArrowRight: pos + 5, Home: 0, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setPos(clamp(next));
  };

  // Selecting a device also uncovers it if the plan is currently over it.
  const selectDevice = (device) => {
    setActiveId(device.id);
    setPos((p) => (device.x < p + 6 ? clamp(device.x - 12) : p));
  };

  const ease = dragging ? '' : 'transition-all duration-500 ease-out';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
      {/* Plan / finished room comparison */}
      <div className="lg:col-span-8">
        <div
          ref={frameRef}
          onPointerDown={handlePointerDown}
          onPointerMove={(e) => dragging && moveTo(e.clientX)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className="relative w-full aspect-[4/3] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-brand-500/20 bg-navy-800 select-none cursor-ew-resize touch-pan-y"
        >
          <img
            src={ROOM_IMAGE}
            alt="Finished bedroom with cove lighting, curtains, blinds, ceiling fan and TV wall"
            draggable={false}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <img
            src={PLAN_IMAGE}
            alt="Design drawing of the same bedroom"
            draggable={false}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover ${ease}`}
            style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          />

          <span className={`absolute left-3 bottom-3 sm:left-5 sm:bottom-5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-white text-navy-900 shadow-lg pointer-events-none transition-opacity ${pos < 22 ? 'opacity-0' : ''}`}>
            Design Plan
          </span>
          <span className={`absolute right-3 bottom-3 sm:right-5 sm:bottom-5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold bg-brand-700 text-white shadow-lg pointer-events-none transition-opacity ${pos > 74 ? 'opacity-0' : ''}`}>
            Smart Home
          </span>

          {/* Divider line */}
          <div
            className={`absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(4,16,31,0.5)] pointer-events-none ${ease}`}
            style={{ left: `${pos}%` }}
          />
          {/* Handle: stops short of the edges so it is never cut off */}
          <div
            role="slider"
            tabIndex={0}
            aria-label="Compare design plan and finished smart home"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% design plan`}
            onKeyDown={handleKeyDown}
            className={`absolute top-[74%] w-11 h-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white text-brand-700 flex items-center justify-center shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400 ${ease}`}
            style={{ left: `clamp(28px, ${pos}%, calc(100% - 28px))` }}
          >
            <MoveHorizontal className="w-5 h-5" />
          </div>

          {/* Numbered device points */}
          {DEVICES.map((device, i) => {
            const active = device.id === activeId;
            return (
              <button
                key={device.id}
                type="button"
                aria-label={`Show ${device.name}`}
                aria-pressed={active}
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => selectDevice(device)}
                className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 sm:w-9 sm:h-9 rounded-full text-xs sm:text-sm font-bold border-2 border-white shadow-lg cursor-pointer transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400 ${
                  active ? 'bg-brand-700 text-white scale-110 ring-4 ring-brand-400/50' : 'bg-white text-brand-700 hover:scale-110'
                }`}
                style={{ left: `${device.x}%`, top: `max(${device.y}%, 24px)` }}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-xs sm:text-sm text-navy-700 text-center">
          Drag the handle to compare, or tap a number to see the device.
        </p>
      </div>

      {/* Device list */}
      <div className="lg:col-span-4 flex flex-col gap-3">
        {DEVICES.map((device, i) => {
          const active = device.id === activeId;
          const Icon = device.icon;
          return (
            <button
              key={device.id}
              type="button"
              aria-pressed={active}
              onClick={() => selectDevice(device)}
              className={`w-full flex items-start gap-3.5 p-4 rounded-2xl border text-left transition-colors duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-400 ${
                active ? 'bg-white border-brand-500 shadow-lg shadow-brand-500/10' : 'bg-white/60 border-brand-500/15 hover:border-brand-400 hover:bg-white'
              }`}
            >
              <span className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${active ? 'bg-brand-700 text-white' : 'bg-brand-100 text-brand-700'}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-bold text-navy-950">{i + 1}. {device.name}</span>
                <span className="block mt-0.5 text-xs text-navy-700 leading-relaxed">{device.desc}</span>
              </span>
            </button>
          );
        })}
        <Link
          to="/products"
          className="mt-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-brand-700 hover:bg-brand-900 text-white text-sm font-semibold transition-colors"
        >
          View Smart Home Products
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
