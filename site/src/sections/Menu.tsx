import { useMemo, useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, MENU, type MenuCategory } from '../data/restaurant';

const DISH_IMAGES: Record<string, string> = {
  d1: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=900&q=85&auto=format&fit=crop',
  d2: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&q=85&auto=format&fit=crop',
  d3: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=900&q=85&auto=format&fit=crop',
  d4: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=900&q=85&auto=format&fit=crop',
  d5: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=85&auto=format&fit=crop',
  d6: 'https://images.unsplash.com/photo-1604908554007-3afe16dd8a8f?w=900&q=85&auto=format&fit=crop',
  d7: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85&auto=format&fit=crop',
  d8: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=85&auto=format&fit=crop',
  k1: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=900&q=85&auto=format&fit=crop',
  k2: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&q=85&auto=format&fit=crop',
  k3: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85&auto=format&fit=crop',
  b1: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85&auto=format&fit=crop',
  b2: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=85&auto=format&fit=crop',
  b3: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=900&q=85&auto=format&fit=crop',
  l1: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=85&auto=format&fit=crop',
  l2: 'https://images.unsplash.com/photo-1604908554007-3afe16dd8a8f?w=900&q=85&auto=format&fit=crop',
  l3: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=85&auto=format&fit=crop',
};

const BADGE_LABEL: Record<NonNullable<import('../data/restaurant').Dish['badge']>, string> = {
  hit: 'хит',
  new: 'новинка',
  spicy: 'остро',
  chef: 'выбор шефа',
};

export function Menu() {
  const [active, setActive] = useState<MenuCategory>('all');
  const headRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const dishes = useMemo(
    () => (active === 'all' ? MENU : MENU.filter((d) => d.category === active)),
    [active]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Заголовок — split на буквы
      const heading = headRef.current?.querySelector('.menu-heading');
      if (heading) {
        gsap.from(heading.querySelectorAll('.char'), {
          yPercent: 100,
          opacity: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.025,
          scrollTrigger: {
            trigger: heading,
            start: 'top 80%',
          },
        });
      }

      gsap.from('.menu-eyebrow, .menu-desc', {
        y: 20,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: headRef.current,
          start: 'top 80%',
        },
      });

      gsap.from('.menu-filter', {
        y: 14,
        opacity: 0,
        duration: 0.7,
        ease: 'expo.out',
        stagger: 0.05,
        scrollTrigger: {
          trigger: '.menu-filter-row',
          start: 'top 85%',
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="menu"
      data-mode="night"
      className="relative bg-night-900 text-cream-100 py-28 sm:py-40 overflow-hidden grain"
    >
      {/* Орнаментальные свечения */}
      <div className="absolute -left-32 top-0 w-[40rem] h-[40rem] bg-brand-bordo/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -right-32 bottom-0 w-[40rem] h-[40rem] bg-brand-gold/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container-x relative">
        <div ref={headRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-16">
          <div>
            <div className="menu-eyebrow flex items-center gap-3 mb-6">
              <span className="block h-px w-10 bg-brand-gold/60" />
              <span className="eyebrow text-brand-gold">Меню · Fusion</span>
            </div>
            <h2 className="menu-heading h-display text-fluid-3xl sm:text-fluid-4xl">
              {'Кухня без границ'.split(' ').map((word, wi) => (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {word.split('').map((c, ci) => (
                    <span key={ci} className="char inline-block">
                      {c}
                    </span>
                  ))}
                  {wi < 2 && <span className="inline-block">&nbsp;</span>}
                </span>
              ))}
            </h2>
            <p className="menu-desc mt-6 max-w-md text-cream-100/70 text-fluid-sm leading-relaxed">
              От узбекского плова до японской лапши, от тайского
              том ям до итальянской пасты — мы соединяем традиции и
              экспериментируем со вкусом.
            </p>
          </div>

          {/* Категории */}
          <div className="menu-filter-row flex flex-wrap gap-2 sm:gap-3 lg:max-w-[55%] lg:justify-end">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                data-cursor="hover"
                className={`menu-filter relative rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm transition-colors duration-300
                  ${active === c.id
                    ? 'bg-cream-100 text-night-900'
                    : 'bg-cream-100/0 text-cream-100/80 border border-cream-100/15 hover:bg-cream-100/10'}`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid карточек */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {dishes.map((d, i) => (
              <motion.article
                key={d.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                data-cursor="view"
                data-cursor-label="блюдо"
                className="group relative bg-night-800/60 border border-cream-100/5 rounded-2xl overflow-hidden hover:border-brand-gold/30 transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={DISH_IMAGES[d.id]}
                    alt={d.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night-900/90 via-night-900/10 to-transparent" />
                  {d.badge && (
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] bg-brand-bordo text-cream-100">
                      {BADGE_LABEL[d.badge]}
                    </span>
                  )}
                  {d.tag && (
                    <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.2em] text-cream-100/80">
                      {d.tag}
                    </span>
                  )}
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-fluid-lg leading-tight">
                      {d.name}
                    </h3>
                    <div className="shrink-0 font-serif text-fluid-lg text-brand-gold whitespace-nowrap">
                      {d.price} <span className="text-xs text-cream-100/60">с</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-cream-100/65 leading-relaxed">
                    {d.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-14 text-center text-xs uppercase tracking-[0.3em] text-cream-100/40">
          {dishes.length} из {MENU.length} позиций — полное меню в заведении
        </div>
      </div>
    </section>
  );
}
