import { createContext, useContext } from 'react'

/**
 * Interface texts in both languages. `en` is typed as `Dict`, so a missing or
 * misspelled key is a compile error rather than an empty spot on the page.
 */

export type Lang = 'ru' | 'en'
export const LANGS: Lang[] = ['ru', 'en']

const ruPlural = new Intl.PluralRules('ru-RU')
/** ruCount(5, ['ночь', 'ночи', 'ночей']) → "5 ночей" */
function ruCount(n: number, [one, few, many]: [string, string, string]) {
  const form = { one, few, many, other: few }[ruPlural.select(n) as 'one' | 'few' | 'many' | 'other']
  return `${n} ${form}`
}
const enCount = (n: number, one: string, other: string) => `${n} ${n === 1 ? one : other}`

const ru = {
  locale: 'ru-RU',
  meta: {
    title: 'Callipso Club — туры',
    description: 'Подборка туров от турагентства Callipso Club',
  },
  count: {
    nights: (n: number) => ruCount(n, ['ночь', 'ночи', 'ночей']),
    tours: (n: number) => ruCount(n, ['тур', 'тура', 'туров']),
    stars: (n: number) => `Отель ${ruCount(n, ['звезда', 'звезды', 'звёзд'])}`,
  },
  layout: {
    home: 'Callipso Club — на главную',
    shortlist: 'Подборка',
    shortlistAria: (tours: string) => `Моя подборка: ${tours}`,
    bar: (tours: string) => `В подборке: ${tours}`,
    open: 'Открыть →',
    switchTo: 'English version',
  },
  common: {
    retry: 'Повторить',
    from: 'от',
    offline: 'Проверьте интернет и попробуйте ещё раз.',
  },
  notFound: { title: 'Страница не найдена', back: 'К подборке туров' },
  catalog: {
    eyebrow: 'Подборка агентства',
    title: 'Куда поедем?',
    intro:
      'Цены указаны «от» и зависят от дат и числа туристов. Точную стоимость подтвердит менеджер Callipso Club.',
    allCountries: 'Все страны',
    country: 'Страна',
    sort: 'Сортировка',
    sortPrice: 'Сначала дешевле',
    sortPriceDesc: 'Сначала дороже',
    sortDate: 'По дате вылета',
    loading: 'Загрузка туров',
    loadFailed: 'Не получилось загрузить туры.',
  },
  card: {
    departure: (city: string) => `Вылет: ${city}`,
  },
  tour: {
    back: '← Все туры',
    goneTitle: 'Этот тур больше недоступен',
    goneText: 'Возможно, места закончились или тур сняли с продажи. Посмотрите другие варианты.',
    goneBack: 'К подборке',
    loadFailed: 'Не получилось загрузить тур.',
    departure: 'Вылет',
    duration: 'Длительность',
    meal: 'Питание',
    priceNote:
      'Цена за тур, зависит от дат и числа туристов. Менеджер уточнит наличие мест и итоговую стоимость.',
  },
  heart: {
    add: (hotel: string) => `Добавить ${hotel} в подборку`,
    remove: (hotel: string) => `Убрать ${hotel} из подборки`,
    addWide: 'Добавить в подборку',
    removeWide: 'В подборке — убрать',
  },
  shortlist: {
    eyebrowMine: 'Выбранные туры',
    eyebrowShared: 'Подборка по ссылке',
    titleMine: 'Моя подборка',
    titleShared: 'Вам прислали подборку',
    introMine:
      'Подборка хранится в этом браузере. Чтобы открыть её на другом устройстве или показать близким, отправьте ссылку.',
    introShared: 'Сохраните её себе, чтобы вернуться позже, или отметьте отдельные туры ♡.',
    empty: 'Пока здесь пусто. Нажмите ♡ на туре, который понравился, и он появится в подборке.',
    browse: 'Смотреть туры',
    save: 'Сохранить себе',
    saved: 'Уже в вашей подборке',
    share: 'Поделиться ссылкой',
    shareTitle: 'Подборка туров Callipso Club',
    copied: 'Ссылка скопирована',
    copyManually: 'Скопируйте ссылку:',
    linkLabel: 'Ссылка на подборку',
    loadFailed: 'Не получилось загрузить туры.',
    goneTitle: 'Тур больше недоступен',
    goneText: 'Возможно, места закончились или тур сняли с продажи.',
    remove: 'Убрать из подборки',
  },
}

export type Dict = typeof ru

