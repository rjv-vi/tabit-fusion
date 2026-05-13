import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Logo } from './Logo';

/**
 * Кинематографичный preloader. Чёрный фон, золотой логотип, тонкая
 * прогресс-линия снизу, затем плавное «открытие» сайта раздвигом панелей.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const labelLeftRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Плавно заполняем тонкую прогресс-линию
    const tl = gsap.timeline({
      onComplete: () => {
        const out = gsap.timeline({
          onComplete: () => {
            onDone();
            if (wrapRef.current) wrapRef.current.style.display = 'none';
          },
        });
        out
          .to([labelLeftRef.current, taglineRef.current], {
            y: -16,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.in',
            stagger: 0.05,
          })
          .to(logoRef.current, { scale: 0.55, opacity: 0, duration: 0.6, ease: 'power3.inOut' }, '-=0.25')
          .to(topRef.current, { yPercent: -101, duration: 1.1, ease: 'expo.inOut' }, '-=0.35')
          .to(bottomRef.current, { yPercent: 101, duration: 1.1, ease: 'expo.inOut' }, '<');
      },
    });
    tl.to(progressRef.current, { scaleX: 1, duration: 1.9, ease: 'power2.inOut' });
  }, [onDone]);

  useEffect(() => {
    gsap.fromTo(logoRef.current, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.1, ease: 'expo.out' });
    gsap.fromTo(taglineRef.current, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.3, ease: 'expo.out' });
  }, []);

  return (
    <div ref={wrapRef} className="fixed inset-0 z-[1000] pointer-events-none">
      <div ref={topRef} className="absolute inset-x-0 top-0 h-1/2 bg-ink-900" />
      <div ref={bottomRef} className="absolute inset-x-0 bottom-0 h-1/2 bg-ink-900" />
      <div className="relative h-full w-full flex flex-col items-center justify-center gap-6">
        <div ref={logoRef}>
          <Logo size={140} color="#C9A961" />
        </div>
        <div ref={taglineRef} className="eyebrow text-cream-400">
          since 2020 · halal · fusion
        </div>

        {/* Тонкая прогресс-линия с подписью слева */}
        <div className="absolute inset-x-6 sm:inset-x-12 bottom-8 sm:bottom-12">
          <div ref={labelLeftRef} className="eyebrow text-cream-500 mb-3">
            накрываем стол
          </div>
          <div className="relative h-px w-full bg-cream-100/10 overflow-hidden">
            <div
              ref={progressRef}
              className="absolute inset-y-0 left-0 w-full bg-gold-300 origin-left scale-x-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
