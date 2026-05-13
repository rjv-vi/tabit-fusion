import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { BRANCHES, type Branch } from '../data/restaurant';

export function Locations() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<Branch>(BRANCHES[0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.loc-eyebrow', {
        y: 18,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.loc-eyebrow', start: 'top 92%', once: true },
      });

      gsap.fromTo(
        '.loc-line',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: { trigger: '.loc-head', start: 'top 92%', once: true },
        }
      );

      gsap.from('.loc-card', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.12,
        immediateRender: false,
        scrollTrigger: { trigger: '.loc-cards', start: 'top 92%', once: true },
      });

      gsap.from('.loc-map', {
        scale: 1.05,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.loc-map', start: 'top 92%', once: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="locations"
      ref={rootRef}
      className="relative bg-ink-900 text-cream-100 overflow-hidden"
    >
      <div className="container-x py-20 sm:py-28 lg:py-36">
        <div className="loc-head mb-12 lg:mb-16">
          <div className="loc-eyebrow flex items-center gap-3">
            <span className="section-index">/04 — филиалы</span>
            <span className="rule-gold flex-1 max-w-[120px] hidden sm:block" />
          </div>

          <div className="grid-12 mt-6 lg:mt-10 items-end">
            <div className="col-span-12 lg:col-span-7">
              <h2 className="h-display text-fluid-3xl sm:text-fluid-4xl text-cream-50 max-w-[16ch]">
                <span className="block overflow-hidden"><span className="loc-line block">Два уютных</span></span>
                <span className="block overflow-hidden italic font-serif text-gold-300"><span className="loc-line block">адреса в&nbsp;центре</span></span>
                <span className="block overflow-hidden"><span className="loc-line block">Бишкека.</span></span>
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:pl-8 mt-6 lg:mt-0">
              <p className="text-fluid-sm text-cream-300 leading-relaxed max-w-md">
                Один — в самом центре, другой — в спальном районе.
                Оба с одной кухней, одинаковым уютом и кабинками.
                Открыты семь дней в неделю.
              </p>
            </div>
          </div>
        </div>

        <div className="grid-12 gap-y-8 lg:gap-y-0 items-stretch">
          {/* Карта */}
          <div className="col-span-12 lg:col-span-7">
            <div className="loc-map relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[6/5] overflow-hidden bg-ink-950">
              <StylizedMap active={active} onPick={setActive} />
            </div>
          </div>

          {/* Карточки филиалов */}
          <div className="col-span-12 lg:col-span-5 lg:pl-8 loc-cards space-y-4 sm:space-y-5">
            {BRANCHES.map((b) => {
              const isActive = b.id === active.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActive(b)}
                  data-cursor="hover"
                  className={`loc-card group block w-full text-left p-6 sm:p-7 transition-colors duration-500
                    ${isActive ? 'bg-ink-700 border border-gold-300/40' : 'bg-ink-900 border border-cream-100/10 hover:bg-ink-800'}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className={`eyebrow ${isActive ? 'text-gold-300' : 'text-cream-400'}`}>
                        Филиал · {b.id === 'gogolya' ? '01' : '02'}
                      </div>
                      <h3 className="mt-2 font-display italic text-fluid-2xl text-cream-50">
                        {b.title}
                      </h3>
                    </div>
                    <span className={`shrink-0 transition-transform duration-500 ${isActive ? 'translate-x-1 -translate-y-1 text-gold-300' : 'text-cream-500'}`}>
                      <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                        <path d="M10 22L22 10M22 10H12M22 10V20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
                      </svg>
                    </span>
                  </div>

                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div>
                      <dt className="text-[0.65rem] uppercase tracking-[0.22em] text-cream-500 mb-1">Адрес</dt>
                      <dd className="text-cream-100">{b.address}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.65rem] uppercase tracking-[0.22em] text-cream-500 mb-1">Часы</dt>
                      <dd className="text-cream-100 font-mono">{b.hours}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.65rem] uppercase tracking-[0.22em] text-cream-500 mb-1">Район</dt>
                      <dd className="text-cream-300">{b.district}</dd>
                    </div>
                    <div>
                      <dt className="text-[0.65rem] uppercase tracking-[0.22em] text-cream-500 mb-1">Тел.</dt>
                      <dd className="text-cream-100 font-mono text-xs">{b.phone}</dd>
                    </div>
                  </dl>

                  {isActive && (
                    <div className="mt-6 flex gap-3 text-xs">
                      <a
                        href={`tel:${b.phoneRaw}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream-100/8 hover:bg-cream-100 hover:text-ink-900 transition uppercase tracking-[0.18em]"
                      >
                        Позвонить
                      </a>
                      <a
                        href={`https://yandex.ru/maps/?text=${encodeURIComponent(b.address + ' Бишкек')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-300 text-ink-900 hover:bg-cream-50 transition uppercase tracking-[0.18em]"
                      >
                        Маршрут →
                      </a>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rule" />
    </section>
  );
}

function StylizedMap({ active, onPick }: { active: Branch; onPick: (b: Branch) => void }) {
  const pins = [
    { branch: BRANCHES[0], x: 38, y: 42 },
    { branch: BRANCHES[1], x: 68, y: 70 },
  ];

  return (
    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="mapBg" cx="50%" cy="40%" r="80%">
          <stop offset="0%" stopColor="#1F1A14" />
          <stop offset="100%" stopColor="#070605" />
        </radialGradient>
        <pattern id="dots" width="2" height="2" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.16" fill="#C9A961" opacity="0.13" />
        </pattern>
        <filter id="glow">
          <feGaussianBlur stdDeviation="0.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="100" height="100" fill="url(#mapBg)" />
      <rect width="100" height="100" fill="url(#dots)" />

      {/* Стилизованные «улицы» */}
      <g stroke="#C9A961" strokeOpacity="0.18" strokeWidth="0.18" fill="none">
        <path d="M 0 30 Q 30 35 50 32 T 100 28" />
        <path d="M 0 55 Q 25 50 55 58 T 100 52" />
        <path d="M 0 75 Q 30 78 60 72 T 100 80" />
        <path d="M 20 0 Q 22 30 35 50 T 30 100" />
        <path d="M 50 0 Q 55 30 48 60 T 55 100" />
        <path d="M 80 0 Q 78 30 85 55 T 80 100" />
      </g>

      {/* Парки/блоки */}
      <g fill="#C9A961" opacity="0.05">
        <rect x="10" y="38" width="14" height="10" />
        <rect x="58" y="20" width="10" height="14" />
        <rect x="72" y="48" width="16" height="12" />
        <rect x="22" y="68" width="12" height="10" />
      </g>

      {/* Соединительная пунктирная линия */}
      <path
        d={`M ${pins[0].x} ${pins[0].y} Q ${(pins[0].x + pins[1].x) / 2} ${pins[0].y - 5} ${pins[1].x} ${pins[1].y}`}
        stroke="#C9A961"
        strokeWidth="0.3"
        strokeDasharray="0.8 0.8"
        fill="none"
        opacity="0.7"
      />

      {/* Маркеры */}
      {pins.map((p) => {
        const isActive = p.branch.id === active.id;
        return (
          <g key={p.branch.id} transform={`translate(${p.x} ${p.y})`} style={{ cursor: 'pointer' }} onClick={() => onPick(p.branch)}>
            {isActive && (
              <>
                <circle r="6" fill="#C9A961" opacity="0.18">
                  <animate attributeName="r" from="3" to="8" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.45" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle r="3.5" fill="#C9A961" opacity="0.3" />
              </>
            )}
            <circle r={isActive ? 1.6 : 1.2} fill={isActive ? '#FAF6EC' : '#C9A961'} stroke={isActive ? '#C9A961' : 'none'} strokeWidth="0.6" filter="url(#glow)" />
            <text y="-3" textAnchor="middle" fontSize="2.2" fontFamily="Manrope" fontWeight="500" fill={isActive ? '#FAF6EC' : '#C9A961'} opacity="0.95">
              {p.branch.title}
            </text>
          </g>
        );
      })}

      <text x="5" y="95" fontSize="2" fontFamily="Manrope" letterSpacing="0.5" fill="#EDE6D6" opacity="0.4">
        BISHKEK · KG
      </text>
      <text x="95" y="6" fontSize="1.8" textAnchor="end" fontFamily="Manrope" letterSpacing="0.4" fill="#EDE6D6" opacity="0.3">
        N 42°52′ · E 74°36′
      </text>
    </svg>
  );
}