const en: Dict = {
  locale: 'en-GB',
  meta: {
    title: 'Callipso Club — tours',
    description: 'Hand-picked tours from the Callipso Club travel agency',
  },
  count: {
    nights: (n) => enCount(n, 'night', 'nights'),
    tours: (n) => enCount(n, 'tour', 'tours'),
    stars: (n) => `${n}-star hotel`,
  },
  layout: {
    home: 'Callipso Club — home',
    shortlist: 'Shortlist',
    shortlistAria: (tours) => `My shortlist: ${tours}`,
    bar: (tours) => `In your shortlist: ${tours}`,
    open: 'Open →',
    switchTo: 'Русская версия',
  },
  common: {
    retry: 'Try again',
    from: 'from',
    offline: 'Check your connection and try again.',
  },
  notFound: { title: 'Page not found', back: 'Back to tours' },
  catalog: {
    eyebrow: 'Agency picks',
    title: 'Where to next?',
    intro:
      'Prices are "from" and depend on dates and the number of travellers. A Callipso Club agent will confirm the exact price.',
    allCountries: 'All countries',
    country: 'Country',
    sort: 'Sort',
    sortPrice: 'Price: low to high',
    sortPriceDesc: 'Price: high to low',
    sortDate: 'Departure date',
    loading: 'Loading tours',
    loadFailed: 'Could not load tours.',
  },
  card: {
    departure: (city) => `Flight from ${city}`,
  },
  tour: {
    back: '← All tours',
    goneTitle: 'This tour is no longer available',
    goneText: 'It may be sold out or taken off sale. Have a look at other options.',
    goneBack: 'Back to tours',
    loadFailed: 'Could not load the tour.',
    departure: 'Departure',
    duration: 'Duration',
    meal: 'Board',
    priceNote:
      'Price for the whole tour; it depends on dates and the number of travellers. An agent will confirm availability and the final price.',
  },
  heart: {
    add: (hotel) => `Add ${hotel} to shortlist`,
    remove: (hotel) => `Remove ${hotel} from shortlist`,
    addWide: 'Add to shortlist',
    removeWide: 'In your shortlist — remove',
  },
  shortlist: {
    eyebrowMine: 'Your picks',
    eyebrowShared: 'Shared shortlist',
    titleMine: 'My shortlist',
    titleShared: 'Someone shared tours with you',
    introMine:
      'Your shortlist is saved in this browser. To open it on another device or show it to family, send the link.',
    introShared: 'Save it to come back later, or tap ♡ on the tours you like.',
    empty: 'Nothing here yet. Tap ♡ on a tour you like and it will appear here.',
    browse: 'Browse tours',
    save: 'Save to my shortlist',
    saved: 'Already in your shortlist',
    share: 'Share link',
    shareTitle: 'Callipso Club tour shortlist',
    copied: 'Link copied',
    copyManually: 'Copy the link:',
    linkLabel: 'Shortlist link',
    loadFailed: 'Could not load tours.',
    goneTitle: 'Tour no longer available',
    goneText: 'It may be sold out or taken off sale.',
    remove: 'Remove from shortlist',
  },
}

const DICTS: Record<Lang, Dict> = { ru, en }

const priceFormat = (locale: string) =>
  new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'RUB',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  })
const PRICE_FORMATS: Record<Lang, Intl.NumberFormat> = {
  ru: priceFormat(ru.locale),
  en: priceFormat(en.locale),
}

export const LangContext = createContext<Lang>('ru')

/** Path within the current language: path('/shortlist') → "/en/shortlist" on the English site. */
export function localizedPath(lang: Lang, path: string) {
  return lang === 'ru' ? path : `/${lang}${path === '/' ? '' : path}`
}

/** Strips the language prefix: "/en/tours/x" → "/tours/x". */
export function stripLang(pathname: string) {
  const stripped = pathname.replace(/^\/en(?=\/|$)/, '')
  return stripped === '' ? '/' : stripped
}

export function useI18n() {
  const lang = useContext(LangContext)
  const t = DICTS[lang]

  const price = PRICE_FORMATS[lang]

  return {
    lang,
    t,
    path: (p: string) => localizedPath(lang, p),
    formatPrice: (rub: number) => price.format(rub),
    formatDate: (iso: string) => formatDate(iso, t.locale),
  }
}

/** "2027-05-14" → "14 мая" / "14 May" (the year is added if it is not the current one). */
export function formatDate(iso: string, locale: string, today = new Date()) {
  // Parse by hand: new Date("2027-05-14") is treated as UTC and can shift the day.
  const [y, m, d] = iso.split('-').map(Number)
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }
  if (y !== today.getFullYear()) options.year = 'numeric'
  return new Intl.DateTimeFormat(locale, options).format(new Date(y, m - 1, d))
}
