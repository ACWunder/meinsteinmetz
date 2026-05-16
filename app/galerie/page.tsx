import type { Metadata } from 'next';
import GalleryClient from './gallery-client';

export const metadata: Metadata = {
  title: 'Galerie',
  description: 'Werkstücke aus unserer Werkstatt: Grabsteine, Renovierungen, Inschriften, Ritzbilder, Tierdenkmäler und Accessoires. Jede Arbeit ein Unikat.',
};

export default function GaleriePage({ searchParams }: { searchParams: { kategorie?: string } }) {
  return <GalleryClient initialCategory={searchParams.kategorie ?? 'alle'} />;
}
