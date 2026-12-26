import type { ReactNode } from 'react';

/** A phone with a dark app screen, drawn in HTML so the app UI stays sharp and editable. */
export default function Phone({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative aspect-[9/19] w-[250px] rounded-[42px] bg-[#0d0f12] p-[9px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/25 ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-[#0b1320] text-white">
        <div className="absolute left-1/2 top-2 z-10 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-black" />
        {children}
      </div>
    </div>
  );
}

/** Several app screens stacked in one phone; each fades in on its own scroll beat. */
export function Screen({ beat, children }: { beat: string; children: ReactNode }) {
  return (
    <div data-beat={beat} className="beat-fade absolute inset-0 flex flex-col px-4 pb-5 pt-11 text-[11px]">
      {children}
    </div>
  );
}
