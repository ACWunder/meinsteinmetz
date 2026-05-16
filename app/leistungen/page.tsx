import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import { services, site } from '@/lib/site';
import { gallery, categoryLabels, type Category } from '@/lib/gallery';

export const metadata: Metadata = {
  title: 'Leistungen',
  description: 'Grabgestaltung, Renovierung, Inschriften, Ritzbilder, Tierdenkmäler und Accessoires — alle Leistungen unseres Steinmetzbetriebs in Wien.',
};

const slugToCategory: Record<string, Category> = {
  grabgestaltung: 'grabsteine',
  renovierung: 'renovierung',
  inschriften: 'inschriften',
  ritzbilder: 'ritzbilder',
  tierdenkmaeler: 'tiere',
  accessoires: 'accessoires',
};

export default function Leistungen() {
  return (
    <>
      {/* Page header */}
      <section className="pt-36 sm:pt-48 pb-20 sm:pb-28 bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <Reveal>
            <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-8">
              Was wir tun
            </p>
            <h1 className="font-serif font-light text-[44px] sm:text-[68px] md:text-[84px] leading-[1.04] text-anthracite-900 max-w-[18ch]">
              Leistungen mit ruhiger Hand.
            </h1>
            <p className="mt-8 max-w-2xl text-[17px] leading-[1.7] text-anthracite-700">
              Sechs Felder, ein Handwerk. Von der ersten Beratung bis zur Aufstellung
              führen wir jede Arbeit selbst aus — auch die Behördenwege übernehmen wir auf Wunsch.
            </p>
          </Reveal>

          {/* In-page navigation */}
          <Reveal delay={0.15} className="mt-14 flex flex-wrap gap-x-1 gap-y-1 border-t border-anthracite-200 pt-7">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`#${s.slug}`}
                className="text-[12px] uppercase tracking-widest2 px-4 py-2 border border-transparent hover:border-anthracite-200 hover:text-bronzeDark text-anthracite-700 transition-colors"
              >
                {s.title}
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Six sections */}
      {services.map((s, i) => {
        const cat = slugToCategory[s.slug];
        const sample = gallery.filter((g) => g.category === cat).slice(0, 3);
        const dark = i % 2 === 1;
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={dark ? 'bg-anthracite-950 text-sand' : 'bg-sand'}
          >
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-36 grid md:grid-cols-12 gap-12 sm:gap-16">
              <div className="md:col-span-5">
                <Reveal>
                  <p className={`text-[11px] uppercase tracking-widest2 mb-7 ${dark ? 'text-sand/65' : 'text-bronzeDark'}`}>
                    0{i + 1} &middot; {categoryLabels[cat]}
                  </p>
                  <h2 className={`font-serif font-light text-[38px] sm:text-[52px] leading-[1.05] ${dark ? 'text-sand' : 'text-anthracite-900'}`}>
                    {s.title}
                  </h2>
                </Reveal>
                <Reveal delay={0.15} className="mt-8 space-y-5">
                  {s.body.map((para, j) => (
                    <p key={j} className={`text-[16px] sm:text-[17px] leading-[1.75] ${dark ? 'text-sand/80' : 'text-anthracite-700'} max-w-xl`}>
                      {para}
                    </p>
                  ))}
                </Reveal>
                <Reveal delay={0.3}>
                  <Link
                    href={`/galerie?kategorie=${cat}`}
                    className={`mt-10 inline-flex items-center gap-3 border-b pb-1 text-[12px] uppercase tracking-widest2 transition-colors
                      ${dark ? 'border-sand/40 text-sand hover:border-sand' : 'border-anthracite-300 text-anthracite-900 hover:border-bronze hover:text-bronzeDark'}`}
                  >
                    Beispiele ansehen <span>→</span>
                  </Link>
                </Reveal>
              </div>

              <div className="md:col-span-7 md:col-start-6">
                {sample.length > 0 && (
                  <Reveal delay={0.25}>
                    <div className="grid grid-cols-2 gap-3 sm:gap-5">
                      {sample[0] && (
                        <div className="relative col-span-2 aspect-[4/3] overflow-hidden bg-anthracite-800">
                          <Image
                            src={sample[0].src}
                            alt={sample[0].alt}
                            fill
                            sizes="(min-width: 768px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      )}
                      {sample.slice(1).map((img) => (
                        <div key={img.src} className="relative aspect-[3/4] overflow-hidden bg-anthracite-800">
                          <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            sizes="(min-width: 768px) 25vw, 50vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA Block */}
      <section className="bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-7">
              Beratung
            </p>
            <h2 className="font-serif font-light text-[36px] sm:text-[52px] leading-[1.05] text-anthracite-900 max-w-3xl mx-auto">
              Was sich machen lässt, sehen wir am besten gemeinsam.
            </h2>
            <p className="mt-7 max-w-xl mx-auto text-[16px] leading-[1.7] text-anthracite-700">
              Kostenvoranschlag, Beratung vor Ort und Einholung von
              Deckelbewilligungen &mdash; wir nehmen Ihnen die Wege ab.
            </p>
            <div className="mt-11 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-anthracite-400 pb-1 text-[12px] uppercase tracking-widest2 text-anthracite-900 hover:border-bronze hover:text-bronzeDark transition-colors"
              >
                Anfrage senden <span>→</span>
              </Link>
              <a
                href={`tel:${site.phoneHref}`}
                className="text-[12px] uppercase tracking-widest2 text-anthracite-700 hover:text-bronzeDark transition-colors"
              >
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
