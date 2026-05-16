'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FaqItem { q: string; a: string; }

export default function Faq({ items }: { items: readonly FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-anthracite-200">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className="py-7">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-start justify-between gap-6 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-[22px] sm:text-[26px] leading-snug text-anthracite-900">
                {it.q}
              </span>
              <span
                className={[
                  'mt-3 shrink-0 w-5 h-5 flex items-center justify-center text-anthracite-500 transition-transform duration-500',
                  isOpen ? 'rotate-45' : 'rotate-0',
                ].join(' ')}
                aria-hidden
              >
                <span className="block w-4 h-px bg-current absolute" />
                <span className="block w-px h-4 bg-current" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-5 pr-10 text-[16px] leading-[1.7] text-anthracite-700 max-w-3xl">
                    {it.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
