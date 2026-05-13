import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMagnetic } from '../lib/cursor';

const HERO_BG = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=2000&q=85&auto=format&fit=crop';

const MARQUEE_TAGS = [
  'HALAL',
  'FUSION KITCHEN',
  'FAMILY STYLE',
  'LIVE MUSIC',
  'KIDS ZONE',
  'PRIVATE BOOTHS',
  'ОТКРЫТО ДО 00:00',
  'BISHKEK',
];

export function Hero({ onReserve }: { onReserve: () => void }) {
  const rootRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const reserveRef = useMagnetic<HTMLButtonElement>(0.3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Бэкграунд: scale-in + slow zoom
      gsap.fromTo(
        bgRef.current,
        { scale: 1.18, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2.2, ease: 'expo.out', delay: 2.5 }
      );

      // Headline reveal по строкам (не char-by-char)
      gsap.fromTo(
        '.hero-line',
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 2.85 }
      );

      gsap.from('.hero-fade', {
        y: 18,
        opacity: 0,
        duration: 0.95,
        ease: 'expo.out',
        stagger: 0.1,
        delay: 3.2,
      });

      // Parallax при скролле
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          gsap.set(bgRef.current, { yPercent: self.progress * 12, scale: 1 + self.progress * 0.06 });
          gsap.set('.hero-content', { y: self.progress * -60, opacity: 1 - self.progress * 0.7 });
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative min-h-[100svh] overflow-hidden bg-ink-900"
    >
      {/* Background фото с тёмным градиентом */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
      >
        <img src={HERO_BG} alt="" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        {/* затемнение для читаемости */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-900/50 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-tr from-ink-950/80 via-transparent to-transparent" />
      </div>

      {/* Контент */}
      <div className="hero-content relative z-10 flex flex-col h-[100svh]">
        {/* Top meta */}
        <div className="container-x pt-28 sm:pt-32">
          <div className="hero-fade flex items-center justify-between text-cream-400">
            <div className="flex items-center gap-3">
              <span className="block w-2 h-2 rounded-full bg-gold-300 animate-glow" />
              <span className="eyebrow">Открыто · 11:00 → 00:00</span>
            </div>
            <div className="hidden sm:block eyebrow">N 42°52′ · E 74°36′</div>
          </div>
        </div>

        {/* Headline по центру-низу */}
        <div className="flex-1 flex items-end pb-24 sm:pb-32 lg:pb-40">
          <div className="container-x w-full">
            <div className="grid-12 items-end">
              <div className="col-span-12 lg:col-span-9">
                <h1 className="h-display text-fluid-4xl sm:text-fluid-5xl text-cream-50">
                  <span className="block overflow-hidden"><span className="hero-line block">Tabit Fusion —</span></span>
                  <span className="block overflow-hidden italic font-serif text-gold-300"><span className="hero-line block">family restaurant</span></span>
                  <span className="block overflow-hidden"><span className="hero-line block">в&nbsp;сердце Бишкека.</span></span>
                </h1>
              </div>
              <div className="col-span-12 lg:col-span-3 lg:pl-6 mt-8 lg:mt-0 lg:pb-3">
                <p className="hero-fade text-fluid-sm text-cream-200 leading-relaxed max-w-xs">
                  Халяльный fusion-ресторан с приватными
                  кабинками, детской зоной и живой музыкой по
                  вечерам. <span className="text-gold-300">С&nbsp;2020.</span>
                </p>
                <div className="hero-fade mt-6 flex flex-wrap gap-3">
                  <button
                    ref={reserveRef}
                    onClick={onReserve}
                    data-cursor="hover"
                    className="btn-gold"
                  >
                    Забронировать
                  </button>
                  <a
                    href="#menu"
                    data-cursor="hover"
                    className="btn-ghost"
                  >
                    Меню
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee внизу */}
        <div className="relative border-y border-cream-100/10 bg-ink-950/50 backdrop-blur-sm overflow-hidden">
          <div className="marquee-track py-4 sm:py-5 animate-marquee">
            {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((t, i) => (
              <span key={i} className="flex items-center gap-12">
                <span className="eyebrow text-cream-200 whitespace-nowrap">{t}</span>
                <span className="text-gold-300/80 text-xs">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
