'use client';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import type { GalleryImage } from '@/lib/gallery';

interface LightboxProps {
  image: GalleryImage | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Lightbox({ image, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [image, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-50 bg-anthracite-950/95 flex items-center justify-center px-4 sm:px-12 py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="absolute top-5 right-5 sm:top-7 sm:right-7 text-sand/80 hover:text-sand transition-colors text-[12px] uppercase tracking-widest2 flex items-center gap-2"
            aria-label="Lightbox schließen"
          >
            <span className="inline-block w-6 h-px bg-current rotate-45 absolute" />
            <span className="inline-block w-6 h-px bg-current -rotate-45" />
            <span className="ml-9">Schließen</span>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 text-sand/70 hover:text-sand text-[26px] font-serif"
            aria-label="Vorheriges Bild"
          >
            ‹
          </button>

          <motion.div
            className="relative max-w-[90vw] max-h-[88vh] w-full flex flex-col items-center"
            initial={{ scale: 0.98 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[78vh] max-h-[1100px]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                quality={90}
                sizes="90vw"
                className="object-contain"
              />
            </div>
            <p className="mt-5 max-w-3xl text-center text-sand/75 text-sm leading-relaxed">
              {image.alt}
            </p>
          </motion.div>

          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 text-sand/70 hover:text-sand text-[26px] font-serif"
            aria-label="Nächstes Bild"
          >
            ›
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
