'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  ariaLabel: string;
  /** how many pixels to scroll when arrows are pressed (≈ card width + gap) */
  step?: number;
}

export default function HorizontalScroller({ children, ariaLabel, step = 460 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const dragState = useRef<{ active: boolean; startX: number; startLeft: number; moved: boolean }>({
    active: false, startX: 0, startLeft: 0, moved: false,
  });

  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateEdges = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    updateEdges();
    el.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    return () => {
      el.removeEventListener('scroll', updateEdges);
      window.removeEventListener('resize', updateEdges);
    };
  }, [updateEdges]);

  const scrollBy = (delta: number) => {
    ref.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  // Drag-to-scroll with mouse (not touch — touch uses native panning)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      startLeft: el.scrollLeft,
      moved: false,
    };
    el.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const s = dragState.current;
    if (!s.active) return;
    const el = ref.current;
    if (!el) return;
    const dx = e.clientX - s.startX;
    if (Math.abs(dx) > 4) s.moved = true;
    el.scrollLeft = s.startLeft - dx;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const s = dragState.current;
    s.active = false;
    ref.current?.releasePointerCapture(e.pointerId);
    // Suppress click that would fire on the child link after a real drag
    if (s.moved) {
      const swallow = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); };
      window.addEventListener('click', swallow, { capture: true, once: true });
    }
  };

  return (
    <div className="relative">
      <div
        ref={ref}
        role="region"
        aria-label={ariaLabel}
        className="no-scrollbar overflow-x-auto overflow-y-hidden flex gap-4 sm:gap-6 pb-2 select-none cursor-grab active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ scrollBehavior: 'smooth' }}
      >
        {children}
      </div>

      <div className="hidden sm:flex absolute top-1/2 -translate-y-1/2 inset-x-0 justify-between pointer-events-none">
        <button
          type="button"
          onClick={() => scrollBy(-step)}
          aria-label="Vorherige Projekte"
          className={[
            'pointer-events-auto -ml-2 lg:-ml-5 w-12 h-12 rounded-full flex items-center justify-center',
            'bg-anthracite-900/80 backdrop-blur-sm text-sand text-2xl font-serif',
            'border border-anthracite-700/60 hover:bg-anthracite-900 transition-opacity duration-500',
            canPrev ? 'opacity-100' : 'opacity-0 pointer-events-none',
          ].join(' ')}
        >
          <span className="-mt-0.5">‹</span>
        </button>
        <button
          type="button"
          onClick={() => scrollBy(step)}
          aria-label="Nächste Projekte"
          className={[
            'pointer-events-auto -mr-2 lg:-mr-5 w-12 h-12 rounded-full flex items-center justify-center',
            'bg-anthracite-900/80 backdrop-blur-sm text-sand text-2xl font-serif',
            'border border-anthracite-700/60 hover:bg-anthracite-900 transition-opacity duration-500',
            canNext ? 'opacity-100' : 'opacity-0 pointer-events-none',
          ].join(' ')}
        >
          <span className="-mt-0.5">›</span>
        </button>
      </div>
    </div>
  );
}
