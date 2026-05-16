'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { site } from '@/lib/site';
import { heroImage } from '@/lib/gallery';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollY } = useScroll();
  // Image moves slower than text on scroll (parallax)
  const imgY     = useTransform(scrollY, [0, 800], reduce ? [0, 0] : [0, 220]);
  const imgScale = useTransform(scrollY, [0, 800], reduce ? [1, 1] : [1.05, 1.15]);
  const textY    = useTransform(scrollY, [0, 400], reduce ? [0, 0] : [0, -40]);
  const textOpacity = useTransform(scrollY, [0, 350], [1, 0]);

  // Mouse-following radial light
  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--cursor-x', `${e.clientX - rect.left}px`);
      el.style.setProperty('--cursor-y', `${e.clientY - rect.top}px`);
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [reduce]);

  return (
    <section
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden text-sand isolate"
      aria-label="Willkommen bei Steinmetzbetrieb Christian Zalewski"
    >
      <motion.div
        className="absolute inset-0 -z-10"
        style={{ y: imgY, scale: imgScale }}
      >
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/75" />
      </motion.div>

      {/* Cursor-following glow */}
      <div className="absolute inset-0 -z-[1] hero-glow" aria-hidden="true" />

      <motion.div
        className="absolute inset-0 flex flex-col justify-end pb-24 sm:pb-32 px-5 sm:px-8"
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className="mx-auto w-full max-w-[1240px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-[11px] sm:text-[12px] uppercase tracking-widest2 text-sand/85 mb-6 sm:mb-8"
          >
            {site.hero.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-light text-[44px] leading-[1.02] sm:text-[72px] md:text-[96px] lg:text-[112px] text-sand max-w-[920px]"
          >
            {site.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 0.92, y: 0 }}
            transition={{ duration: 1.2, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 sm:mt-8 max-w-xl text-[15px] sm:text-[17px] leading-[1.65] text-sand/85"
          >
            {site.hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <Link
              href="/leistungen"
              className="group inline-flex items-center gap-3 border-b border-sand/40 pb-1 text-[13px] uppercase tracking-widest2 hover:border-sand transition-colors"
            >
              Unsere Leistungen
              <span className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
            </Link>
            <Link
              href="/kontakt"
              className="text-[13px] uppercase tracking-widest2 text-sand/70 hover:text-sand transition-colors"
            >
              Beratung anfragen
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Down arrow — slow pulse */}
      <a
        href="#nach-hero"
        aria-label="Weiter scrollen"
        className="absolute left-1/2 -translate-x-1/2 bottom-7 sm:bottom-10 flex flex-col items-center text-sand/80"
      >
        <span className="text-[10px] uppercase tracking-widest2 mb-3 hidden sm:inline">Scroll</span>
        <span className="block down-arrow-line animate-slowPulse" />
      </a>
    </section>
  );
}
