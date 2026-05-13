import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Logo } from '../components/Logo';
import { useMagnetic } from '../lib/cursor';
import { RESTAURANT } from '../data/restaurant';

const HERO_IMG_1 = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85&auto=format&fit=crop';
const HERO_IMG_2 = 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900&q=85&auto=format&fit=crop';
const HERO_IMG_3 = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=85&auto=format&fit=crop';

export function Hero({ onReserve }: { onReserve: () => void }) {
  const rootRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const img1Ref = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLDivElement>(null);
  const img3Ref = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const reserveRef = useMagnetic<HTMLButtonElement>(0.3);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split headline по словам и буквам
      const headline = headlineRef.current!;
      const words = headline.querySelectorAll('.hero-word');

      gsap.fromTo(
        words,
        { yPercent: 110, rotate: 4, opacity: 0 },
        {
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 1.4,
          ease: 'expo.out',
          stagger: 0.08,
          delay: 2.9,
        }
      );

      // Eyebrow и описание
      gsap.from('.hero-fade', {
        y: 24,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.1,
        delay: 3.4,
      });

      // Фото — фейд + parallax
      gsap.from([img1Ref.current, img2Ref.current, img3Ref.current], {
        scale: 1.2,
        opacity: 0,
        duration: 1.6,
        ease: 'expo.out',
        stagger: 0.15,
        delay: 3.1,
      });

      // Scroll hint
      gsap.to(scrollHintRef.current, {
        y: 8,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Parallax при скролле
      ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const p = self.progress;
          gsap.set(img1Ref.current, { y: p * 80 });
          gsap.set(img2Ref.current, { y: p * -60 });
          gsap.set(img3Ref.current, { y: p * 120 });
          gsap.set(headlineRef.current, { y: p * -40, opacity: 1 - p * 0.6 });
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={rootRef}
      data-mode="day"
      className="relative min-h-[100svh] overflow-hidden bg-cream-100 grain pt-24 sm:pt-28 pb-16"
    >
      {/* Декоративный логотип на фоне */}
      <div className="hidden lg:block absolute right-[-120px] top-32 opacity-[0.07] animate-spin-slow pointer-events-none">
        <Logo size={420} />
      </div>

      <div className="container-x relative z-10">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10 items-end">
          {/* Левая колонка — заголовок и CTA */}
          <div className="col-span-12 lg:col-span-7">
            <div className="hero-fade flex items-center gap-3 mb-6 sm:mb-8">
              <span className="block h-px w-12 bg-ink-900/30" />
              <span className="eyebrow text-ink-700">
                Family · Fusion · Бишкек
              </span>
            </div>

            <h1
              ref={headlineRef}
              className="h-display text-fluid-4xl sm:text-fluid-5xl text-ink-900 leading-[1.02]"
            >
              <span className="block overflow-hidden">
                <span className="hero-word block">Вкус,</span>
              </span>
              <span className="block overflow-hidden py-1">
                <span className="hero-word block italic font-serif text-gradient-brand leading-[1.1]">
                  который собирает
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-word block">семью.</span>
              </span>
            </h1>

            <p className="hero-fade mt-8 sm:mt-10 max-w-md text-fluid-base text-ink-700 leading-relaxed">
              {RESTAURANT.description} Кабинки, детская зона, живая
              музыка — мы создаём атмосферу, в которую хочется
              возвращаться.
            </p>

            <div className="hero-fade mt-10 flex flex-wrap gap-4 items-center">
              <button
                ref={reserveRef}
                onClick={onReserve}
                data-cursor="hover"
                className="btn-primary"
              >
                Забронировать стол
              </button>
              <a
                href="#menu"
                data-cursor="hover"
                className="btn-outline"
              >
                Открыть меню
              </a>
            </div>

            {/* Mini-stats */}
            <div className="hero-fade mt-12 sm:mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-md">
              <Stat value="31.4K" label="подписчиков" />
              <Stat value="2" label="филиала" />
              <Stat value="100%" label="халяль" />
            </div>
          </div>

          {/* Правая колонка — коллаж фото */}
          <div className="col-span-12 lg:col-span-5 relative h-[60vh] sm:h-[70vh] lg:h-[78vh]">
            <div
              ref={img1Ref}
              data-cursor="view"
              data-cursor-label="атмосфера"
              className="absolute top-0 right-0 w-3/5 aspect-[3/4] overflow-hidden rounded-lg shadow-2xl"
            >
              <img src={HERO_IMG_1} alt="" className="w-full h-full object-cover" loading="eager" />
            </div>
            <div
              ref={img2Ref}
              data-cursor="view"
              data-cursor-label="блюдо шефа"
              className="absolute bottom-12 left-0 w-1/2 aspect-square overflow-hidden rounded-lg shadow-2xl"
            >
              <img src={HERO_IMG_2} alt="" className="w-full h-full object-cover" loading="eager" />
            </div>
            <div
              ref={img3Ref}
              data-cursor="view"
              data-cursor-label="зал"
              className="absolute bottom-0 right-4 sm:right-8 w-2/5 aspect-[4/5] overflow-hidden rounded-lg shadow-xl hidden sm:block"
            >
              <img src={HERO_IMG_3} alt="" className="w-full h-full object-cover" loading="eager" />
            </div>

            {/* Подпись */}
            <div className="hero-fade absolute bottom-3 left-3 sm:left-0 max-w-[220px] text-xs sm:text-sm text-ink-700 italic font-serif leading-snug">
              «Для тех, кто ценит вкус и уют»
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        ref={scrollHintRef}
        className="hero-fade absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ink-700/60 pointer-events-none"
      >
        <span className="eyebrow">скролл</span>
        <svg width="14" height="22" viewBox="0 0 14 22" fill="none">
          <rect x="0.5" y="0.5" width="13" height="21" rx="6.5" stroke="currentColor" />
          <circle cx="7" cy="7" r="2" fill="currentColor" className="animate-shimmer" />
        </svg>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-serif text-fluid-xl text-ink-900">{value}</div>
      <div className="text-xs text-ink-700 uppercase tracking-wider mt-1">{label}</div>
    </div>
  );
}
