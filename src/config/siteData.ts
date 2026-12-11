/**
 * ============================================================================
 * QAMQOR — ЕДИНЫЙ ИСТОЧНИК ПРАВДЫ (Single Source of Truth)
 * ============================================================================
 * Здесь лежат ВСЕ тексты, контакты, ссылки, услуги, кейсы «До/После»,
 * ID аналитики и служебные подписи. Компоненты не содержат «жёстко»
 * зашитого контента — меняй данные здесь, интерфейс обновится сам.
 *
 * Чтобы добавить галерею с фильтрами по маркам, дополни поле `brand`
 * в `beforeAfter.items` и используй его как ключ фильтра.
 * ============================================================================
 */

/** Ключи иконок, которые поддерживает components/Icon.tsx. */
export type IconName =
  | 'spray'
  | 'car'
  | 'hammer'
  | 'sparkles'
  | 'wrench'
  | 'gauge'
  | 'palette'
  | 'creditCard'
  | 'camera'
  | 'scan'
  | 'message'
  | 'shield'
  | 'mapPin'
  | 'route'
  | 'clock'
  | 'check'
  | 'whatsapp'
  | 'instagram'
  | 'tiktok';

/** Бренд и общая идентификация. */
export const brand = {
  name: 'QAMQOR',
  tagline: 'Кузовной ремонт',
  city: 'Астана',
  categoryLabel: 'Кузовной цех · Астана',
} as const;

/** Служебные подписи интерфейса. */
export const ui = {
  serviceCta: 'Узнать стоимость в WhatsApp',
  stickyCta: 'Рассчитать по фото в WhatsApp',
  routeCta: 'Маршрут',
  before: 'ДО',
  after: 'ПОСЛЕ',
  close: 'Закрыть',
  compareAria: 'Сравнение фото: до и после ремонта',
  dragHint: 'Проведите по фото, чтобы увидеть разницу',
} as const;

/** SEO (дублируется в index.html при изменении). */
export const seo = {
  title: 'QAMQOR — кузовной ремонт в Астане',
  description:
    'Бережный кузовной ремонт и покраска в Астане: рихтовка, PDR, полировка и ремонт бамперов. Расчёт стоимости по фото в WhatsApp.',
} as const;

/** WhatsApp: номер, отображение и все шаблоны сообщений. */
export const whatsapp = {
  phone: '77015118302',
  display: '+7 701 511 83 02',
  /** Точная ссылка, выданная заказчиком. Используется в основной CTA. */
  estimateUrl:
    'https://wa.me/77015118302?text=Здравствуйте!%20Хочу%20рассчитать%20стоимость%20ремонта%20по%20фото',
  defaultMessage: 'Здравствуйте! Хочу рассчитать стоимость ремонта по фото',
  routeMessage: 'Здравствуйте! Подскажите, как проехать к вам в цех?',
} as const;

/** Все внешние ссылки. */
export const links = {
  twoGis: 'https://go.2gis.com/8IZv6',
  /** TODO: заменить на точную ссылку из карточки организации в Яндекс.Картах. */
  yandexMaps: 'https://yandex.kz/maps/?text=QAMQOR%20кузовной%20ремонт%20Астана',
  instagram: 'https://www.instagram.com/qamqor.kuzov/',
  tiktok: 'https://www.tiktok.com/@qamqor.kuzov',
} as const;

export const socials = {
  instagram: { handle: '@qamqor.kuzov', url: links.instagram, icon: 'instagram' as IconName },
  tiktok: { handle: '@qamqor.kuzov', url: links.tiktok, icon: 'tiktok' as IconName },
} as const;

/** Hero-блок. Заголовок разбит на части, чтобы акцент можно было подсветить. */
export const hero = {
  title: {
    lead: 'Бережный',
    accent: 'кузовной ремонт',
    tail: 'и покраска в Астане',
  },
  subtitle:
    'Восстановление геометрии, удаление вмятин без покраски и окраска в камере — с гарантией на результат.',
  badges: [
    { id: 'thickness', label: 'Под толщиномер', icon: 'gauge' as IconName },
    { id: 'color', label: 'Подбор цвета 100%', icon: 'palette' as IconName },
    { id: 'installments', label: 'Kaspi Red / Рассрочка', icon: 'creditCard' as IconName },
  ],
} as const;

