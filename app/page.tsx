import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import HorizontalScroller from '@/components/HorizontalScroller';
import Faq from '@/components/Faq';
import { services, faqs, testimonials, site } from '@/lib/site';
import { gallery } from '@/lib/gallery';

export default function Home() {
  const featured = gallery
    .filter((g) => g.category === 'grabsteine')
    .slice(0, 10);

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Hero />

      {/* Anchor for the down-arrow */}
      <div id="nach-hero" />

      {/* ── Wertversprechen ───────────────────────── */}
      <section className="bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-36 grid gap-14 md:grid-cols-12">
          <Reveal className="md:col-span-5" as="div">
            <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-7">
              Werkstatt &amp; Handschrift
            </p>
            <h2 className="font-serif font-light text-[36px] sm:text-[44px] md:text-[56px] leading-[1.05] text-anthracite-900">
              Ein letztes Geschenk &mdash; mit ruhiger Hand gefertigt.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7 space-y-6 text-[17px] leading-[1.75] text-anthracite-700" delay={0.15}>
            <p>
              Wir sind ein traditionsreicher Familienbetrieb mit Sitz in {site.address.city}.
              Steinmaterial, Laternen und Vasen liefern wir oft in deutlich kürzeren
              Wartezeiten als üblich &mdash; ohne Qualitätsabstriche.
            </p>
            <p>
              Standardmaterialien sind in 1&ndash;4 Wochen verfügbar. Bei
              Sonderanfertigungen informieren wir Sie früh und transparent über
              Verfügbarkeit und Zeitrahmen.
            </p>
            <ul className="grid grid-cols-2 gap-y-2 pt-4 text-[14px] text-anthracite-800">
              {['Persönlicher Service', 'Faire Preise', 'Kostenlose Begutachtung', 'Behördenwege'].map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="w-5 h-px bg-bronze" /> {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Leistungen Teaser ─────────────────────── */}
      <section className="bg-sand">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-36">
          <Reveal>
            <SectionLabel
              eyebrow="Leistungen"
              title="Sechs Felder, ein Handwerk."
              intro="Von der ersten Skizze über die Steinauswahl bis zur fachgerechten Aufstellung — alles aus einer Hand."
            />
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 0.06} className="group">
                <Link href={`/leistungen#${s.slug}`} className="block">
                  <div className="flex items-baseline justify-between mb-5">
                    <span className="font-serif text-[14px] text-bronzeDark">0{i + 1}</span>
                    <span className="text-[11px] uppercase tracking-widest2 text-anthracite-500 group-hover:text-bronze transition-colors">
                      Erfahren
                    </span>
                  </div>
                  <h3 className="font-serif font-light text-[28px] sm:text-[32px] leading-tight text-anthracite-900 group-hover:text-bronzeDark transition-colors duration-500">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.7] text-anthracite-700 max-w-md">
                    {s.teaser}
                  </p>
                  <span className="mt-6 block h-px w-full bg-anthracite-200 group-hover:bg-bronze transition-colors duration-500" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Letzte Projekte — Horizontal Scroll ───── */}
      <section className="bg-anthracite-950 text-sand py-24 sm:py-36">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 mb-12 flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionLabel
              eyebrow="Letzte Projekte"
              title="Werkstücke aus unserer Hand."
              intro="Wischen, ziehen oder über die Pfeile durchklicken."
              light
            />
          </Reveal>
          <Reveal delay={0.2}>
            <Link
              href="/galerie"
              className="hidden sm:inline-flex items-center gap-3 border-b border-sand/40 pb-1 text-[12px] uppercase tracking-widest2 text-sand hover:border-sand transition-colors"
            >
              Zur vollständigen Galerie
              <span>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="pl-5 sm:pl-8">
          <HorizontalScroller ariaLabel="Letzte Projekte">
            {featured.map((img, i) => (
              <Link
                key={img.src}
                href="/galerie"
                draggable={false}
                className="relative block shrink-0 w-[78vw] sm:w-[440px] aspect-[3/4] overflow-hidden bg-anthracite-800 group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 640px) 440px, 78vw"
                  loading={i < 2 ? 'eager' : 'lazy'}
                  className="object-cover transition-transform duration-[800ms] ease-soft group-hover:scale-[1.04] pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-anthracite-950/85 to-transparent p-5 pt-12">
                  <span className="text-[11px] uppercase tracking-widest2 text-sand/70">
                    Projekt {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-2 text-[15px] leading-snug text-sand line-clamp-2">
                    {img.alt.split(',')[0]}
                  </p>
                </div>
              </Link>
            ))}
            <div className="shrink-0 w-5 sm:w-8" aria-hidden />
          </HorizontalScroller>
        </div>
      </section>

      {/* ── Standort-SEO ─────────────────────────── */}
      <section className="bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-5">
            <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-7">
              Einzugsgebiet
            </p>
            <h2 className="font-serif font-light text-[36px] sm:text-[44px] leading-[1.08] text-anthracite-900">
              Steinmetz für Donaustadt, Floridsdorf, Kagran und Aspern.
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.15}>
            <p className="text-[17px] leading-[1.75] text-anthracite-700">
              Unser Hauptsitz in der Biberhaufenweg 51 liegt im Herzen der Donaustadt.
              Von hier aus betreuen wir Friedhöfe in ganz Wien und im Wiener Umland.
              Für Besichtigungen kommen wir auch direkt zur Grabstelle.
            </p>
            <ul className="mt-10 flex flex-wrap gap-x-3 gap-y-3">
              {site.serviceArea.map((s) => (
                <li
                  key={s}
                  className="px-4 py-2 border border-anthracite-300 text-[13px] text-anthracite-800 hover:border-bronze hover:text-bronzeDark transition-colors"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────── */}
      <section className="bg-sand">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <SectionLabel
              eyebrow="Stimmen"
              title="Was unsere Kund:innen sagen."
              intro="Diese Karten sind Platzhalter — hier kommen echte Google-Bewertungen rein."
            />
          </Reveal>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 0.08} className="border border-anthracite-200 p-8 bg-sandLight/50">
                <p className="font-serif text-[22px] leading-[1.45] text-anthracite-800 italic">
                  „{t.quote}"
                </p>
                <div className="mt-7 flex items-center gap-3 text-[12px] uppercase tracking-widest2 text-anthracite-500">
                  <span className="w-6 h-px bg-bronze" />
                  {t.name} &middot; {t.role}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────── */}
      <section className="bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-36 grid md:grid-cols-12 gap-14">
          <Reveal className="md:col-span-4">
            <SectionLabel
              eyebrow="Häufige Fragen"
              title="Was Sie häufig wissen wollen."
              intro="Was nicht beantwortet ist, klären wir gerne im persönlichen Gespräch."
            />
          </Reveal>
          <div className="md:col-span-8">
            <Reveal>
              <Faq items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="bg-anthracite-900 text-sand">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32 text-center">
          <Reveal>
            <p className="text-[11px] uppercase tracking-widest2 text-sand/65 mb-7">Beratung</p>
            <h2 className="font-serif font-light text-[40px] sm:text-[60px] md:text-[72px] leading-[1.05]">
              Sprechen wir<br />über Ihr Vorhaben.
            </h2>
            <p className="mt-7 max-w-xl mx-auto text-[16px] leading-[1.7] text-sand/75">
              Angebote und Besichtigungen sind unverbindlich und kostenlos.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4">
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-3 border-b border-sand/50 pb-1 text-[13px] uppercase tracking-widest2 hover:border-sand transition-colors"
              >
                Termin anfragen <span>→</span>
              </Link>
              <a
                href={`tel:${site.phoneHref}`}
                className="text-[13px] uppercase tracking-widest2 text-sand/70 hover:text-sand transition-colors"
              >
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </>
  );
}
