'use client';
import Image from 'next/image';
import type { GalleryImage } from '@/lib/gallery';

interface Props {
  image: GalleryImage;
  onClick: () => void;
  index: number;
}

export default function GalleryTile({ image, onClick, index }: Props) {
  return (
    <button
      onClick={onClick}
      className="group relative block w-full overflow-hidden bg-anthracite-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
      aria-label={`Vollbild öffnen: ${image.alt}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        loading={index < 6 ? 'eager' : 'lazy'}
        className="object-cover transition-transform duration-[600ms] ease-soft group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-anthracite-950/0 group-hover:bg-anthracite-950/15 transition-colors duration-700" />
    </button>
  );
}
