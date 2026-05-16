// Central source of truth for company info — used in Header, Footer, SEO, schema.org.

export const site = {
  name: 'Steinmetzbetrieb Christian Zalewski',
  shortName: 'Zalewski Steinmetz',
  tagline: 'Steinmetzkunst aus Wien.',
  description:
    'Familienbetrieb in 1220 Wien für Grabsteine, Grabsanierung, Inschriften, Ritzbilder, Tierdenkmäler und Grabschmuck. Faire Lieferzeiten, persönliche Beratung.',

  // Address shown publicly — Biberhaufenweg is the Firmensitz / Impressum
  address: {
    street: 'Biberhaufenweg 51',
    zip: '1220',
    city: 'Wien',
    country: 'AT',
    region: 'Donaustadt',
  },

  // Secondary locations (Werkstätten / Showrooms)
  locations: [
    {
      label: 'Werkstatt Korneuburg',
      street: 'Wiener Straße 17',
      zip: '2100',
      city: 'Korneuburg',
      hours: 'Mo–Sa nach Vereinbarung',
      osm: 'https://www.openstreetmap.org/export/embed.html?bbox=16.330%2C48.345%2C16.355%2C48.360&layer=mapnik&marker=48.3525%2C16.3425',
    },
    {
      label: 'Standort Ottakring',
      street: 'Gallitzinstraße 3',
      zip: '1160',
      city: 'Wien',
      hours: 'Mo–Do 9–16:30, Fr 9–16:00',
      osm: 'https://www.openstreetmap.org/export/embed.html?bbox=16.310%2C48.205%2C16.335%2C48.220&layer=mapnik&marker=48.2128%2C16.3220',
      note: 'Übernahme von Steinmetz Anreitter, seit 2019.',
    },
  ],

  // Primary contact
  phone: '+43 676 670 45 25',
  phoneHref: '+43676670 4525',
  email: 'office@meinsteinmetz.at',
  vatId: 'ATU68752879',

  // Service area for local SEO
  serviceArea: [
    'Donaustadt',
    'Floridsdorf',
    'Kagran',
    'Aspern',
    'Stadlau',
    'Hirschstetten',
    'Wien-Umgebung',
    'Korneuburg',
  ],

  // Hero copy
  hero: {
    eyebrow: 'Familienbetrieb seit zwei Generationen',
    headline: 'Steinmetzkunst aus Wien.',
    sub: 'Grabsteine, Sanierungen, Inschriften und Ritzbilder — gefertigt mit ruhiger Hand und mit Respekt vor dem, was bleibt.',
  },
};

export const services = [
  {
    slug: 'grabgestaltung',
    title: 'Grabgestaltung',
    teaser:
      'Standsichere Grabsteine, Abdeckplatten, Urnenfassungen und Sonderanfertigungen — gestalterisch geführt, handwerklich präzise gesetzt.',
    body: [
      'Ein wesentliches Tätigkeitsfeld unseres Hauses ist die Herstellung und das Versetzen von Grabsteinen. Bei der Beschriftung ist das gestalterische Auge und die kunsthandwerklich geschulte Hand der Steinmetzin oder des Steinmetzen entscheidend.',
      'Als renommiertes Familienunternehmen bieten wir Standsicherheit, Grabanlagen, Abdeckplatten, Urnenfassungen, Renovierungen, Inschriften, Grabschmuck und Urnen aus Granit — sowie laufende Pflege, Reinigungen und kostenlose Begutachtung Ihrer Grabstelle. Spezialanfertigungen sind ausdrücklich erwünscht. Sprechen Sie uns an.',
    ],
  },
  {
    slug: 'renovierung',
    title: 'Grabstein-Renovierung',
    teaser:
      'Sandstrahlung, Hochdruckreinigung und gezielte Restaurierung. Jahrzehnte verschwinden, das Material bleibt.',
    body: [
      'Wir renovieren Ihre Grabanlage fachgerecht. Häufig kommen Sandstrahlsysteme zum Einsatz, denn jahrzehntelang eingewachsene Moose und Verwitterungsspuren lassen sich mit Wasser allein nicht mehr lösen. Wir arbeiten mit speziellen Mitteln und Hochdruckreinigern — danach wirken die Steinflächen wie neu.',
      'Naturstein ist beständig, aber Fassade, Boden und Grabstein sind täglich der Witterung ausgesetzt. Eine sachgerechte Restaurierung verlangt Steinkunde, Bauchemie und das richtige Gespür für den Denkmalschutz. Für Fragen stehen wir Ihnen jederzeit zur Verfügung.',
    ],
  },
  {
    slug: 'inschriften',
    title: 'Inschriften',
    teaser:
      'Gravuren auf neuen wie auf bestehenden Grabsteinen. Nachfärben und Nachvergolden inklusive.',
    body: [
      'Wir bieten Grabinschriften sowohl auf neu zu errichtenden Grabsteinen als auch auf bereits bestehenden Grabanlagen an. Steingravuren werden nach Ihren Wünschen ausgeführt — gerne auch nach eigenen Entwürfen. Bestehende Inschriften färben oder vergolden wir nach.',
      'Unsere Palette ist umfangreich: klassische Steingravuren, Glasschilder, Schriftzeichen in Bronze und Aluminium. Für ein unverbindliches Angebot benötigen wir ein Foto des kompletten Grabsteins, ein Nahfoto der bestehenden Inschrift und den genauen Namen samt Daten.',
    ],
  },
  {
    slug: 'ritzbilder',
    title: 'Ritzbilder',
    teaser:
      'Handgeritzte Ornamente und fotorealistische Bilder auf dunklem Stein — jedes Werk ein Unikat.',
    body: [
      'Sie können wählen zwischen handgearbeiteten Ornamenten, sandgestrahlten Motiven oder aufgesetzten Elementen in Bronze, Aluminium oder Edelstahl. Auf dunklem Stein wirkt das Ritzen besonders: Durch die Hell-Dunkel-Schattierung erscheinen die Motive natürlicher als bei sandgestrahlten Ornamenten.',
      'Auch fotorealistische Bilder — farbig oder schwarz-weiß — fertigen wir nach Ihren Vorstellungen. Alle Gravuren und fotorealistischen Bilder werden handgemacht. Jede Arbeit ist ein Unikat. Gerne setzen wir auch Ihre eigenen Ideen um — vom liebsten Hobby bis zur Lieblingsblume des Verstorbenen.',
    ],
  },
  {
    slug: 'tierdenkmaeler',
    title: 'Tierdenkmäler',
    teaser:
      'Ein würdiger Ort der Erinnerung — auch für die, die uns als Tier begleitet haben.',
    body: [
      'In schweren Zeiten des Abschieds möchten wir einen liebevollen Raum schaffen, der die Erinnerung an Ihre Lieben bewahrt. Unsere handgefertigten Tier-Gedenksteine sind mehr als nur Stein — sie sind Ausdruck der einzigartigen Verbindung, die Sie mit dem Verstorbenen teilen.',
      'Die richtige Einfassung rund um das Grab schafft einen harmonischen Rahmen und unterstreicht die Würde des Ortes. Unsere Einfassungen sind in verschiedenen Materialien und Stilen erhältlich, passend zum gewählten Grabstein.',
    ],
  },
  {
    slug: 'accessoires',
    title: 'Accessoires',
    teaser:
      'Laternen, Vasen, Gedenktafeln, Skulpturen — in Stein, Bronze und Aluminium.',
    body: [
      'Neben den klassischen Produkten bieten wir weitere Accessoires aus Stein: Laternen, Vasen, Blumen, Schalen, Gedenktafeln und Skulpturen aus Stein oder Bronze.',
      'Gravuren in kleinen Steintafeln, Kreuze in Stein, Bronze oder Aluminium, Bronze- und Aluminiumfiguren aller Art sowie Buddha-Figuren und Laternen aus Lavagestein runden das Sortiment ab. Auch Urnen erhalten Sie bei uns.',
    ],
  },
] as const;

