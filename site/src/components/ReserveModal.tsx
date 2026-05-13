import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BRANCHES } from '../data/restaurant';

type Zone = 'hall' | 'booth' | 'kids' | 'terrace';

const ZONES: { id: Zone; label: string; desc: string }[] = [
  { id: 'hall', label: 'Основной зал', desc: 'Просторно, музыка' },
  { id: 'booth', label: 'Кабинка', desc: 'Приватно, тихо' },
  { id: 'kids', label: 'Рядом с детской', desc: 'Для семей с детьми' },
  { id: 'terrace', label: 'Терраса', desc: 'Сезонно' },
];

const TIMES = ['11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function ReserveModal({ open, onClose }: Props) {
  const [branch, setBranch] = useState(BRANCHES[0].id);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [zone, setZone] = useState<Zone>('booth');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open, onClose]);

  // Завтра как дефолтная дата
  useEffect(() => {
    if (!date) {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      setDate(d.toISOString().slice(0, 10));
    }
  }, [date]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const b = BRANCHES.find((x) => x.id === branch)!;
    const z = ZONES.find((x) => x.id === zone)!;
    const msg = `Здравствуйте! Хочу забронировать стол в Tabit Fusion.

▸ Филиал: ${b.title} (${b.address})
▸ Дата: ${date}
▸ Время: ${time}
▸ Зона: ${z.label}
▸ Гостей: ${guests}
▸ Имя: ${name || '—'}
▸ Телефон: ${phone || '—'}
${comment ? `▸ Комментарий: ${comment}` : ''}`;
    const url = `https://wa.me/996552000000?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[90] bg-night-900/85 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <div className="fixed inset-0 z-[91] overflow-y-auto p-4 sm:p-8 flex items-start sm:items-center justify-center pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Бронирование столика"
              initial={{ y: 30, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl bg-cream-100 rounded-2xl overflow-hidden pointer-events-auto shadow-2xl"
            >
              <button
                onClick={onClose}
                aria-label="Закрыть"
                className="absolute top-5 right-5 w-9 h-9 rounded-full border border-ink-900/15 hover:bg-ink-900 hover:text-cream-100 transition flex items-center justify-center"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>

              <div className="px-6 sm:px-10 pt-10 pb-8 bg-gradient-to-br from-cream-100 to-cream-50">
                <div className="eyebrow text-brand-bordo">Бронирование</div>
                <h3 className="mt-3 h-display text-fluid-2xl text-ink-900">
                  Забронируем
                  <br />
                  <span className="italic font-serif text-gradient-brand">ваш стол</span>
                </h3>
              </div>

              <form onSubmit={submit} className="px-6 sm:px-10 pb-8 sm:pb-10 space-y-6">
                {/* Филиал */}
                <Group label="Филиал">
                  <div className="grid grid-cols-2 gap-2">
                    {BRANCHES.map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setBranch(b.id)}
                        className={`p-3 rounded-xl border text-left transition
                          ${branch === b.id
                            ? 'border-ink-900 bg-ink-900 text-cream-100'
                            : 'border-ink-900/15 hover:border-ink-900/40'}`}
                      >
                        <div className="text-sm font-medium">{b.title}</div>
                        <div className={`text-xs mt-0.5 ${branch === b.id ? 'text-cream-100/70' : 'text-ink-700/70'}`}>
                          {b.address}
                        </div>
                      </button>
                    ))}
                  </div>
                </Group>

                {/* Дата + время + гостей */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <Group label="Дата">
                    <input
                      type="date"
                      required
                      value={date}
                      min={new Date().toISOString().slice(0, 10)}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-ink-900/15 bg-cream-50 text-ink-900 focus:outline-none focus:border-ink-900 transition"
                    />
                  </Group>
                  <Group label="Время">
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-ink-900/15 bg-cream-50 text-ink-900 focus:outline-none focus:border-ink-900 transition appearance-none"
                    >
                      {TIMES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Group>
                  <Group label="Гостей">
                    <div className="flex items-center gap-1 h-11 px-2 rounded-xl border border-ink-900/15 bg-cream-50">
                      <button type="button" className="w-8 h-8 rounded-lg hover:bg-ink-900/5 text-lg" onClick={() => setGuests(Math.max(1, guests - 1))}>
                        −
                      </button>
                      <div className="flex-1 text-center tabular-nums">{guests}</div>
                      <button type="button" className="w-8 h-8 rounded-lg hover:bg-ink-900/5 text-lg" onClick={() => setGuests(Math.min(20, guests + 1))}>
                        +
                      </button>
                    </div>
                  </Group>
                </div>

                {/* Зона */}
                <Group label="Зона">
                  <div className="grid grid-cols-2 gap-2">
                    {ZONES.map((z) => (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setZone(z.id)}
                        className={`p-3 rounded-xl border text-left transition
                          ${zone === z.id
                            ? 'border-brand-bordo bg-brand-bordo/5'
                            : 'border-ink-900/15 hover:border-ink-900/40'}`}
                      >
                        <div className="text-sm font-medium text-ink-900">{z.label}</div>
                        <div className="text-xs mt-0.5 text-ink-700/70">{z.desc}</div>
                      </button>
                    ))}
                  </div>
                </Group>

                {/* Контакты */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Group label="Имя">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Как к вам обращаться"
                      className="w-full h-11 px-3 rounded-xl border border-ink-900/15 bg-cream-50 text-ink-900 placeholder-ink-700/40 focus:outline-none focus:border-ink-900 transition"
                    />
                  </Group>
                  <Group label="Телефон">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+996 ___ __ __ __"
                      className="w-full h-11 px-3 rounded-xl border border-ink-900/15 bg-cream-50 text-ink-900 placeholder-ink-700/40 focus:outline-none focus:border-ink-900 transition"
                    />
                  </Group>
                </div>

                <Group label="Комментарий (по желанию)">
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={2}
                    placeholder="День рождения, особые пожелания и т.д."
                    className="w-full px-3 py-2.5 rounded-xl border border-ink-900/15 bg-cream-50 text-ink-900 placeholder-ink-700/40 focus:outline-none focus:border-ink-900 transition resize-none"
                  />
                </Group>

                <button
                  type="submit"
                  className="w-full btn-primary py-4 text-xs"
                >
                  Отправить заявку в WhatsApp
                </button>

                <p className="text-xs text-ink-700/60 text-center leading-relaxed">
                  Заявка откроется в WhatsApp с готовым сообщением. Администратор
                  подтвердит бронь в ответном сообщении в течение нескольких минут.
                </p>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="eyebrow text-ink-700/70 mb-2">{label}</div>
      {children}
    </label>
  );
}
