import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="bg-anthracite-900 text-anthracite-100 mt-32">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-20 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-4 space-y-6">
          <Image
            src="/images/logo/logo.png"
            alt={site.name}
            width={220}
            height={94}
            className="h-12 w-auto invert"
          />
          <p className="text-anthracite-300 text-sm leading-relaxed max-w-sm">
            Familienbetrieb für hochwertiges Steinmaterial mit Sitz in 1220 Wien.
            Faire Lieferzeiten, persönliche Beratung — auch direkt am Friedhof.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-serif text-xl text-sand mb-2">Hauptsitz</h3>
          <p className="text-sm text-anthracite-300">
            {site.address.street}<br />
            {site.address.zip} {site.address.city}
          </p>
          <a
            href={`tel:${site.phoneHref}`}
            className="block text-sm text-anthracite-100 hover:text-sand transition-colors"
          >
            {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="block text-sm text-anthracite-300 hover:text-sand transition-colors"
          >
            {site.email}
          </a>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="font-serif text-xl text-sand mb-2">Werkstätten</h3>
          {site.locations.map((l) => (
            <div key={l.label} className="text-sm text-anthracite-300">
              <div className="text-anthracite-100">{l.label}</div>
              <div>{l.street}, {l.zip} {l.city}</div>
              <div className="text-anthracite-400 text-xs mt-0.5">{l.hours}</div>
            </div>
          ))}
        </div>

        <nav className="md:col-span-2 space-y-3" aria-label="Footer-Navigation">
          <h3 className="font-serif text-xl text-sand mb-2">Seiten</h3>
          {[
            ['/', 'Start'],
            ['/leistungen', 'Leistungen'],
            ['/galerie', 'Galerie'],
            ['/ueber-uns', 'Über uns'],
            ['/kontakt', 'Kontakt'],
          ].map(([href, label]) => (
            <Link key={href} href={href} className="block text-sm text-anthracite-300 hover:text-sand transition-colors">
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-anthracite-700">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-anthracite-400">
          <div>© {new Date().getFullYear()} {site.name}. UID: {site.vatId}.</div>
          <div className="flex gap-5">
            <Link href="/impressum" className="hover:text-sand transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-sand transition-colors">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
