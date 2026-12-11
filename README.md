# QAMQOR — мобильный лендинг кузовной мастерской (Астана)

Mobile-first SPA-хаб для ссылки в био Instagram / TikTok. Основная конверсия —
переход в WhatsApp с готовым сообщением и открытие маршрута в 2ГИС.

## Стек

React 19 + Vite 8 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`) + Lucide.
Без тяжёлых UI-библиотек и лишних зависимостей.

## Запуск

```bash
npm install
npm run dev      # dev-сервер
npm run build    # tsc -b && vite build → dist/
npm run preview  # посмотреть production-сборку
```

## Структура

```
src/
  config/siteData.ts        ← ВСЕ тексты, контакты, ссылки, услуги, кейсы, аналитика
  components/
    Header.tsx              логотип + быстрый WhatsApp
    Hero.tsx                заголовок и бейджи доверия
    ServiceCard.tsx         карточка услуги
    ServicesSection.tsx     сетка услуг
    ServiceSheet.tsx        шторка с технологией и диплинком
    BeforeAfterSection.tsx  тач-слайдер «До / После» + переключатель кейсов
    EstimateSteps.tsx       памятка «расчёт за 10 минут»
    StandardsSection.tsx    стандарты работы
    Footer.tsx              адрес, часы, 2ГИС / Карты / соцсети
    StickyBar.tsx           нижняя панель с CTA и «Маршрут»
    Logo.tsx                SVG-плейсхолдер логотипа
    Icon.tsx                реестр иконок по ключам из siteData
    BrandIcon.tsx           WhatsApp / Instagram / TikTok глифы
    SectionTitle.tsx        общий заголовок секции
  utils/
    deeplinks.ts            сборка https://wa.me/...?text=...
    utm.ts                  перехват и проброс UTM
    analytics.ts            trackEvent (Meta / TikTok пиксели)
  index.css                 дизайн-токены Tailwind v4 и базовые стили
public/images/*.svg         заглушки «До/После» (плоский вектор)
```

## Что заменить перед запуском

1. **Адрес и график** — `location.address`, `location.hours` в `siteData.ts`.
2. **Фото работ** — положи реальные снимки в `public/images/` и обнови пути
   `beforeAfter.items[].before/after` и подпись `beforeAfter.placeholderNote`.
3. **Логотип** — при желании замени содержимое `components/Logo.tsx`
   на фирменный SVG.
4. **Яндекс.Карты** — замени `links.yandexMaps` на точную ссылку из карточки.
5. **Аналитика** — вставь базовый код Meta/TikTok пикселя в `index.html`,
   подставь ID в `analytics` и выставь `enabled: true`.

Все диплинки WhatsApp строятся из `whatsapp.phone` и текста услуги:
`buildWhatsAppUrl(service.message)`. UTM-метки из адреса сохраняются в
`sessionStorage` и добавляются во внешние ссылки.

## Адаптив

- 360–480 px: полноэкранная верстка, удобные зоны нажатия от 42–48 px,
  учитывается `safe-area-inset-bottom` для iPhone.
- От 640 px: контент центрируется в «рамке телефона» `max-w-[480px]` на фоне
  `#0E1012`. Sticky-панель прилипает к низу, но останавливается перед футером.

## Масштабирование

- Для галереи с фильтрами по маркам используй поле `brand` в
  `beforeAfter.items` как ключ.
- Для интерактивного выбора повреждённых деталей добавь новый массив в
  `siteData.ts` и отдельный компонент — данные уже изолированы от UI.
