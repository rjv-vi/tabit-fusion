import { useState } from 'react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Изображение блюда с graceful-fallback. Если внешний URL отдал ошибку
 * (404 / network), показываем красивый плейсхолдер в брендовом стиле:
 * градиент warm-black → ink-700 и крупный курсивный инициал названия.
 * Так демо-сайт никогда не показывает «битую» иконку.
 */
export function DishImage({ src, alt, className = '', loading = 'lazy' }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center bg-gradient-to-br from-ink-600 via-ink-700 to-ink-800 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay pointer-events-none" />
        <div className="relative z-10 text-center px-4">
          <div className="font-display italic text-fluid-4xl text-gold-300/60 leading-none">
            {alt.charAt(0).toUpperCase()}
          </div>
          <div className="mt-3 text-[0.6rem] uppercase tracking-[0.32em] text-cream-500">
            фото скоро
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
