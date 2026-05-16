'use client';
import { useMemo, useState } from 'react';
import Reveal from '@/components/Reveal';
import GalleryTile from '@/components/GalleryTile';
import Lightbox from '@/components/Lightbox';
import { gallery, categoryLabels, type Category, type GalleryImage } from '@/lib/gallery';

const filterOptions: { value: 'alle' | Category; label: string; count?: number }[] = [
  { value: 'alle',         label: 'Alle' },
  { value: 'grabsteine',   label: 'Grabsteine' },
  { value: 'renovierung',  label: 'Renovierungen' },
  { value: 'inschriften',  label: 'Inschriften' },
  { value: 'ritzbilder',   label: 'Ritzbilder' },
  { value: 'tiere',        label: 'Tierdenkmäler' },
  { value: 'accessoires',  label: 'Accessoires' },
];

export default function GalleryClient({ initialCategory }: { initialCategory: string }) {
  const validCats = filterOptions.map((f) => f.value);
  const safeInitial = (validCats.includes(initialCategory as any) ? initialCategory : 'alle') as typeof filterOptions[number]['value'];
  const [active, setActive] = useState(safeInitial);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (active === 'alle') return gallery;
    return gallery.filter((g) => g.category === active);
  }, [active]);

  const current: GalleryImage | null = openIndex !== null ? filtered[openIndex] ?? null : null;

  const prev = () =>
    setOpenIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () =>
    setOpenIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  return (
    <>
      <section className="pt-36 sm:pt-48 pb-16 sm:pb-20 bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-8">
              Werkstücke
            </p>
            <h1 className="font-serif font-light text-[44px] sm:text-[68px] md:text-[84px] leading-[1.04] text-anthracite-900">
              Liebe zum Detail.
            </h1>
            <p className="mt-8 max-w-2xl text-[17px] leading-[1.7] text-anthracite-700">
              Ein Friedhof mit seinen vielen verschiedenen Grabsteinen ist — so paradox
              das klingt — eine Einladung ans Leben und Weiterleben. Hier sehen Sie
              Arbeiten, die in unserer Werkstatt entstanden sind.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-14 flex flex-wrap items-center gap-x-1 gap-y-2 border-t border-anthracite-200 pt-6">
            {filterOptions.map((opt) => {
              const active_ = opt.value === active;
              const count = opt.value === 'alle' ? gallery.length : gallery.filter((g) => g.category === opt.value).length;
              return (
                <button
                  key={opt.value}
                  onClick={() => setActive(opt.value)}
                  className={[
                    'text-[12px] uppercase tracking-widest2 px-4 py-2 transition-colors border',
                    active_
                      ? 'border-anthracite-900 text-anthracite-900 bg-sand'
                      : 'border-transparent text-anthracite-600 hover:text-bronzeDark',
                  ].join(' ')}
                >
                  {opt.label} <span className="ml-1.5 text-anthracite-400 text-[10px]">{count}</span>
                </button>
              );
            })}
          </Reveal>
        </div>
      </section>

      <section className="bg-sand pb-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-10 sm:pt-14">
          <div
            className="
              gap-3 sm:gap-5
              [column-fill:_balance]
              columns-1 sm:columns-2 lg:columns-3
            "
          >
            {filtered.map((img, i) => (
              <div key={img.src} className="mb-3 sm:mb-5 break-inside-avoid">
                <GalleryTile image={img} index={i} onClick={() => setOpenIndex(i)} />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center font-serif italic text-anthracite-500 py-20">
              Keine Bilder in dieser Kategorie.
            </p>
          )}
        </div>
      </section>

      <Lightbox image={current} onClose={() => setOpenIndex(null)} onPrev={prev} onNext={next} />
    </>
  );
}