/** Тип карточки услуги. */
export interface Service {
  id: string;
  icon: IconName;
  title: string;
  short: string;
  /** 2–3 пункта в шторке с описанием технологии. */
  details: readonly string[];
  priceFrom?: string;
  /** Готовый текст для диплинка в WhatsApp. */
  message: string;
}

/** Услуги masterской. Клик по карточке открывает шторку с деталями. */
export const services: readonly Service[] = [
  {
    id: 'painting',
    icon: 'spray',
    title: 'Покраска деталей и кузова',
    short: 'Полная и локальная окраска',
    details: [
      'Компьютерный подбор цвета по OEM-коду и образцу кузова',
      'Окраска в профессиональной покрасочной камере',
      'Контроль толщины ЛКП и гарантия на покрытие',
    ],
    priceFrom: 'от 25 000 ₸',
    message:
      'Здравствуйте! Интересует покраска деталей и кузова (полная или локальная). Подскажите, пожалуйста, стоимость и сроки — могу отправить фото.',
  },
  {
    id: 'straightening',
    icon: 'car',
    title: 'Рихтовка и геометрия',
    short: 'Восстановление формы кузова',
    details: [
      'Проверка геометрии кузова по контрольным точкам',
      'Рихтовка на стапеле без нарушения заводских зазоров',
      'Восстановление шаблонов крепления деталей',
    ],
    priceFrom: 'от 20 000 ₸',
    message:
      'Здравствуйте! Нужна рихтовка и восстановление геометрии кузова. Подскажите стоимость и сроки по фото повреждения.',
  },
  {
    id: 'pdr',
    icon: 'hammer',
    title: 'Удаление вмятин PDR',
    short: 'Без покраски и шпатлёвки',
    details: [
      'Выдавливание вмятин со внутренней стороны панели',
      'Сохраняется родное ЛКП и заводская толщина',
      'Большинство работ занимает 1–2 дня',
    ],
    priceFrom: 'от 8 000 ₸',
    message:
      'Здравствуйте! Хочу удалить вмятину без покраски (PDR). Сколько будет стоить и сколько займёт работа? Сейчас отправлю фото.',
  },
  {
    id: 'polishing',
    icon: 'sparkles',
    title: 'Полировка кузова и оптики',
    short: 'Блеск и прозрачность фар',
    details: [
      'Многоступенчатая полировка ЛКП абразивами разной зернистости',
      'Восстановление оптики: убираем микровыцветы и мелкие царапины',
      'Финальная защита воском или составом с керамикой',
    ],
    priceFrom: 'от 12 000 ₸',
    message:
      'Здравствуйте! Интересует полировка кузова и/или оптики. Подскажите цену и сроки, по фото сможете оценить?',
  },
  {
    id: 'bumper',
    icon: 'wrench',
    title: 'Ремонт и пайка бамперов',
    short: 'Трещины, сколы, деформация',
    details: [
      'Пайка пластика с последующим армированием шва',
      'Восстановление формы и посадочных мест бампера',
      'Окраска в цвет кузова с подбором оттенка',
    ],
    priceFrom: 'от 10 000 ₸',
    message:
      'Здравствуйте! Нужно восстановить бампер (трещина/сколы/деформация). Подскажите стоимость ремонта и покраски по фото.',
  },
] as const;

