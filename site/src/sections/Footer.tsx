import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { BRANCHES, RESTAURANT } from '../data/restaurant';
import { Logo } from '../components/Logo';

export function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const bigRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(bigRef.current?.querySelectorAll('.f-word') ?? [], {
        yPercent: 100,
        opacity: 0,
        duration: 1,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: bigRef.current,
          start: 'top 80%',
        },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={rootRef}
      data-mode="night"
      className="relative bg-night-950 text-cream-100 pt-24 pb-32 sm:pb-12 overflow-hidden grain"
    >
      <div className="container-x relative">
        {/* Огромный CTA */}
        <div ref={bigRef} className="overflow-hidden mb-16 sm:mb-24">
          <h2 className="h-display text-fluid-5xl leading-[0.9] flex flex-wrap gap-x-4">
            {['Ждём', 'вас', 'в', 'Tabit.'].map((w, i) => (
              <span key={i} className="overflow-hidden inline-block">
                <span className={`f-word inline-block ${i === 3 ? 'italic font-serif text-gradient-brand' : ''}`}>
                  {w}
                </span>
              </span>
            ))}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16">
          {/* Brand */}
          <div className="md:col-span-4">
            <Logo size={72} inner="#15100B" text="#F5EFE6" />
            <p className="mt-6 text-sm text-cream-100/70 max-w-xs leading-relaxed">
              {RESTAURANT.description}
            </p>

            <div className="mt-8 flex gap-3">
              <Social href={RESTAURANT.instagram} label="Instagram" icon={<IgIcon />} />
              <Social href={RESTAURANT.threads} label="Threads" icon={<ThIcon />} />
              <Social href={RESTAURANT.taplink} label="Taplink" icon={<LinkIcon />} />
              <Social href={RESTAURANT.whatsapp} label="WhatsApp" icon={<WaIcon />} />
            </div>
          </div>

          {/* Branches */}
          <div className="md:col-span-5 grid grid-cols-2 gap-6 sm:gap-8">
            {BRANCHES.map((b) => (
              <div key={b.id}>
                <div className="eyebrow text-brand-gold mb-3">{b.title}</div>
                <div className="space-y-1.5 text-sm text-cream-100/85">
                  <div>{b.address}</div>
                  <div className="text-cream-100/60">{b.district}</div>
                  <div className="pt-2 text-cream-100/60">{b.hours}</div>
                  <a
                    href={`tel:${b.phoneRaw}`}
                    data-cursor="hover"
                    className="block text-cream-100 hover:text-brand-gold transition link-underline w-fit"
                  >
                    {b.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <div className="eyebrow text-brand-gold mb-4">Меню сайта</div>
            <ul className="space-y-2 text-sm">
              {[
                ['#about', 'О заведении'],
                ['#menu', 'Меню Fusion'],
                ['#lunch', 'Бизнес-ланч'],
                ['#locations', 'Филиалы'],
                ['#gallery', 'Атмосфера'],
                ['#reviews', 'Отзывы'],
              ].map(([h, l]) => (
                <li key={h}>
                  <a href={h} data-cursor="hover" className="text-cream-100/80 hover:text-brand-gold transition link-underline">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream-100/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream-100/50">
          <div>© {new Date().getFullYear()} Tabit Fusion · Бишкек, Кыргызстан</div>
          <div>
            Демо-сайт ·{' '}
            <span className="text-cream-100/70">сделано с любовью к деталям</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-cursor="hover"
      className="w-10 h-10 rounded-full border border-cream-100/15 hover:border-brand-gold hover:bg-brand-gold hover:text-night-900 transition flex items-center justify-center"
    >
      {icon}
    </a>
  );
}

const IgIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
  </svg>
);
const ThIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.5 11.7c-.1-.06-.2-.11-.3-.16-.18-3.27-2.05-5.14-5.18-5.16-2.55 0-4.06.94-4.96 2.5l1.71.9c.7-1.21 1.78-1.46 3.26-1.46 1.88.01 2.78.79 3.06 2.27a9 9 0 00-2.5-.3c-3.07.18-5.05 1.96-4.91 4.43.07 1.25.7 2.34 1.74 3.02.88.58 2 .86 3.18.8 1.56-.09 2.79-.68 3.65-1.78.62-.78 1-1.78 1.18-3.01.6.36 1.05.84 1.3 1.41.43.99.46 2.6-.86 3.92-1.15 1.15-2.54 1.65-4.62 1.66-2.31-.02-4.06-.76-5.21-2.21-1.08-1.36-1.63-3.32-1.66-5.81.02-2.5.58-4.46 1.66-5.82 1.16-1.45 2.91-2.19 5.21-2.21 2.32.02 4.1.77 5.29 2.22.59.7 1.03 1.6 1.32 2.65l1.83-.49c-.36-1.29-.92-2.4-1.69-3.31C18.06 4.05 15.81 3.04 13 3.02h-.01c-2.8.02-4.99 1.03-6.51 3.01C5.13 7.83 4.43 10.34 4.4 13.5v.01c.03 3.16.74 5.66 2.11 7.46 1.52 1.97 3.71 2.98 6.51 3 2.48-.02 4.23-.67 5.67-2.11 1.88-1.88 1.83-4.24 1.2-5.68-.45-1.04-1.27-1.88-2.39-2.48zm-4.74 3.7c-1.16.06-2.37-.45-2.43-1.58-.04-.84.6-1.78 2.5-1.88h.18c1.06 0 2.04.15 2.95.43-.19 1.95-1.11 2.96-3.2 3.03z" />
  </svg>
);
const LinkIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1-1" />
  </svg>
);
const WaIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16.7 13.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.4-.1-.6.1s-.7.9-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.5.1-.1.3-.3.4-.5l.3-.4c.1-.2.1-.3 0-.4 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2 0 1.3.9 2.6 1 2.7.1.2 1.8 2.8 4.5 3.9 2.2.9 2.6.7 3.1.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 1C6 1 1 6 1 12c0 2 .5 4 1.5 5.7L1 23l5.5-1.4c1.6.9 3.5 1.4 5.4 1.4 6.1 0 11.1-5 11.1-11C23.1 6 18.1 1 12 1z" />
  </svg>
);
