import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { REVIEWS } from '../data/restaurant';

/**
 * Reviews без AnimatePresence: текст активного отзыва ВСЕГДА виден,
 * без полного fade-out, чтобы не было пустого промежутка между сменами.
 */
export function Reviews() {
  const rootRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Плавное переключение раз в 8 секунд (если пользователь не трогает)
  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % REVIEWS.length), 8000);
    return () => clearInterval(id);
  }, []);

  // Cross-fade ТОЛЬКО opacity 1→0.4→1, без full hide
  useEffect(() => {
    if (!quoteRef.current) return;
    gsap.fromTo(
      quoteRef.current,
      { opacity: 0.0, y: 18 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }
    );
  }, [active]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rev-eyebrow', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.rev-head', start: 'top 92%', once: true },
      });

      gsap.fromTo(
        '.rev-line',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: { trigger: '.rev-head', start: 'top 92%', once: true },
        }
      );

      gsap.from('.rev-list-item', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        stagger: 0.08,
        immediateRender: false,
        scrollTrigger: { trigger: '.rev-list', start: 'top 92%', once: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const r = REVIEWS[active];

  return (
    <section
      id="reviews"
      ref={rootRef}
      className="relative bg-ink-900 text-cream-100 overflow-hidden"
    >
      <div className="container-x py-20 sm:py-28 lg:py-36">
        <div className="rev-head mb-12 lg:mb-16">
          <div className="rev-eyebrow flex items-center gap-3">
            <span className="section-index">/06 — отзывы</span>
            <span className="rule-gold flex-1 max-w-[120px] hidden sm:block" />
          </div>

          <div className="grid-12 mt-6 lg:mt-10 items-end">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="h-display text-fluid-3xl sm:text-fluid-4xl text-cream-50 max-w-[18ch]">
                <span className="block overflow-hidden">
                  <span className="rev-line block">
                    <span className="italic font-serif text-gold-300">5.0</span>{' '}
                    звёзд от
                  </span>
                </span>
                <span className="block overflow-hidden italic font-serif">
                  <span className="rev-line block">наших гостей.</span>
                </span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:pl-8 mt-6 lg:mt-0">
              <p className="text-fluid-sm text-cream-300 leading-relaxed max-w-md">
                Спасибо каждому, кто делится впечатлениями. Несколько свежих
                отзывов из {' '}
                <span className="text-cream-100">Instagram</span>, {' '}
                <span className="text-cream-100">2GIS</span> и {' '}
                <span className="text-cream-100">Google Maps</span>.
              </p>
            </div>
          </div>
        </div>

        <div className="grid-12 gap-y-12 lg:gap-y-0">
          {/* Список отзывов слева — все авторы, можно кликать */}
          <div className="col-span-12 lg:col-span-5 rev-list">
            <div className="rule-gold mb-2" />
            <ul>
              {REVIEWS.map((rev, i) => {
                const isActive = i === active;
                return (
                  <li key={rev.author} className="rev-list-item border-b border-cream-100/10">
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      data-cursor="hover"
                      className="block w-full text-left py-5 sm:py-6"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <div>
                          <div className={`font-display italic text-fluid-lg leading-tight transition-colors ${isActive ? 'text-gold-300' : 'text-cream-100'}`}>
                            {rev.author}
                          </div>
                          <div className="mt-1 text-[0.7rem] uppercase tracking-[0.22em] text-cream-500">
                            {rev.source} · {rev.date}
                          </div>
                        </div>
                        <div className={`flex gap-0.5 ${isActive ? 'text-gold-300' : 'text-cream-500'}`}>
                          {Array.from({ length: rev.rating }).map((_, ix) => (
                            <svg key={ix} width="11" height="11" viewBox="0 0 20 20" fill="currentColor">
                              <path d="M10 1l2.7 5.6 6.3.6-4.7 4.2 1.4 6.1L10 14.4 4.3 17.5l1.4-6.1L1 7.2l6.3-.6L10 1z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Активная цитата справа */}
          <div className="col-span-12 lg:col-span-7 lg:pl-12 relative">
            <div className="absolute -top-4 left-0 sm:-left-2 lg:left-10 text-[10rem] sm:text-[14rem] font-display italic text-gold-300/15 leading-none select-none pointer-events-none">
              "
            </div>

            <div ref={quoteRef} key={active} className="relative">
              <blockquote className="font-display italic text-fluid-2xl text-cream-50 leading-[1.2] max-w-2xl">
                {r.text}
              </blockquote>

              <div className="mt-10 flex items-center justify-between gap-4 max-w-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-gold-300/40 flex items-center justify-center font-display italic text-xl text-gold-300">
                    {r.author[0]}
                  </div>
                  <div>
                    <div className="text-sm text-cream-100">{r.author}</div>
                    <div className="text-[0.7rem] uppercase tracking-[0.22em] text-cream-500 mt-0.5">
                      {r.source}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-xs text-cream-500 tabular-nums">
                    {String(active + 1).padStart(2, '0')} <span className="opacity-50">/ {String(REVIEWS.length).padStart(2, '0')}</span>
                  </div>
                  <div className="mt-2 flex gap-1.5 justify-end">
                    {REVIEWS.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActive(i)}
                        data-cursor="hover"
                        className={`h-px transition-all duration-500 ${i === active ? 'w-7 bg-gold-300' : 'w-3 bg-cream-100/25 hover:bg-cream-100/50'}`}
                        aria-label={`Отзыв ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="rule" />
    </section>
  );
}
