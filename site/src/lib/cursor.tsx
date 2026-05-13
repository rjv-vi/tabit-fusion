import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Кастомный двойной курсор: маленькая точка + большое кольцо, которое
 * «догоняет» курсор с задержкой и увеличивается над интерактивными
 * элементами (data-cursor="hover"). Активируется только на десктопе.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!supportsHover) return;

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;
    document.documentElement.classList.add('has-custom-cursor');

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const mouse = { x: pos.x, y: pos.y };

    const xSetDot = gsap.quickSetter(dot, 'x', 'px');
    const ySetDot = gsap.quickSetter(dot, 'y', 'px');
    const xSetRing = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'expo.out' });
    const ySetRing = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'expo.out' });

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      xSetDot(mouse.x);
      ySetDot(mouse.y);
      xSetRing(mouse.x);
      ySetRing(mouse.y);
    };

    const onEnter = (e: Event) => {
      const target = e.currentTarget as HTMLElement;
      const kind = target.dataset.cursor;
      if (kind === 'hover') {
        gsap.to(ring, { scale: 2.2, borderColor: 'rgba(139,45,45,0.9)', duration: 0.4, ease: 'expo.out' });
        gsap.to(dot, { scale: 0, duration: 0.25 });
      } else if (kind === 'view') {
        gsap.to(ring, { scale: 3.5, backgroundColor: 'rgba(216,113,68,0.95)', borderColor: 'transparent', duration: 0.4, ease: 'expo.out' });
        gsap.to(dot, { scale: 0, duration: 0.25 });
        if (target.dataset.cursorLabel) {
          label.textContent = target.dataset.cursorLabel;
          gsap.to(label, { opacity: 1, duration: 0.3 });
        }
      }
    };
    const onLeave = () => {
      gsap.to(ring, { scale: 1, borderColor: 'rgba(27,20,16,0.4)', backgroundColor: 'transparent', duration: 0.4, ease: 'expo.out' });
      gsap.to(dot, { scale: 1, duration: 0.25 });
      gsap.to(label, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', onMove);

    const targets = document.querySelectorAll<HTMLElement>('[data-cursor]');
    targets.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    // Реактивно подхватываем новые data-cursor через MutationObserver
    const mo = new MutationObserver(() => {
      document.querySelectorAll<HTMLElement>('[data-cursor]').forEach((el) => {
        if (!(el as any).__cursorBound) {
          el.addEventListener('mouseenter', onEnter);
          el.addEventListener('mouseleave', onLeave);
          (el as any).__cursorBound = true;
        }
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.documentElement.classList.remove('has-custom-cursor');
      mo.disconnect();
      targets.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden lg:block" aria-hidden>
      <div
        ref={ringRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-ink-900/40"
        style={{ left: 0, top: 0 }}
      />
      <div
        ref={dotRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-ink-900"
        style={{ left: 0, top: 0 }}
      />
      <div
        ref={labelRef}
        className="absolute -translate-x-1/2 -translate-y-1/2 opacity-0 text-[10px] uppercase tracking-[0.2em] font-medium text-cream-100 mix-blend-difference"
        style={{ left: 0, top: 0 }}
      />
    </div>
  );
}

/**
 * Хук «магнитной» кнопки: при наведении кнопка слегка тянется
 * за курсором, создавая премиум-ощущение.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'expo.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'expo.out' });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      xTo(x * strength);
      yTo(y * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [strength]);
  return ref;
}
