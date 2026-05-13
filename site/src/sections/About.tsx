import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const ABOUT_IMG = 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1600&q=85&auto=format&fit=crop';

const FACTS = [
  { num: '01', title: 'Кабинки', desc: 'Приватные пространства для семьи и компаний на 6–12 человек.' },
  { num: '02', title: 'Детская зона', desc: 'Игровая под присмотром — родители ужинают спокойно.' },
  { num: '03', title: 'Живая музыка', desc: 'Локальные исполнители: пятница, суббота, воскресенье.' },
  { num: '04', title: 'Халяль', desc: 'Сертифицированное меню, без алкоголя, для семей.' },
];

export function About() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-eyebrow', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'expo.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.about-eyebrow', start: 'top 92%', once: true },
      });

      gsap.fromTo(
        '.about-line',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          immediateRender: false,
          scrollTrigger: { trigger: '.about-headline', start: 'top 92%', once: true },
        }
      );

      gsap.from('.about-img', {
        scale: 1.1,
        opacity: 0,
        duration: 1.4,
        ease: 'expo.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.about-img', start: 'top 92%', once: true },
      });

      gsap.from('.fact-row', {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.1,
        immediateRender: false,
        scrollTrigger: { trigger: '.facts', start: 'top 92%', once: true },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative bg-ink-900 text-cream-100 overflow-hidden"
    >
      <div className="rule" />

      <div className="container-x py-20 sm:py-28 lg:py-36">
        <div className="grid-12 gap-y-12 lg:gap-y-0 items-end mb-14 lg:mb-20">
          <div className="col-span-12 lg:col-span-7">
            <div className="about-eyebrow flex items-center gap-3">
              <span className="section-index">/01 — концепция</span>
              <span className="rule-gold flex-1 max-w-[120px] hidden sm:block" />
            </div>

            <h2 className="about-headline mt-6 lg:mt-10 h-display text-fluid-3xl sm:text-fluid-4xl text-cream-50 max-w-[15ch]">
              <span className="block overflow-hidden"><span className="about-line block">Восток</span></span>
              <span className="block overflow-hidden italic font-serif text-gold-300"><span className="about-line block">встречает мир —</span></span>
              <span className="block overflow-hidden"><span className="about-line block">мы готовим</span></span>
              <span className="block overflow-hidden italic font-serif text-cream-100"><span className="about-line block">с любовью.</span></span>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-8">
            <p className="text-fluid-base text-cream-200 leading-relaxed max-w-md">
              Мы открылись в 2020-м с простой идеей: накрыть стол так, как
              принято в кыргызском доме — щедро, тепло, для всех. К традиционным
              блюдам добавили японское, тайское, итальянское — и получили свой
              fusion. Каждое блюдо — авторская версия классики.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <Stat n="31.4K" l="подписчиков" />
              <Stat n="636" l="постов" />
              <Stat n="2" l="филиала" />
              <Stat n="5.0" l="рейтинг" gold />
            </div>
          </div>
        </div>

        <div className="grid-12 gap-y-10 lg:gap-y-16">
          {/* Фото слева */}
          <div className="col-span-12 lg:col-span-5">
            <div className="about-img relative aspect-[4/5] overflow-hidden">
              <img src={ABOUT_IMG} alt="Бар Tabit Fusion" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-cream-100">
                <div className="eyebrow">Бар · Гоголя</div>
                <div className="font-display italic text-fluid-lg">2020</div>
              </div>
            </div>
          </div>

          {/* Список фактов */}
          <div className="col-span-12 lg:col-span-7 lg:pl-12">
            <div className="facts">
              {FACTS.map((f, i) => (
                <div key={f.num} className={`fact-row grid grid-cols-12 gap-4 sm:gap-6 py-6 sm:py-8 ${i === 0 ? 'border-t' : ''} border-b border-cream-100/10`}>
                  <div className="col-span-2 section-index pt-1.5">{f.num}</div>
                  <div className="col-span-10 sm:col-span-4">
                    <h3 className="font-display text-fluid-xl text-cream-50">{f.title}</h3>
                  </div>
                  <div className="col-span-12 sm:col-span-6 text-fluid-sm text-cream-300 leading-relaxed pt-1">
                    {f.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="rule" />
    </section>
  );
}

function Stat({ n, l, gold }: { n: string; l: string; gold?: boolean }) {
  return (
    <div>
      <div className={`font-display italic text-fluid-xl ${gold ? 'text-gold-300' : 'text-cream-50'}`}>{n}</div>
      <div className="text-[0.7rem] uppercase tracking-[0.22em] text-cream-500 mt-1">{l}</div>
    </div>
  );
}
