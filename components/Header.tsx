'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';

const nav = [
  { href: '/',           label: 'Start' },
  { href: '/leistungen', label: 'Leistungen' },
  { href: '/galerie',    label: 'Galerie' },
  { href: '/ueber-uns',  label: 'Über uns' },
  { href: '/kontakt',    label: 'Kontakt' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 bg-sandLight/95 backdrop-blur-md border-b border-anthracite-200/60"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 flex items-center justify-between h-[68px] sm:h-[76px]">
        <Link href="/" className="flex items-center gap-3" aria-label="Zur Startseite">
          <Image
            src="/images/logo/logo.png"
            alt="Steinmetzbetrieb Christian Zalewski"
            width={200}
            height={85}
            priority
            className="h-9 sm:h-10 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-9" aria-label="Hauptnavigation">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-[13px] uppercase tracking-widest2 text-anthracite-800 hover:text-bronze transition-colors duration-300"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${site.phoneHref}`}
          className="hidden md:inline-flex items-center gap-2 text-[13px] uppercase tracking-widest2 text-anthracite-900 hover:text-bronze transition-colors"
          aria-label={`Anrufen ${site.phone}`}
        >
          <PhoneIcon />
          <span className="font-medium">{site.phone}</span>
        </a>

        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 -mr-2 text-anthracite-900"
          aria-label="Menü öffnen"
          aria-expanded={mobileOpen}
        >
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-6 h-px bg-current mb-1.5" />
          <span className="block w-4 h-px bg-current" />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={[
          'md:hidden fixed inset-0 top-[68px] bg-sandLight transition-opacity duration-500',
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        ].join(' ')}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col px-6 pt-10 gap-8" aria-label="Mobile Navigation">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-[34px] leading-none text-anthracite-900"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={`tel:${site.phoneHref}`}
            className="mt-8 inline-flex items-center gap-2 text-[13px] uppercase tracking-widest2 text-bronzeDark"
          >
            <PhoneIcon />
            {site.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
