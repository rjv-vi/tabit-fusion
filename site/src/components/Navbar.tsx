import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { LogoMark } from './Logo';
import { useMagnetic } from '../lib/cursor';
import { RESTAURANT } from '../data/restaurant';

const NAV_LINKS = [
  { href: '#about', label: 'О нас' },
  { href: '#menu', label: 'Меню' },
  { href: '#lunch', label: 'Бизнес-ланч' },
  { href: '#locations', label: 'Филиалы' },
  { href: '#gallery', label: 'Атмосфера' },
];

export function Navbar({ onReserve }: { onReserve: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const reserveRef = useMagnetic<HTMLButtonElement>(0.25);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, delay: 2.4, ease: 'expo.out' }
    );
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500
          ${scrolled ? 'bg-ink-900/85 backdrop-blur-xl border-b border-cream-100/8' : 'bg-transparent'}`}
      >
        <div className="container-x flex items-center justify-between h-16 sm:h-20">
          <a href="#top" data-cursor="hover" className="block">
            <LogoMark className="h-7 sm:h-8 w-auto" color="#EDE6D6" />
          </a>

          <div className="hidden lg:flex items-center gap-9 text-cream-100">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-cursor="hover"
                className="link-u text-[0.72rem] uppercase tracking-[0.22em] font-medium hover:text-gold-300 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              ref={reserveRef}
              onClick={onReserve}
              data-cursor="hover"
              className="hidden sm:inline-flex btn-gold text-[0.72rem] px-5 py-3"
            >
              Забронировать
            </button>
            <button
              aria-label="Открыть меню"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-cream-100"
            >
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-ink-950 transition-opacity duration-500 ${open ? 'opacity-98' : 'opacity-0'}`}
          onClick={() => setOpen(false)}
        />
        <div className={`relative h-full flex flex-col px-7 pt-24 pb-12 text-cream-100 transition-all duration-700 ${open ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0'}`}>
          <div className="eyebrow text-gold-300 mb-8">Меню</div>
          <nav className="flex-1 flex flex-col gap-5">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`block font-display italic text-fluid-3xl leading-none transition-all duration-700 ${
                  open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${0.1 + i * 0.07}s` }}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className={`flex flex-col gap-4 transition-all duration-700 ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '0.5s' }}>
            <button
              onClick={() => {
                setOpen(false);
                onReserve();
              }}
              className="btn-gold w-full justify-center"
            >
              Забронировать стол
            </button>
            <a
              href={RESTAURANT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm uppercase tracking-[0.22em] text-cream-400 hover:text-gold-300 transition"
            >
              WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
