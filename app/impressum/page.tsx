import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'Impressum' };

export default function Impressum() {
  return (
    <section className="pt-36 sm:pt-48 pb-32 bg-sandLight">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-10">
        <h1 className="font-serif font-light text-[44px] sm:text-[56px] leading-tight text-anthracite-900">
          Impressum
        </h1>
        <div className="space-y-5 text-[16px] leading-[1.75] text-anthracite-700">
          <p>
            <strong className="text-anthracite-900">Verantwortlich:</strong><br />
            {site.name}<br />
            {site.address.street}<br />
            {site.address.zip} {site.address.city}
          </p>
          <p>
            <strong className="text-anthracite-900">Kontakt:</strong><br />
            Telefon: <a href={`tel:${site.phoneHref}`} className="underline hover:text-bronzeDark">{site.phone}</a><br />
            E-Mail: <a href={`mailto:${site.email}`} className="underline hover:text-bronzeDark">{site.email}</a>
          </p>
          <p>
            <strong className="text-anthracite-900">Umsatzsteuer-ID:</strong> {site.vatId}
          </p>
        </div>
      </div>
    </section>
  );
}
