import { useEffect, useState } from 'react';
import { RESTAURANT } from '../data/restaurant';

/**
 * Sticky CTA-бар внизу экрана только для мобилки. Появляется после
 * скролла за hero. Три действия: позвонить, WhatsApp, бронь.
 */
export function MobileCTA({ onReserve }: { onReserve: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[60] sm:hidden pointer-events-none
                  transition-transform duration-500 ${visible ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <div className="px-3 pb-[max(env(safe-area-inset-bottom),10px)] pt-3 pointer-events-auto">
        <div className="bg-ink-950/95 backdrop-blur-md border border-cream-100/10 rounded-2xl shadow-2xl shadow-ink-950/40 flex gap-1.5 p-1.5">
          <a
            href={`tel:${RESTAURANT.phoneRaw}`}
            aria-label="Позвонить"
            className="w-12 shrink-0 flex items-center justify-center py-3 rounded-xl bg-cream-100/8 text-cream-100 active:scale-95 transition"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
            </svg>
          </a>
          <a
            href={RESTAURANT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="w-12 shrink-0 flex items-center justify-center py-3 rounded-xl bg-[#25D366] text-white active:scale-95 transition"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.7 13.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.4-.1-.6.1s-.7.9-.9 1.1c-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.8-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.5.1-.1.3-.3.4-.5l.3-.4c.1-.2.1-.3 0-.4 0-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.2-.9.9-.9 2.2 0 1.3.9 2.6 1 2.7.1.2 1.8 2.8 4.5 3.9 2.2.9 2.6.7 3.1.7.5 0 1.7-.7 1.9-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 1C6 1 1 6 1 12c0 2 .5 4 1.5 5.7L1 23l5.5-1.4c1.6.9 3.5 1.4 5.4 1.4 6.1 0 11.1-5 11.1-11C23.1 6 18.1 1 12 1z" />
            </svg>
          </a>
          <button
            onClick={onReserve}
            className="flex-1 flex items-center justify-center py-3 rounded-xl bg-gold-300 text-ink-900 active:scale-95 transition font-medium text-[0.75rem] tracking-[0.16em] uppercase whitespace-nowrap"
          >
            Забронировать
          </button>
        </div>
      </div>
    </div>
  );
}
