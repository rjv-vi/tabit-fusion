# Tabit Fusion — демо-сайт

Премиум-сайт для кафе-ресторана Tabit Fusion (Бишкек). Tutorial-grade
демо для презентации клиенту, рассчитан в первую очередь на мобильное
использование.

**Live:** `https://rjv-vi.github.io/tabit-fusion/` (после деплоя)

## Что внутри

- **Vite 8 + React 19 + TypeScript** — современный стек
- **Tailwind CSS** с кастомной дизайн-системой (Day/Night палитры)
- **GSAP + ScrollTrigger** — кинематографичные scroll-анимации
- **Lenis** — smooth scroll на десктопе (нативный на мобиле)
- **Framer Motion** — fluid micro-animations
- Кастомный двойной курсор + magnetic-кнопки на десктопе
- Preloader с прогрессом и плавным открытием
- Sticky CTA bar (звонок / WhatsApp / бронь) на мобильном
- Адаптив с fluid-типографикой clamp()
- SEO, OG-теги, фавикон, theme-color
- Reduce-motion respect

## Секции

1. **Hero** — крупная типографика, parallax-коллаж, mini-stats
2. **About** — manifest-текст с word-by-word reveal на скролле
3. **Menu** — фильтруемая сетка из 17 блюд по категориям
4. **Бизнес-ланч** — sticky фото + 3 комбо с ценами
5. **Филиалы** — кастомная стилизованная SVG-карта Бишкека
6. **Атмосфера** — masonry-галерея с lightbox и фильтрами
7. **Отзывы** — автокарусель отзывов
8. **Footer** — соцсети, контакты, навигация
9. **Модал бронирования** — выбор филиала/даты/зоны → WhatsApp

## Локальный запуск

```bash
cd site
npm install
npm run dev      # http://localhost:5173
```

## Билд

```bash
npm run build    # → site/dist
npm run preview  # превью прод-сборки
```

## Деплой

GitHub Pages настроен через GitHub Actions (`.github/workflows/deploy.yml`).
Любой push в `main` автоматически билдит и публикует. Base-path в
`vite.config.ts` соответствует имени репозитория.

## Контент

Все тексты и данные собраны в `site/src/data/restaurant.ts` —
клиент может править без касания компонентов.

Фото на демо — стоковые с Unsplash (имеют прямой CDN). На прод-версии
заменяются на реальные фотографии заведения.

---

Сделано как пример уровня «топовой студии» для пресейла.
