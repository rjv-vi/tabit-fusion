import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Секция-сторителлинг с большим manifest-текстом, в котором
 * каждое слово появляется при скролле (классический GSAP-приём).
 */
export function About() {
  const rootRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wordsRef.current) return;
    const ctx = gsap.context(() => {
      const words = wordsRef.current!.querySelectorAll('.word');

      gsap.set(words, { opacity: 0.12 });
      ScrollTrigger.create({
        trigger: wordsRef.current,
        start: 'top 80%',
        end: 'bottom 40%',
        scrub: 0.8,
        onUpdate: (self) => {
          const total = words.length;
          const cutoff = Math.floor(self.progress * total);
          words.forEach((w, i) => {
            (w as HTMLElement).style.opacity = i <= cutoff ? '1' : '0.12';
          });
        },
      });

      gsap.from('.about-meta', {
        y: 20,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: '.about-meta',
          start: 'top 85%',
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const sentence =
    'Tabit Fusion — место, где восток встречает мир. Мы готовим халяль, любим уют и встречаем гостей как родных.';

  return (
    <section
      id="about"
      ref={rootRef}
      data-mode="day"
      className="relative bg-cream-100 py-28 sm:py-40 grain"
    >
      <div className="container-x">
        <div className="flex items-center gap-3 mb-8 sm:mb-12">
          <span className="block h-px w-10 bg-ink-900/40" />
          <span className="eyebrow text-ink-700">О заведении</span>
        </div>

        <div
          ref={wordsRef}
          className="h-serif text-fluid-2xl sm:text-fluid-3xl text-ink-900 max-w-5xl leading-[1.18]"
        >
          {sentence.split(' ').map((w, i) => (
            <span key={i} className="word inline-block mr-[0.25em] transition-opacity duration-300">
              {w}
            </span>
          ))}
        </div>

        {/* Иконки-фичи */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
          {FEATURES.map((f, i) => (
            <Feature key={i} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    title: 'Кабинки',
    text: 'Отдельные приватные пространства для семьи и компании.',
    icon: (
      <svg viewBox="0 0 64 64" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="6" y="22" width="52" height="28" rx="4" />
        <path d="M6 36h52M16 22V16a4 4 0 014-4h24a4 4 0 014 4v6" />
      </svg>
    ),
  },
  {
    title: 'Детская зона',
    text: 'Безопасно, весело — родители спокойно ужинают.',
    icon: (
      <svg viewBox="0 0 64 64" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="32" cy="20" r="6" />
        <path d="M20 50c0-8 5-14 12-14s12 6 12 14M16 38l4-4M48 38l-4-4" />
      </svg>
    ),
  },
  {
    title: 'Живая музыка',
    text: 'Локальные музыканты по вечерам.',
    icon: (
      <svg viewBox="0 0 64 64" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M22 44V18l24-4v26" />
        <circle cx="18" cy="46" r="4" />
        <circle cx="42" cy="40" r="4" />
      </svg>
    ),
  },
  {
    title: 'Халяль',
    text: 'Сертифицированное халяльное меню без алкоголя.',
    icon: (
      <svg viewBox="0 0 64 64" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M44 14a18 18 0 100 36 14 14 0 010-28 14 14 0 010 28" />
        <path d="M48 32h10" />
      </svg>
    ),
  },
];

function Feature({ title, text, icon }: { title: string; text: string; icon: React.ReactNode }) {
  return (
    <div className="about-meta border-t border-ink-900/15 pt-5">
      <div className="text-ink-900">{icon}</div>
      <div className="mt-5 font-serif text-fluid-lg text-ink-900">{title}</div>
      <p className="mt-2 text-sm text-ink-700/85 leading-relaxed">{text}</p>
    </div>
  );
}
