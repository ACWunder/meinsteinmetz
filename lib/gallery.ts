export type Category = 'grabsteine' | 'renovierung' | 'inschriften' | 'ritzbilder' | 'tiere' | 'accessoires';

export interface GalleryImage {
  src: string;
  alt: string;
  category: Category;
  /** width/height — used for blur placeholder + intrinsic aspect ratio */
  width: number;
  height: number;
}

export const categoryLabels: Record<Category, string> = {
  grabsteine: 'Grabsteine',
  renovierung: 'Renovierungen',
  inschriften: 'Inschriften',
  ritzbilder: 'Ritzbilder',
  tiere: 'Tierdenkmäler',
  accessoires: 'Accessoires',
};

// Aspect ratios are approximate — set so that Next/Image can reserve layout space.
// Real dimensions are read from the file at build time; these are intrinsic hints.
const g = (src: string, alt: string, w = 800, h = 1200): Omit<GalleryImage, 'category'> => ({
  src,
  alt,
  width: w,
  height: h,
});

export const gallery: GalleryImage[] = [
  // ── Grabsteine ───────────────────────────────────────────────
  { ...g('/images/grabsteine/engel-skulptur-mit-laterne.jpg', 'Silberne Engel-Skulptur mit Blumenstrauß neben Glas-Laterne auf einem dunklen Granit-Grabstein'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-florian-mit-engel.jpg', 'Schwarzer Granit-Grabstein mit kursiver Inschrift „Florian", eingraviertem Kreuz und kniendem Engel'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-sandstein-mit-sonnenblume.jpg', 'Heller Sandstein-Grabstein mit reliefartig herausgearbeiteter Sonnenblume'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-doppel-mit-bogen-relief.jpg', 'Zweiteiliger dunkler Granit-Grabstein mit eingearbeitetem Bogenrelief'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-spirale-mit-laterne.jpg', 'Granit-Grabstein mit Spiralornament und eingebauter Grablaterne aus Edelstahl'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-roter-travertin-mit-glaskugel.jpg', 'Roter Travertin-Grabstein mit Fenster und schwarzer Glaskugel, davor weiße Begonien', 1200, 800), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-mit-muschel-und-inschrift.jpg', 'Schwarzer Granit-Grabstein mit eingravierter Muschel und Inschrift „Die der Tod getrennt vereinigt das Grab"'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-andre-helmuth-lang-baum-relief.jpg', 'Schwarzer Grabstein mit Baum-Relief und persönlichen Symbolen, gewidmet André Helmuth Lang'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabanlage-reiter-doppel.jpg', 'Zweifarbige Doppel-Grabanlage „Reiter" aus hellem und rötlichem Granit mit Zweig-Relief'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-herzform-mit-rose-und-engel.jpg', 'Großer Granit-Grabstein in Herzform mit eingravierten Rosen und Engelsfigur', 900, 1200), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-mit-baumkrone-und-wurzeln.jpg', 'Granit-Grabstein mit detailliert gearbeitetem Baumstamm samt Krone und Wurzelwerk'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-mit-wellen-ornament.jpg', 'Bläulich-grauer Granit-Grabstein mit dynamischem Wellen-Ornament'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-tschan-mit-liegendem-engel.jpg', 'Heller Granit-Grabstein mit silbernem schlafendem Engel'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabanlage-doppel-rot-mit-weissem-kies.png', 'Moderne Doppel-Grabanlage aus rötlich-braunem Granit mit weißer Kiesfüllung'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-kompakt-mit-engelsrelief.png', 'Kompakter dunkler Grabstein mit weißem Engelsrelief'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-mit-engelsfluegel-und-wurzeln.jpg', 'Großer grüngrauer Grabstein mit Engelsflügel und Wurzelmotiv'), category: 'grabsteine' },
  { ...g('/images/grabsteine/grabstein-detail-laterne-und-blattrelief.jpg', 'Detailaufnahme: Glas-Edelstahl-Laterne neben einem Granit-Grabstein mit Blattmotiv'), category: 'grabsteine' },
  { ...g('/images/grabsteine/kleine-grabanlage-waltraud-mit-bepflanzung.jpg', 'Kleine helle Granit-Urnen-Grabanlage „Waltraud Schulz" mit Pflanzkasette', 1200, 900), category: 'grabsteine' },

  // ── Renovierungen ────────────────────────────────────────────
  { ...g('/images/renovierung/renovierung-vorher-nachher-grabplatte.jpg', 'Direkter Vorher-Nachher-Vergleich einer Grabsteinplatte: verwittert und nach Reinigung und Sandstrahlung', 1400, 600), category: 'renovierung' },

  // ── Inschriften ──────────────────────────────────────────────
  { ...g('/images/inschriften/inschrift-der-tod-ist-das-tor-zum-leben.jpg', 'Vertikal eingravierte Inschrift „Der Tod ist das Tor zum Leben" auf mehrfarbigem Granit'), category: 'inschriften' },
  { ...g('/images/inschriften/inschrift-schriftartenmuster.jpg', 'Schriftartentafel mit Mustern in Kapitalis, Antiqua, Unzialis, Blockschrift, Italic, Minuskel und Handschrift'), category: 'inschriften' },

  // ── Ritzbilder ───────────────────────────────────────────────
  { ...g('/images/ritzbilder/ritzbild-rosen-und-orchideen.jpg', 'Ritzzeichnung einer fallenden Komposition aus Orchideen und Rosen auf schwarzem Stein'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-baum-mit-bienenstoecken.jpg', 'Ritzzeichnung eines blühenden Baums mit Bienenstöcken und Sonnenstrahlen'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-kreuz-kerze-blumen.jpg', 'Ritzzeichnung eines Kreuzes mit brennender Kerze und Sonnenblumen'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-kreuz-mit-rosen-und-dornen.jpg', 'Ritzzeichnung eines weißen Kreuzes umrankt von Rosen und Dornenzweigen'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-01.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-02.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-03.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-04.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-05.png', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-06.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-07.png', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-08.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-09.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-10.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-11.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-12.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-13.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-14.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-15.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-16.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-17.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-18.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-19.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },
  { ...g('/images/ritzbilder/ritzbild-motiv-20.jpg', 'Handgeritzte Motiv-Studie für Grabsteine'), category: 'ritzbilder' },

  // ── Tierdenkmäler ────────────────────────────────────────────
  { ...g('/images/tiere/tierdenkmal-oskar-hund.jpg', 'Runde dunkle Tier-Gedenkplatte mit Silhouette von Frau und Hund und Inschrift „Oskar 2005-2020"', 1200, 800), category: 'tiere' },
  { ...g('/images/tiere/tierdenkmal-auswahl-sandy-amigo-peppi-basko.jpg', 'Auswahl an Tier-Gedenksteinen in Herz-, runder und ovaler Form mit eingravierten Namen'), category: 'tiere' },
  { ...g('/images/tiere/tierdenkmal-herzstein-mit-efeu.jpg', 'Herzförmiger Granit-Tierdenkmal-Rohling mit umlaufendem Efeu-Relief'), category: 'tiere' },

  // ── Accessoires ──────────────────────────────────────────────
  { ...g('/images/accessoires/accessoires-grabschmuck-auswahl.jpg', 'Auswahl an Grabschmuck-Accessoires: Steinbücher, Herzformen und Gedenktafeln in verschiedenen Granit-Sorten'), category: 'accessoires' },
];

export const heroImage = {
  src: '/images/grabsteine/grabstein-mit-engelsfluegel-und-wurzeln.jpg',
  alt: 'Großer grüngrauer Granit-Grabstein mit kunstvoll gearbeitetem Engelsflügel und freigelegtem Wurzelwerk im Sockel, eingebettet in dichten Efeu und Oleander',
};

export const logo = {
  src: '/images/logo/logo.png',
  alt: 'Steinmetzbetrieb Christian Zalewski – Logo mit drei Grabsteinen im Stonehenge-Stil',
};
