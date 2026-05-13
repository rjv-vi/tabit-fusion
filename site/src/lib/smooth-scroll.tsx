import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Глобальный Lenis-smooth-scroll, синхронизированный с ScrollTrigger.
 * На мобильных устройствах snappy-инерция отключается, чтобы сохранить
 * нативный скролл (важно для UX телефона).
 *
 * ВАЖНО: на телефонах фотографии и веб-шрифты грузятся асинхронно, а
 * ScrollTrigger вычисляет start/end по высоте страницы один раз. Если
 * не пересчитывать — элементы у которых триггер «улетел» из-за
 * перерисовки страницы могут навсегда остаться скрытыми (пока юзер не
 * сделает resize/rotate). Поэтому здесь принудительно вызываем refresh
 * на fonts.ready, image load и window.load.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<Lenis | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none)').matches;

    // Lenis только для десктопа
    let lenis: Lenis | null = null;
    let rafId = 0;

    if (!isTouch) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      });
      ref.current = lenis;

      const raf = (time: number) => {
        lenis!.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis!.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // ── Надёжный refresh после поздних загрузок ──────────────────────
    // 1) Шрифты Google Fonts могут изменить метрики текста (а значит
    //    и высоту секций) уже после initial render.
    let scheduled = 0;
    const scheduleRefresh = (delay = 100) => {
      window.clearTimeout(scheduled);
      scheduled = window.setTimeout(() => ScrollTrigger.refresh(), delay);
    };

    // Шрифты
    if ('fonts' in document) {
      document.fonts.ready.then(() => scheduleRefresh(50));
    }

    // 2) Каждое внешнее изображение, если ещё не закешировано — может
    //    сдвинуть высоту страницы при появлении. Привязываемся к load.
    const bindImageLoads = () => {
      document.querySelectorAll<HTMLImageElement>('img').forEach((img) => {
        if (img.complete) return;
        img.addEventListener('load', () => scheduleRefresh(80), { once: true });
        img.addEventListener('error', () => scheduleRefresh(80), { once: true });
      });
    };
    bindImageLoads();

    // 3) Когда вся страница загружена окончательно
    const onWindowLoad = () => scheduleRefresh(50);
    if (document.readyState === 'complete') onWindowLoad();
    else window.addEventListener('load', onWindowLoad, { once: true });

    // 4) Несколько контрольных проходов на случай, если какой-то ассет
    //    подгрузится позже (характерно для Unsplash CDN на мобильном).
    const safetyNets = [800, 2000, 4000].map((d) =>
      window.setTimeout(() => ScrollTrigger.refresh(), d)
    );

    // 5) Любая смена ориентации/ресайз — тоже refresh (debounced)
    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    // 6) Когда вкладка возвращается в фокус (после переключения
    //    desktop/mobile site, app switch и т.д.)
    const onVisibility = () => {
      if (!document.hidden) scheduleRefresh(60);
    };
    document.addEventListener('visibilitychange', onVisibility);

    // MutationObserver: новые картинки могут появляться при смене
    // фильтра в Menu (через React) — тоже refresh
    const mo = new MutationObserver(() => bindImageLoads());
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (lenis) {
        cancelAnimationFrame(rafId);
        lenis.destroy();
        ref.current = null;
      }
      window.removeEventListener('load', onWindowLoad);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      window.clearTimeout(scheduled);
      window.clearTimeout(resizeTimer);
      safetyNets.forEach((id) => window.clearTimeout(id));
      mo.disconnect();
    };
  }, []);

  return <>{children}</>;
}
