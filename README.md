# Steinmetzbetrieb Christian Zalewski — neue Website (Mockup)

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion.

## Start

```bash
npm install
npm run dev
# http://localhost:3000
```

## Struktur

```
app/
  page.tsx              # Start
  leistungen/page.tsx   # 6 Anker-Sektionen
  galerie/              # Filterbare Galerie mit Lightbox
  ueber-uns/page.tsx    # Unsere Geschichte + "Aktuelles"
  kontakt/              # Formular + Server Action + 3 Karten
  impressum/, datenschutz/
  sitemap.ts, robots.ts
components/             # Header, Footer, Hero, Reveal, Lightbox, ...
lib/                    # site.ts (Daten), gallery.ts (Bild-Manifest)
public/images/          # alle 51 Inhaltsbilder + Logo + Hero
                        # sortiert in grabsteine/ ritzbilder/ tiere/ etc.
```

## Adress-Hinweis
Hauptsitz (Impressum, schema.org, Header): **Biberhaufenweg 51, 1220 Wien**.
Werkstätten Korneuburg + Ottakring sind auf der Kontaktseite zweitrangig dargestellt.

## Bilder
Alle Bilder wurden vom Jimdo-CDN heruntergeladen, visuell kategorisiert
und unter `public/images/<kategorie>/` mit sprechenden Dateinamen abgelegt.
Mapping siehe `raw-images/manifest.json`.

## Kontaktformular
`app/kontakt/actions.ts` enthält eine Server Action mit Validierung +
Honeypot. Der Mail-Versand ist ein Stub (`console.info`) — vor Live-Gang
einen Mail-Provider (Resend, Postmark, SMTP) einbinden.
