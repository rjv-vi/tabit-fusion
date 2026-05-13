import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Logo } from './Logo';

/**
 * Кинематографичный preloader. Показывает логотип с проявляющейся
 * градиентной рамкой, прогресс-счётчик и плавно «открывает» сайт
 * раздвигая две панели сверху и снизу.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);

  // Счётчик 0 → 100
  useEffect(() => {
    const obj = { v: 0 };
    gsap.to(obj, {
      v: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.round(obj.v)),
    });
  }, []);

  // Финальная анимация после загрузки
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
      duration: 0.6,
      ease: 'power3.in',
      stagger: 0.05,
    })
      .to(logoRef.current, {
        scale: 0.5,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.inOut',
      }, '-=0.3')
      .to(topRef.current, {
        yPercent: -101,
        duration: 1.1,
        ease: 'expo.inOut',
      }, '-=0.4')
      .to(bottomRef.current, {
        yPercent: 101,
        duration: 1.1,
        ease: 'expo.inOut',
      }, '<');
  }, [count, onDone]);

  // Изначально появляющийся логотип
  useEffect(() => {
    gsap.fromTo(
      logoRef.current,
      { scale: 0.85, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' }
    );
    gsap.fromTo(
      taglineRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.4, ease: 'expo.out' }
    );
  }, []);

  return (
    <div ref={wrapRef} className="fixed inset-0 z-[1000] pointer-events-none">
      <div
        ref={topRef}
        className="absolute inset-x-0 top-0 h-1/2 bg-cream-100"
      />
      <div
        ref={bottomRef}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-cream-100"
      />
      <div className="relative h-full w-full flex flex-col items-center justify-center gap-6">
        <div ref={logoRef}>
          <Logo size={140} />
        </div>
        <div
          ref={taglineRef}
          className="eyebrow text-ink-700/80"
        >
          family · fusion · бишкек
        </div>
        <div
          ref={counterRef}
          className="absolute bottom-8 right-8 sm:bottom-12 sm:right-12 font-serif text-fluid-2xl text-ink-800 tabular-nums"
        >
          {String(count).padStart(3, '0')}
        </div>
        <div className="absolute bottom-8 left-8 sm:bottom-12 sm:left-12 eyebrow text-ink-700/60">
          загружаем атмосферу
        </div>
      </div>
    </div>
  );
}
