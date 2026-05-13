import { useMemo, useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, MENU, type MenuCategory } from '../data/restaurant';
import { DishImage } from '../components/DishImage';

const DISH_IMAGES: Record<string, string> = {
  d1: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=900&q=85&auto=format&fit=crop',
  d2: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&q=85&auto=format&fit=crop',
  d3: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=900&q=85&auto=format&fit=crop',
  d4: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=900&q=85&auto=format&fit=crop',
  d5: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=900&q=85&auto=format&fit=crop',
  d6: 'https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=900&q=85&auto=format&fit=crop',
  d7: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85&auto=format&fit=crop',
  d8: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=85&auto=format&fit=crop',
  k1: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=900&q=85&auto=format&fit=crop',
  k2: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&q=85&auto=format&fit=crop',
  k3: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900&q=85&auto=format&fit=crop',
  b1: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&q=85&auto=format&fit=crop',
  b2: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=85&auto=format&fit=crop',
  b3: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=900&q=85&auto=format&fit=crop',
  l1: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=85&auto=format&fit=crop',
  l2: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=900&q=85&auto=format&fit=crop',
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
  const rootRef = useRef<HTMLElement>(null);

  const dishes = useMemo(
    () => (active === 'all' ? MENU : MENU.filter((d) => d.category === active)),
    [active]
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.menu-eyebrow, .menu-cat', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        stagger: 0.06,
        immediateRender: false,
        scrollTrigger: { trigger: '.menu-head', start: 'top 92%', once: true },
      });

      gsap.fromTo(
        '.menu-line',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: { trigger: '.menu-head', start: 'top 92%', once: true },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="menu"
      ref={rootRef}
      className="relative bg-ink-900 text-cream-100 overflow-hidden"
    >
      <div className="container-x pt-20 sm:pt-28 lg:pt-36 pb-16 sm:pb-24">
        {/* Шапка */}
        <div className="menu-head mb-12 sm:mb-16 lg:mb-20">
          <div className="flex items-center gap-3 menu-eyebrow">
            <span className="section-index">/02 — карта блюд</span>
            <span className="rule-gold flex-1 max-w-[120px] hidden sm:block" />
          </div>

          <div className="grid-12 mt-6 lg:mt-10 items-end">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="h-display text-fluid-3xl sm:text-fluid-4xl text-cream-50 max-w-[14ch]">
                <span className="block overflow-hidden"><span className="menu-line block">Кухня</span></span>
                <span className="block overflow-hidden italic font-serif text-gold-300"><span className="menu-line block">без границ.</span></span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:pl-8 mt-6 lg:mt-0">
              <p className="text-fluid-sm text-cream-300 leading-relaxed max-w-md">
                От узбекского плова до японского удона, от тайского том ям
                до итальянской пасты. {MENU.length} авторских позиций — каждая
                как небольшое путешествие по континентам.
              </p>
            </div>
          </div>

          {/* Категории */}
          <div className="mt-10 sm:mt-14 flex flex-wrap items-center gap-x-1 gap-y-3 border-y border-cream-100/10 py-5 -mx-2 sm:-mx-3 px-2 sm:px-3">
            {CATEGORIES.map((c) => {
              const isActive = c.id === active;
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  data-cursor="hover"
                  className={`menu-cat group relative px-3 sm:px-4 pt-1.5 pb-2 text-[0.78rem] sm:text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive ? 'text-gold-300' : 'text-cream-300 hover:text-cream-100'
                  }`}
                >
                  {c.label}
                  {isActive && (
                    <motion.span
                      layoutId="cat-underline"
                      className="absolute left-3 right-3 sm:left-4 sm:right-4 bottom-0 h-px bg-gold-300"
                      transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Сетка карточек */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-6 gap-y-12 sm:gap-y-16">
          <AnimatePresence mode="popLayout">
            {dishes.map((d, i) => (
              <motion.article
                key={d.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                data-cursor="view"
                data-cursor-label="блюдо"
                className="group relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-5 bg-ink-800">
                  <div className="absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110">
                    <DishImage
                      src={DISH_IMAGES[d.id]}
                      alt={d.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent pointer-events-none" />
                  {d.badge && (
                    <span className="absolute top-3 left-3 px-3 py-1 text-[10px] uppercase tracking-[0.18em] bg-gold-300 text-ink-900 font-medium">
                      {BADGE_LABEL[d.badge]}
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 eyebrow text-cream-200">
                    {d.tag}
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-cream-100/10 pb-3">
                    <h3 className="font-display italic text-fluid-lg text-cream-50 leading-tight">
                      {d.name}
                    </h3>
                    <div className="font-mono text-sm text-gold-300 whitespace-nowrap tabular-nums">
                      {d.price}<span className="text-cream-500 ml-0.5">с</span>
                    </div>
                  </div>
                  <p className="mt-3 text-fluid-sm text-cream-400 leading-relaxed">
                    {d.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-16 text-center text-[0.7rem] uppercase tracking-[0.32em] text-cream-500">
          {dishes.length} из {MENU.length} позиций · полное меню в&nbsp;заведении
        </div>
      </div>
    </section>
  );
}
