import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MENU } from '../data/restaurant';

const LUNCH_IMG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=85&auto=format&fit=crop';

/**
 * Секция бизнес-ланча в стиле «галерея + большое изображение слева
 * с pinned-эффектом, справа — список комбо с ценами».
 */
export function Lunch() {
  const rootRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const items = MENU.filter((m) => m.category === 'lunch');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax на фото
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          if (imgRef.current) {
            gsap.set(imgRef.current.querySelector('img'), { yPercent: -10 + self.progress * 20 });
          }
        },
      });

      gsap.from('.lunch-item', {
        opacity: 0,
        y: 30,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.lunch-list',
          start: 'top 75%',
        },
      });

      gsap.from('.lunch-head > *', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.lunch-head',
          start: 'top 80%',
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lunch"
      ref={rootRef}
      data-mode="day"
      className="relative bg-cream-100 py-28 sm:py-40 grain"
    >
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Левая колонка — image + sticky */}
          <div className="lg:col-span-5">
            <div ref={imgRef} className="relative aspect-[3/4] rounded-lg overflow-hidden lg:sticky lg:top-28">
              <img
                src={LUNCH_IMG}
                alt="Бизнес-ланч в Tabit Fusion"
                className="absolute inset-0 w-full h-[120%] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-cream-100">
                <div className="eyebrow text-cream-100/80 mb-2">пн–пт</div>
                <div className="h-display text-fluid-3xl leading-none">13:00–15:00</div>
              </div>
            </div>
          </div>

          {/* Правая колонка — список ланчей */}
          <div className="lg:col-span-7">
            <div className="lunch-head">
              <div className="flex items-center gap-3 mb-6">
                <span className="block h-px w-10 bg-ink-900/40" />
                <span className="eyebrow text-ink-700">Бизнес-ланч</span>
              </div>
              <h2 className="h-display text-fluid-3xl text-ink-900 max-w-xl">
                Сытно, вкусно
                <br />
                <span className="italic font-serif text-gradient-brand">за 20 минут</span>
              </h2>
              <p className="mt-6 max-w-md text-ink-700 leading-relaxed text-fluid-sm">
                Идеальный обед для тех, кто ценит время. Каждый день — новый комбо: суп
                или салат, горячее, напиток. Готовим быстро, подаём горячее.
              </p>
            </div>

            <ul className="lunch-list mt-12 sm:mt-16 divide-y divide-ink-900/15">
              {items.map((l, i) => (
                <li
                  key={l.id}
                  className="lunch-item group relative grid grid-cols-12 items-baseline gap-3 sm:gap-6 py-6 sm:py-8 cursor-default"
                  data-cursor="hover"
                >
                  <div className="col-span-1 text-xs text-ink-700/60 font-mono tabular-nums">
                    №{String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="col-span-7 sm:col-span-8">
                    <h3 className="font-serif text-fluid-xl text-ink-900 group-hover:text-brand-bordo transition-colors">
                      {l.name.replace(/^Ланч №\d+ — /, '')}
                    </h3>
                    <p className="mt-1.5 text-sm text-ink-700/85 leading-relaxed">
                      {l.description}
                    </p>
                  </div>
                  <div className="col-span-4 sm:col-span-3 text-right font-serif text-fluid-xl text-ink-900 whitespace-nowrap">
                    {l.price} <span className="text-xs text-ink-700/70">с</span>
                  </div>
                  {/* Линия hover */}
                  <div className="absolute left-0 right-0 -bottom-px h-px bg-brand-bordo scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
