import type { Metadata } from 'next';
import Reveal from '@/components/Reveal';
import ContactForm from './contact-form';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Kontakt',
  description: `Kontakt aufnehmen mit Steinmetzbetrieb Christian Zalewski. Telefon ${site.phone}, Hauptsitz ${site.address.street}, ${site.address.zip} ${site.address.city}.`,
};

export default function KontaktPage() {
  return (
    <>
      <section className="pt-36 sm:pt-48 pb-20 sm:pb-28 bg-sandLight">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-7">
            <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-8">Kontakt</p>
            <h1 className="font-serif font-light text-[44px] sm:text-[68px] md:text-[84px] leading-[1.04] text-anthracite-900">
              Sprechen wir.
            </h1>
          </Reveal>
          <Reveal className="md:col-span-5 md:pt-12" delay={0.15}>
            <p className="text-[17px] leading-[1.75] text-anthracite-700">
              Angebote und Besichtigungen sind unverbindlich und kostenlos. Bei
              Anfragen zu bestehenden Grabsteinen helfen uns Adresse oder Friedhof
              und ein Foto sehr — so können wir schon vorab abschätzen, was möglich ist.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32 grid md:grid-cols-12 gap-14">
          <div className="md:col-span-5 space-y-12">
            <Reveal>
              <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-5">
                Direkter Draht
              </p>
              <a
                href={`tel:${site.phoneHref}`}
                className="block font-serif font-light text-[34px] sm:text-[40px] leading-tight text-anthracite-900 hover:text-bronzeDark transition-colors"
              >
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 block text-[16px] text-anthracite-700 hover:text-bronzeDark transition-colors"
              >
                {site.email}
              </a>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-5">
                Hauptsitz
              </p>
              <address className="not-italic font-serif text-[22px] leading-snug text-anthracite-900">
                {site.address.street}<br />
                {site.address.zip} {site.address.city}
              </address>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="text-[11px] uppercase tracking-widest2 text-bronzeDark mb-5">
                Werkstätten
              </p>
              <ul className="space-y-7">
                {site.locations.map((l) => (
                  <li key={l.label}>
                    <p className="text-[14px] uppercase tracking-widest2 text-anthracite-500 mb-2">
                      {l.label}
                    </p>
                    <address className="not-italic font-serif text-[20px] leading-snug text-anthracite-900">
                      {l.street}<br />
                      {l.zip} {l.city}
                    </address>
                    <p className="mt-2 text-[14px] text-anthracite-600">{l.hours}</p>
                    {l.note && <p className="mt-1 text-[13px] text-anthracite-500 italic">{l.note}</p>}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Maps — Hauptsitz */}
      <section className="bg-anthracite-950">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-24 sm:py-32">
          <Reveal>
            <p className="text-[11px] uppercase tracking-widest2 text-sand/65 mb-5">Anfahrt</p>
            <h2 className="font-serif font-light text-[36px] sm:text-[52px] leading-[1.05] text-sand max-w-2xl">
              So finden Sie uns.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="mt-12 grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-[12px] uppercase tracking-widest2 text-sand/70 mb-3">
                Hauptsitz · {site.address.zip} {site.address.city}
              </p>
              <div className="aspect-[4/3] overflow-hidden">
                <iframe
                  title="Karte: Hauptsitz Biberhaufenweg 51, 1220 Wien"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=16.470%2C48.222%2C16.495%2C48.237&layer=mapnik&marker=48.2295%2C16.4827"
                  className="w-full h-full border-0 grayscale-[0.4]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            {site.locations.map((l) => (
              <div key={l.label}>
                <p className="text-[12px] uppercase tracking-widest2 text-sand/70 mb-3">
                  {l.label} · {l.zip} {l.city}
                </p>
                <div className="aspect-[4/3] overflow-hidden">
                  <iframe
                    title={`Karte: ${l.label}, ${l.street}, ${l.zip} ${l.city}`}
                    src={l.osm}
                    className="w-full h-full border-0 grayscale-[0.4]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
