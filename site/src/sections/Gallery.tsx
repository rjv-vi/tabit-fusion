import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { GALLERY } from '../data/restaurant';

type Filter = 'all' | 'interior' | 'food' | 'guests';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'Всё' },
  { id: 'interior', label: 'Интерьер' },
  { id: 'food', label: 'Блюда' },
  { id: 'guests', label: 'Гости' },
];

export function Gallery() {
  const rootRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const visible = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.category === filter);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-h > *', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.gallery-h', start: 'top 82%' },
      });

      // Parallax эффект на изображения галереи
      const imgs = document.querySelectorAll<HTMLElement>('.gal-img');
      imgs.forEach((img) => {
        ScrollTrigger.create({
          trigger: img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            gsap.set(img.querySelector('img'), {
              yPercent: -10 + self.progress * 20,
            });
          },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, [filter]);

  return (
    <section
      id="gallery"
      ref={rootRef}
      data-mode="night"
      className="relative bg-night-900 text-cream-100 py-28 sm:py-40 overflow-hidden grain"
    >
      <div className="absolute right-0 top-1/4 w-[36rem] h-[36rem] bg-brand-coral/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-x relative">
        <div className="gallery-h flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="block h-px w-10 bg-brand-gold/60" />
              <span className="eyebrow text-brand-gold">Атмосфера</span>
            </div>
            <h2 className="h-display text-fluid-3xl sm:text-fluid-4xl">
              Загляните в{' '}
              <span className="italic font-serif text-gradient-brand">наш Tabit</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                data-cursor="hover"
                className={`rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm transition-colors duration-300
                  ${filter === f.id
                    ? 'bg-cream-100 text-night-900'
                    : 'border border-cream-100/15 text-cream-100/80 hover:bg-cream-100/10'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry */}
        <div className="columns-2 lg:columns-3 gap-3 sm:gap-4 lg:gap-5 [column-fill:_balance]">
          {visible.map((g, i) => (
            <motion.button
              key={g.src}
              layout
              type="button"
              onClick={() => setLightbox(i)}
              data-cursor="view"
              data-cursor-label="смотреть"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="gal-img group relative mb-3 sm:mb-4 lg:mb-5 w-full break-inside-avoid overflow-hidden rounded-lg block bg-night-800"
              style={{ aspectRatio: g.ratio }}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-[120%] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night-900/70 via-night-900/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-3 left-3 right-3 text-xs uppercase tracking-[0.15em] text-cream-100 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                {g.alt}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox
        items={visible}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onNav={(d) => {
          if (lightbox === null) return;
          const n = (lightbox + d + visible.length) % visible.length;
          setLightbox(n);
        }}
      />
    </section>
  );
}

function Lightbox({
  items,
  index,
  onClose,
  onNav,
}: {
  items: typeof GALLERY;
  index: number | null;
  onClose: () => void;
  onNav: (d: 1 | -1) => void;
}) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav(1);
      if (e.key === 'ArrowLeft') onNav(-1);
    };
    document.documentElement.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [index, onClose, onNav]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] bg-night-900/95 backdrop-blur-md flex items-center justify-center"
          onClick={onClose}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNav(-1);
            }}
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream-100/10 hover:bg-cream-100 hover:text-night-900 text-cream-100 transition flex items-center justify-center"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNav(1);
            }}
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream-100/10 hover:bg-cream-100 hover:text-night-900 text-cream-100 transition flex items-center justify-center"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>

          <motion.div
            key={items[index].src}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4 }}
            className="relative max-w-[92vw] max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[index].src}
              alt={items[index].alt}
              className="max-w-[92vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="absolute bottom-3 left-3 text-xs sm:text-sm text-cream-100/90 bg-night-900/60 backdrop-blur px-3 py-1.5 rounded-full">
              {items[index].alt} · {index + 1} / {items.length}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