export type ServiceSlug = (typeof services)[number]['slug'];

export const faqs = [
  {
    q: 'Wie lange dauert die Anfertigung eines Grabsteins?',
    a: 'Standardmaterialien sind bei uns in 1–4 Wochen lieferbar. Bei individuellen Anfertigungen oder besonderen Stein­sorten informieren wir Sie frühzeitig über die Verfügbarkeit — transparent und ohne Überraschungen.',
  },
  {
    q: 'Welche Steinarten verarbeiten Sie?',
    a: 'Von Granit über Marmor, Sandstein und Travertin bis zu Naturstein-Sonderqualitäten. Welche Steinart zu Ihrem Wunsch und zur Friedhofsordnung passt, klären wir gemeinsam in einer kostenlosen Beratung.',
  },
  {
    q: 'Was kostet eine nachträgliche Inschriftenergänzung?',
    a: 'Das hängt von Schriftart, Länge und Stein­zustand ab. Senden Sie uns ein Foto vom kompletten Grabstein, ein Nahfoto der bestehenden Inschrift und die gewünschten Namen mit Daten — wir erstellen Ihnen umgehend ein unverbindliches Angebot.',
  },
  {
    q: 'Übernehmen Sie auch die Behördenwege?',
    a: 'Ja. Wir holen Deckelbewilligungen und Einreichungen für Sie ein und sprechen die nötigen Termine mit der Friedhofs­verwaltung ab.',
  },
  {
    q: 'Beraten Sie auch vor Ort am Friedhof?',
    a: 'Selbstverständlich. Eine Vor-Ort-Begutachtung Ihrer Grabstelle ist kostenlos. So sehen wir gemeinsam, was möglich ist — am tatsächlichen Standort und in den Maßen der bestehenden Anlage.',
  },
  {
    q: 'Gestalten Sie auch Tier-Gedenksteine?',
    a: 'Ja. Wir fertigen Tierdenkmäler in verschiedenen Formen — vom Herz aus Marmor bis zur schlichten runden Schiefertafel mit Foto­gravur. Auch hier gilt: jedes Stück ein Unikat.',
  },
];

export const testimonials = [
  {
    quote:
      'Hier kommen echte Google-Bewertungen rein. Diese Karte ist ein Platzhalter, der die finale Position und Typografie demonstriert.',
    name: 'Platzhalter',
    role: 'Google-Rezension',
  },
  {
    quote:
      'Hier kommen echte Google-Bewertungen rein. Diese Karte ist ein Platzhalter, der die finale Position und Typografie demonstriert.',
    name: 'Platzhalter',
    role: 'Google-Rezension',
  },
  {
    quote:
      'Hier kommen echte Google-Bewertungen rein. Diese Karte ist ein Platzhalter, der die finale Position und Typografie demonstriert.',
    name: 'Platzhalter',
    role: 'Google-Rezension',
  },
];
