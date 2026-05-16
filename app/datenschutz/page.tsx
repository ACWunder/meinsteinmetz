import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Datenschutz' };

export default function Datenschutz() {
  return (
    <section className="pt-36 sm:pt-48 pb-32 bg-sandLight">
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 space-y-10">
        <h1 className="font-serif font-light text-[44px] sm:text-[56px] leading-tight text-anthracite-900">
          Datenschutz
        </h1>
        <p className="text-[16px] leading-[1.75] text-anthracite-700">
          Diese Seite ist ein Platzhalter. Die finale Datenschutzerklärung wird vor
          dem Live-Gang durch einen Rechtskundigen geprüft und an dieser Stelle eingesetzt.
        </p>
      </div>
    </section>
  );
}
