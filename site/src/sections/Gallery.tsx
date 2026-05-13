import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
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
      gsap.from('.gal-eyebrow, .gal-filter', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.06,
        immediateRender: false,
        scrollTrigger: { trigger: '.gal-head', start: 'top 92%', once: true },
      });

      gsap.fromTo(
        '.gal-line',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: { trigger: '.gal-head', start: 'top 92%', once: true },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="gallery"
      ref={rootRef}
      className="relative bg-ink-900 text-cream-100 overflow-hidden"
    >
      <div className="container-x py-20 sm:py-28 lg:py-36">
        <div className="gal-head mb-12 sm:mb-16 lg:mb-20">
          <div className="gal-eyebrow flex items-center gap-3">
            <span className="section-index">/05 — атмосфера</span>
            <span className="rule-gold flex-1 max-w-[120px] hidden sm:block" />
          </div>

          <div className="grid-12 mt-6 lg:mt-10 items-end">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="h-display text-fluid-3xl sm:text-fluid-4xl text-cream-50 max-w-[16ch]">
                <span className="block overflow-hidden"><span className="gal-line block">Загляните</span></span>
                <span className="block overflow-hidden italic font-serif text-gold-300"><span className="gal-line block">внутрь</span></span>
                <span className="block overflow-hidden"><span className="gal-line block">нашего Tabit.</span></span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:pl-8 mt-6 lg:mt-0 flex flex-wrap gap-2 self-end">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  data-cursor="hover"
                  className={`gal-filter rounded-full px-4 sm:px-5 py-2 text-[0.78rem] tracking-[0.16em] uppercase transition-colors duration-300 ${
                    filter === f.id
                      ? 'bg-gold-300 text-ink-900'
                      : 'border border-cream-100/15 text-cream-300 hover:bg-cream-100/8 hover:text-cream-100'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Masonry grid */}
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
              className="gal-img group relative mb-3 sm:mb-4 lg:mb-5 w-full break-inside-avoid overflow-hidden block bg-ink-800"
              style={{ aspectRatio: g.ratio }}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-3 left-3 right-3 text-[10px] uppercase tracking-[0.2em] text-cream-100 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                {g.alt}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <div className="rule" />

      <Lightbox
        items={visible}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onNav={(d) => {
          if (lightbox === null) return;
          setLightbox((lightbox + d + visible.length) % visible.length);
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
          className="fixed inset-0 z-[95] bg-ink-950/96 backdrop-blur-md flex items-center justify-center"
          onClick={onClose}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNav(-1);
            }}
            className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream-100/8 hover:bg-gold-300 hover:text-ink-900 text-cream-100 transition flex items-center justify-center"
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
            className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-cream-100/8 hover:bg-gold-300 hover:text-ink-900 text-cream-100 transition flex items-center justify-center"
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
            <img src={items[index].src} alt={items[index].alt} className="max-w-[92vw] max-h-[85vh] object-contain" />
            <div className="absolute bottom-3 left-3 text-xs sm:text-sm text-cream-100/90 bg-ink-900/70 backdrop-blur px-3 py-1.5 rounded-full">
              {items[index].alt} · {index + 1} / {items.length}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
