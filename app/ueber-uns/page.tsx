import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import SectionLabel from '@/components/SectionLabel';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Über uns',
  description: 'Steinmetzbetrieb Christian Zalewski — Familienbetrieb in 1220 Wien. Unsere Geschichte, unsere Werkstätten und was im Frühjahr ansteht.',
};

export default function UeberUns() {
  return (
    <>
      <section className="pt-36 sm:pt-48 pb-20 sm:pb-28 bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-8">
              Familienbetrieb seit zwei Generationen
            </p>
            <h1 className="font-serif font-light text-[44px] sm:text-[68px] md:text-[84px] leading-[1.04] text-anthracite-900">
              Ein Handwerk,<br />das bleibt.
            </h1>
          </Reveal>
          <Reveal className="md:col-span-5 md:pt-12" delay={0.15}>
            <p className="text-[17px] leading-[1.75] text-anthracite-700">
              Wir sind ein traditionsreicher Familienbetrieb mit Sitz in {site.address.city}.
              Steinmetzkunst ist für uns kein Massengeschäft, sondern eine Arbeit, die
              dort beginnt, wo andere aufhören: bei der genauen Auswahl des Steins,
              beim Schliff, beim Setzen, bei jedem einzelnen Buchstaben einer Inschrift.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-36 grid md:grid-cols-12 gap-12 sm:gap-20 items-center">
          <Reveal className="md:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden bg-anthracite-800">
              <Image
                src="/images/grabsteine/grabstein-mit-engelsfluegel-und-wurzeln.jpg"
                alt="Werkstück: Granit-Grabstein mit Engelsflügel und Wurzelmotiv"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="md:col-span-6 space-y-6" delay={0.15}>
            <SectionLabel
              eyebrow="Unsere Haltung"
              title="Zuverlässigkeit, Fairness, persönlicher Service."
            />
            <p className="text-[17px] leading-[1.75] text-anthracite-700">
              Drei Worte, die einfach klingen — und im Alltag täglich entschieden werden.
              Wir sagen Ihnen ehrlich, was möglich ist und was nicht. Wir nennen Ihnen
              Preise, bevor Sie nachfragen müssen. Wir kommen für eine Begutachtung kostenlos
              zur Grabstelle, weil sich erst dort zeigt, was Sinn ergibt.
            </p>
            <p className="text-[17px] leading-[1.75] text-anthracite-700">
              Standardmaterialien sind bei uns in 1&ndash;4 Wochen verfügbar. Bei
              Sonderwünschen informieren wir transparent über Verfügbarkeit und
              Zeitrahmen — ohne Schönfärben.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Aktuelles im Frühjahr */}
      <section className="bg-anthracite-950 text-sand">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-36">
          <Reveal>
            <p className="text-[11px] uppercase tracking-widest2 text-sand/65 mb-7">
              Aktuelles
            </p>
            <h2 className="font-serif font-light text-[36px] sm:text-[52px] leading-[1.05] max-w-3xl">
              Im Frühling erwacht die Natur &mdash; und mit ihr die Gestaltung von Grabstätten.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="mt-16 grid md:grid-cols-4 gap-x-10 gap-y-12">
            {[
              { eyebrow: 'Lieferzeiten', title: '1–4 Wochen', body: 'Standardmaterialien — bei uns in deutlich kürzerer Wartezeit als üblich.' },
              { eyebrow: 'Steinmaterial', title: 'Granit, Marmor, Sandstein', body: 'Aus eigener direkter Bezugsquelle. Sie können das Material vor Ort begutachten.' },
              { eyebrow: 'Laternen', title: 'Passende Größen', body: 'Aus Edelstahl, Bronze und Lavagestein — auch direkt zum Friedhof transportierbar.' },
              { eyebrow: 'Vasen &amp; Schalen', title: 'Vielfältige Ausführungen', body: 'Als Bestandteil einer Anlage oder einzeln, je nach Anlass und Friedhofs­ordnung.' },
            ].map((c) => (
              <div key={c.eyebrow}>
                <p className="text-[11px] uppercase tracking-widest2 text-bronze mb-4">{c.eyebrow}</p>
                <h3 className="font-serif font-light text-[22px] sm:text-[26px] text-sand leading-snug">{c.title}</h3>
                <p className="mt-4 text-[14px] leading-[1.7] text-sand/75">{c.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32 text-center">
          <Reveal>
            <h2 className="font-serif font-light text-[36px] sm:text-[52px] leading-[1.05] text-anthracite-900 max-w-2xl mx-auto">
              Schauen Sie sich Werkstücke aus unserer Werkstatt an.
            </h2>
            <Link
              href="/galerie"
              className="mt-10 inline-flex items-center gap-3 border-b border-anthracite-400 pb-1 text-[12px] uppercase tracking-widest2 text-anthracite-900 hover:border-bronze hover:text-bronzeDark transition-colors"
            >
              Zur Galerie <span>→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
