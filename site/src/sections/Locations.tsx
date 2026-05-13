import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { BRANCHES, type Branch } from '../data/restaurant';

/**
 * Секция с двумя филиалами и стилизованной интерактивной картой.
 * Карта — кастомный SVG-стилизованный фрагмент Бишкека, где можно
 * клацать по маркерам и переключать активный филиал. Это решение
 * НАМНОГО красивее обычной Google Map iframe и работает офлайн.
 */
export function Locations() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Branch>(BRANCHES[0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loc-h > *', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        scrollTrigger: { trigger: '.loc-h', start: 'top 80%' },
      });
      gsap.from('.loc-card', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.15,
        scrollTrigger: { trigger: '.loc-cards', start: 'top 78%' },
      });
      gsap.from('.loc-map', {
        scale: 1.05,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.loc-map', start: 'top 80%' },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="locations"
      ref={rootRef}
      data-mode="day"
      className="relative bg-cream-100 py-28 sm:py-40 grain overflow-hidden"
    >
      <div className="container-x">
        <div className="loc-h max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <span className="block h-px w-10 bg-ink-900/40" />
            <span className="eyebrow text-ink-700">Филиалы</span>
          </div>
          <h2 className="h-display text-fluid-3xl sm:text-fluid-4xl text-ink-900">
            <span>Два уютных</span>{' '}
            <span className="italic font-serif text-gradient-brand">адреса</span>
            <br />в самом сердце Бишкека
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Карты-карточки */}
          <div className="lg:col-span-5 loc-cards space-y-4 sm:space-y-5">
            {BRANCHES.map((b) => {
              const isActive = b.id === active.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActive(b)}
                  data-cursor="hover"
                  className={`loc-card group block w-full text-left rounded-2xl p-6 sm:p-7 transition-all duration-500
                    ${isActive
                      ? 'bg-ink-900 text-cream-100'
                      : 'bg-cream-50 text-ink-900 hover:bg-cream-200/60'}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className={`eyebrow ${isActive ? 'text-brand-gold' : 'text-ink-700/70'}`}>
                        Филиал
                      </div>
                      <h3 className="mt-1 h-display text-fluid-2xl">
                        {b.title}
                      </h3>
                    </div>
                    <div className={`transition-transform duration-500 ${isActive ? 'translate-x-1 -translate-y-1' : ''}`}>
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                        <path
                          d="M10 22L22 10M22 10H12M22 10V20"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="square"
                        />
                      </svg>
                    </div>
                  </div>

                  <dl className={`mt-6 grid grid-cols-2 gap-x-4 gap-y-3 text-sm ${isActive ? 'text-cream-100/80' : 'text-ink-700/85'}`}>
                    <div>
                      <dt className="eyebrow text-[10px] opacity-60 mb-1">Адрес</dt>
                      <dd>{b.address}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[10px] opacity-60 mb-1">Район</dt>
                      <dd>{b.district}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[10px] opacity-60 mb-1">Часы</dt>
                      <dd>{b.hours}</dd>
                    </div>
                    <div>
                      <dt className="eyebrow text-[10px] opacity-60 mb-1">Телефон</dt>
                      <dd>{b.phone}</dd>
                    </div>
                  </dl>

                  {isActive && (
                    <div className="mt-6 flex gap-3 text-xs">
                      <a
                        href={`tel:${b.phoneRaw}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-100/10 hover:bg-cream-100 hover:text-ink-900 transition"
                      >
                        Позвонить
                      </a>
                      <a
                        href={`https://yandex.ru/maps/?text=${encodeURIComponent(b.address + ' Бишкек')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold text-night-900 hover:bg-cream-100 transition"
                      >
                        Маршрут →
                      </a>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Стилизованная карта */}
          <div className="lg:col-span-7 loc-map relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-square rounded-2xl overflow-hidden bg-ink-900">
            <StylizedMap active={active} onPick={setActive} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Кастомная SVG-карта с абстрактным паттерном улиц и интерактивными
 * маркерами филиалов. Не загружает внешние тайлы — выглядит как
 * дизайнерская иллюстрация.
 */
function StylizedMap({ active, onPick }: { active: Branch; onPick: (b: Branch) => void }) {
  // Координаты пинов в SVG-сетке 0..100
  const pins = [
    { branch: BRANCHES[0], x: 38, y: 42 }, // центр
    { branch: BRANCHES[1], x: 68, y: 70 }, // 5 мкр
  ];

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="mapBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#15100B" />
          <stop offset="100%" stopColor="#0E0A07" />
        </linearGradient>
        <pattern id="dots" width="2" height="2" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.18" fill="#F5EFE6" opacity="0.08" />
        </pattern>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="100" height="100" fill="url(#mapBg)" />
      <rect width="100" height="100" fill="url(#dots)" />

      {/* Стилизованные «улицы» */}
      <g stroke="#C89B5A" strokeOpacity="0.18" strokeWidth="0.2" fill="none">
        <path d="M 0 30 Q 30 35 50 32 T 100 28" />
        <path d="M 0 55 Q 25 50 55 58 T 100 52" />
        <path d="M 0 75 Q 30 78 60 72 T 100 80" />
        <path d="M 20 0 Q 22 30 35 50 T 30 100" />
        <path d="M 50 0 Q 55 30 48 60 T 55 100" />
        <path d="M 80 0 Q 78 30 85 55 T 80 100" />
      </g>

      {/* Парки/блоки */}
      <g fill="#C89B5A" opacity="0.06">
        <rect x="10" y="38" width="14" height="10" rx="1" />
        <rect x="58" y="20" width="10" height="14" rx="1" />
        <rect x="72" y="48" width="16" height="12" rx="1" />
        <rect x="22" y="68" width="12" height="10" rx="1" />
      </g>

      {/* Соединительная линия между филиалами */}
      <path
        d={`M ${pins[0].x} ${pins[0].y} Q ${(pins[0].x + pins[1].x) / 2} ${pins[0].y - 5} ${pins[1].x} ${pins[1].y}`}
        stroke="#D97144"
        strokeWidth="0.3"
        strokeDasharray="1 1"
        fill="none"
        opacity="0.6"
      />

      {/* Маркеры */}
      {pins.map((p) => {
        const isActive = p.branch.id === active.id;
        return (
          <g
            key={p.branch.id}
            transform={`translate(${p.x} ${p.y})`}
            style={{ cursor: 'pointer' }}
            onClick={() => onPick(p.branch)}
          >
            {isActive && (
              <>
                <circle r="6" fill="#D97144" opacity="0.15">
                  <animate attributeName="r" from="3" to="8" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.4" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle r="4" fill="#D97144" opacity="0.25" />
              </>
            )}
            <circle
              r={isActive ? 1.8 : 1.2}
              fill={isActive ? '#F5EFE6' : '#C89B5A'}
              stroke={isActive ? '#D97144' : 'none'}
              strokeWidth="0.5"
              filter="url(#glow)"
            />
            <text
              y="-3"
              textAnchor="middle"
              fontSize="2.4"
              fontFamily="Inter"
              fontWeight="500"
              fill={isActive ? '#F5EFE6' : '#C89B5A'}
              opacity="0.95"
            >
              {p.branch.title}
            </text>
          </g>
        );
      })}

      {/* Подпись Бишкек */}
      <text x="5" y="95" fontSize="2.2" fontFamily="Inter" letterSpacing="0.4" fill="#F5EFE6" opacity="0.4">
        BISHKEK · KG
      </text>
      <text x="95" y="6" fontSize="2" textAnchor="end" fontFamily="Inter" letterSpacing="0.3" fill="#F5EFE6" opacity="0.3">
        N 42°52′ · E 74°36′
      </text>
    </svg>
  );
}
