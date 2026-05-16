import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
import './globals.css';

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-cormorant',
  display: 'swap',
});

const inter = Inter({
  weight: ['300', '400', '500', '600'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#1a1a1a',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.meinsteinmetz.at'),
  title: {
    default: `${site.name} — Grabsteine, Sanierung, Inschriften in Wien`,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  authors: [{ name: site.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'de_AT',
    url: '/',
    title: `${site.name} — Steinmetzkunst aus Wien`,
    description: site.description,
    siteName: site.shortName,
    images: [
      {
        url: '/images/hero/hero-grabstein-jac.jpg',
        width: 1600,
        height: 1067,
        alt: 'Granit-Grabstein als Werkstück von Steinmetzbetrieb Zalewski',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — Steinmetzkunst aus Wien`,
    description: site.description,
    images: ['/images/hero/hero-grabstein-jac.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // schema.org LocalBusiness — used on every page
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': 'https://www.meinsteinmetz.at/#business',
    name: site.name,
    image: 'https://www.meinsteinmetz.at/images/hero/hero-grabstein-jac.jpg',
    logo: 'https://www.meinsteinmetz.at/images/logo/logo.png',
    telephone: site.phone,
    email: site.email,
    vatID: site.vatId,
    url: 'https://www.meinsteinmetz.at/',
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      postalCode: site.address.zip,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: site.serviceArea.map((s) => ({ '@type': 'City', name: s })),
    priceRange: '€€',
    sameAs: [],
  };

  return (
    <html lang="de-AT" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-anthracite-900 focus:text-sandLight focus:px-4 focus:py-2 focus:rounded"
        >
          Zum Inhalt springen
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
