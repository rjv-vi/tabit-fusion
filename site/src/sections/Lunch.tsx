import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { MENU } from '../data/restaurant';

const LUNCH_IMG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=85&auto=format&fit=crop';

export function Lunch() {
  const rootRef = useRef<HTMLElement>(null);
  const items = MENU.filter((m) => m.category === 'lunch');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.lunch-eyebrow', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.lunch-eyebrow', start: 'top 92%', once: true },
      });

      gsap.fromTo(
        '.lunch-line',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: { trigger: '.lunch-head', start: 'top 92%', once: true },
        }
      );

      gsap.from('.lunch-row', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.12,
        immediateRender: false,
        scrollTrigger: { trigger: '.lunch-list', start: 'top 92%', once: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="lunch"
      ref={rootRef}
      className="relative bg-ink-900 text-cream-100 overflow-hidden"
    >
      <div className="rule" />

      {/* Фоновое фото с тёмным оверлеем — как «обертка» меню */}
      <div className="absolute inset-0 opacity-[0.10] pointer-events-none">
        <img src={LUNCH_IMG} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900 via-ink-900/50 to-ink-900" />
      </div>

      <div className="container-x relative py-20 sm:py-28 lg:py-36">
        <div className="lunch-head text-center max-w-3xl mx-auto">
          <div className="lunch-eyebrow flex items-center justify-center gap-3">
            <span className="rule-gold w-12 sm:w-20" />
            <span className="section-index">/03 — бизнес-ланч</span>
            <span className="rule-gold w-12 sm:w-20" />
          </div>

          <h2 className="mt-8 lg:mt-10 h-display text-fluid-3xl sm:text-fluid-4xl text-cream-50">
            <span className="block overflow-hidden"><span className="lunch-line block">Сытно, вкусно</span></span>
            <span className="block overflow-hidden italic font-serif text-gold-300"><span className="lunch-line block">за 20 минут.</span></span>
          </h2>

          <div className="mt-8 flex items-center justify-center gap-3 text-cream-300 text-sm">
            <span className="font-mono">пн — пт</span>
            <span className="block w-1 h-1 rounded-full bg-gold-300" />
            <span className="font-display italic text-fluid-lg text-gold-300">13:00 → 15:00</span>
          </div>

          <p className="mt-6 text-fluid-sm text-cream-400 leading-relaxed max-w-xl mx-auto">
            Каждый день — новый комбо: суп или салат, горячее, напиток.
            Готовим быстро, подаём горячее. Идеальный обед для тех,
            кто ценит время.
          </p>
        </div>

        {/* Печатное меню */}
        <div className="lunch-list mt-16 sm:mt-20 lg:mt-24 max-w-3xl mx-auto">
          <div className="rule-gold mb-6" />
          <ul>
            {items.map((l, i) => (
              <li
                key={l.id}
                className="lunch-row group relative grid grid-cols-12 items-baseline gap-3 sm:gap-6 py-7 sm:py-9 cursor-default border-b border-cream-100/10"
                data-cursor="hover"
              >
                <div className="col-span-1 section-index pt-1">
                  №{String(i + 1).padStart(2, '0')}
                </div>
                <div className="col-span-7 sm:col-span-8">
                  <h3 className="font-display italic text-fluid-xl text-cream-50 group-hover:text-gold-300 transition-colors">
                    {l.name.replace(/^Ланч №\d+ — /, '')}
                  </h3>
                  <p className="mt-1.5 text-fluid-sm text-cream-400 leading-relaxed">
                    {l.description}
                  </p>
                </div>
                <div className="col-span-4 sm:col-span-3 text-right font-mono text-fluid-base text-gold-300 whitespace-nowrap tabular-nums">
                  {l.price}<span className="text-cream-500 ml-0.5">с</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="rule-gold mt-2" />

          <div className="mt-8 text-center text-[0.7rem] uppercase tracking-[0.32em] text-cream-500">
            Меняется еженедельно · уточняйте в зале
          </div>
        </div>
      </div>

      <div className="rule" />
    </section>
  );
}
