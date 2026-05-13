import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Logo } from './Logo';

/**
 * Кинематографичный preloader. Чёрный фон, золотой логотип, прогресс-счётчик,
 * затем плавное «открытие» сайта раздвигом двух панелей.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const obj = { v: 0 };
    gsap.to(obj, {
      v: 100,
      duration: 1.9,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.round(obj.v)),
    });
  }, []);

  useEffect(() => {
    if (count < 100) return;
    const tl = gsap.timeline({
      onComplete: () => {
        onDone();
        if (wrapRef.current) wrapRef.current.style.display = 'none';
      },
    });
    tl.to([counterRef.current, taglineRef.current], {
      y: -20,
      opacity: 0,
      duration: 0.55,
      ease: 'power3.in',
      stagger: 0.05,
    })
      .to(logoRef.current, { scale: 0.55, opacity: 0, duration: 0.65, ease: 'power3.inOut' }, '-=0.3')
      .to(topRef.current, { yPercent: -101, duration: 1.1, ease: 'expo.inOut' }, '-=0.4')
      .to(bottomRef.current, { yPercent: 101, duration: 1.1, ease: 'expo.inOut' }, '<');
  }, [count, onDone]);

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
        <div
          ref={counterRef}
          className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 font-display italic text-fluid-2xl text-gold-300 tabular-nums"
        >
          {String(count).padStart(3, '0')}
        </div>
        <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 eyebrow text-cream-500">
          накрываем стол
        </div>
      </div>
    </div>
  );
}
