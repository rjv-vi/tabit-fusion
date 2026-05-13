import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';
import { REVIEWS } from '../data/restaurant';

export function Reviews() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  // Автопрокрутка
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % REVIEWS.length), 7000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rev-h > *', {
        y: 22,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.rev-h', start: 'top 80%' },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const r = REVIEWS[active];

  return (
    <section
      id="reviews"
      ref={rootRef}
      data-mode="day"
      className="relative bg-cream-100 py-28 sm:py-40 grain overflow-hidden"
    >
      <div className="container-x relative">
        <div className="rev-h max-w-2xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="block h-px w-10 bg-ink-900/40" />
            <span className="eyebrow text-ink-700">Отзывы · Гости</span>
          </div>
          <h2 className="h-display text-fluid-3xl sm:text-fluid-4xl text-ink-900">
            <span className="italic font-serif text-gradient-brand">5.0</span>{' '}
            <span>звёзд от</span>
            <br />
            наших гостей
          </h2>
        </div>

        <div className="relative">
          <div className="absolute -left-3 -top-12 sm:-left-10 sm:-top-16 text-[8rem] sm:text-[14rem] font-serif text-ink-900/[0.04] leading-none select-none pointer-events-none">
            "
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={r.author}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-3xl"
            >
              <div className="flex gap-1 mb-6 text-brand-ember">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 1l2.7 5.6 6.3.6-4.7 4.2 1.4 6.1L10 14.4 4.3 17.5l1.4-6.1L1 7.2l6.3-.6L10 1z" />
                  </svg>
                ))}
              </div>
              <blockquote className="font-serif text-fluid-2xl text-ink-900 leading-snug">
                {r.text}
              </blockquote>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-brand flex items-center justify-center text-cream-100 font-serif text-xl">
                  {r.author[0]}
                </div>
                <div>
                  <div className="text-sm font-medium text-ink-900">{r.author}</div>
                  <div className="text-xs text-ink-700/70 uppercase tracking-[0.2em] mt-0.5">
                    {r.source} · {r.date}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex items-center gap-3">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                data-cursor="hover"
                className={`h-px transition-all duration-500 ${
                  i === active ? 'w-12 bg-ink-900' : 'w-6 bg-ink-900/25 hover:bg-ink-900/50'
                }`}
                aria-label={`Отзыв ${i + 1}`}
              />
            ))}
            <div className="ml-auto text-xs text-ink-700/60 tabular-nums">
              {String(active + 1).padStart(2, '0')} <span className="opacity-50">/ {String(REVIEWS.length).padStart(2, '0')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