/** Кейсы «До / После». Замени пути на реальные фото. */
export const beforeAfter = {
  placeholderNote: 'Замените на реальное фото в siteData.ts',
  items: [
    {
      id: 'fender',
      label: '01',
      shortTitle: 'Крыло',
      title: 'Ремонт заднего крыла',
      car: 'Toyota Camry',
      brand: 'Toyota',
      duration: '2 дня',
      warranty: 'Гарантия на ЛКП',
      before: '/images/before-01.svg',
      after: '/images/after-01.svg',
    },
    {
      id: 'bumper',
      label: '02',
      shortTitle: 'Бампер',
      title: 'Пайка и окраска бампера',
      car: 'Hyundai Tucson',
      brand: 'Hyundai',
      duration: '3 дня',
      warranty: 'Гарантия на ЛКП',
      before: '/images/before-02.svg',
      after: '/images/after-02.svg',
    },
    {
      id: 'door',
      label: '03',
      shortTitle: 'Дверь',
      title: 'PDR и локальная окраска двери',
      car: 'Kia K5',
      brand: 'Kia',
      duration: '1 день',
      warranty: 'Гарантия на ЛКП',
      before: '/images/before-03.svg',
      after: '/images/after-03.svg',
    },
  ],
} as const;

/** Памятка «Как получить точный расчёт за 10 минут». */
export const estimate = {
  title: 'Как получить точный расчёт за 10 минут',
  subtitle: 'Без осмотра и лишних вопросов — отправьте фото, мы посчитаем смету.',
  steps: [
    {
      id: 'photos',
      icon: 'camera' as IconName,
      title: 'Сделайте 2–3 фото',
      description: 'Повреждение при дневном свете: общий план авто и крупный план дефекта.',
    },
    {
      id: 'send',
      icon: 'scan' as IconName,
      title: 'Отправьте в WhatsApp',
      description: 'Приложите фото и напишите марку, год авто и ваш район в Астане.',
    },
    {
      id: 'quote',
      icon: 'message' as IconName,
      title: 'Получите смету',
      description: 'Предварительная стоимость и сроки — без навязанных доплат и сюрпризов.',
    },
  ],
} as const;

/** Блок стандартов работы. */
export const standards = {
  title: 'Почему выбирают Qamqor',
  subtitle: 'Четыре вещи, которые отличают настоящий кузовной цех.',
  items: [
    {
      id: 'booth',
      icon: 'spray' as IconName,
      title: 'Покрасочная камера',
      description: 'Профессиональная камера с фильтрацией и соблюдением режима сушки.',
    },
    {
      id: 'color',
      icon: 'palette' as IconName,
      title: 'Компьютерный подбор',
      description: 'Подбор краски по базе производителя и контроль оттенка на образце.',
    },
    {
      id: 'report',
      icon: 'check' as IconName,
      title: 'Фотоотчёт в WhatsApp',
      description: 'Фото каждого этапа — вы видите прогресс, даже не приезжая в цех.',
    },
    {
      id: 'warranty',
      icon: 'shield' as IconName,
      title: 'Официальная гарантия',
      description: 'Гарантия на окраску и работы зафиксирована документально.',
    },
  ],
} as const;

/** Локация, часы работы и кнопки навигации в футере. */
export const location = {
  address: 'г. Астана, ул. [Укажите точный адрес цеха]',
  hours: '09:00 – 21:00 · Без выходных',
  note: 'Замените адрес и график на актуальные данные в siteData.ts',
  links: [
    { id: '2gis', label: '2ГИС', icon: 'mapPin' as IconName, url: links.twoGis },
    { id: 'yandex', label: 'Яндекс.Карты', icon: 'route' as IconName, url: links.yandexMaps },
    { id: 'instagram', label: socials.instagram.handle, icon: socials.instagram.icon, url: links.instagram },
    { id: 'tiktok', label: socials.tiktok.handle, icon: socials.tiktok.icon, url: links.tiktok },
  ],
} as const;

/**
 * Аналитика. ID — плейсхолдеры. Когда подключите пиксели:
 * 1) вставьте базовый код в index.html;
 * 2) замените ID ниже и выставьте enabled: true.
 * Событие trackEvent() уже вызывается из ключевых точек интерфейса.
 */
export const analytics = {
  enabled: false,
  metaPixelId: 'YOUR_META_PIXEL_ID',
  tiktokPixelId: 'YOUR_TIKTOK_PIXEL_ID',
  events: {
    whatsappClick: 'whatsapp_click',
    routeClick: 'route_click',
    serviceOpen: 'service_open',
    caseChange: 'case_change',
  },
} as const;
