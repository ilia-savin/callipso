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
    introMine: 'Туры, которые вы отметили ♡. Подборка сохраняется в этом браузере.',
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
    removeShort: 'Убрать',
    summary: (tours: string, price: string) => `${tours} · от ${price}`,
    nextStep: 'Что дальше',
    or: 'или',
    discussTitle: 'Сначала обсудить с близкими?',
    discussText: 'Отправьте им ссылку — подборка откроется на любом телефоне, без регистрации.',
    sharedNextTitle: 'Понравилось?',
    sharedNextText: 'Сохраните подборку себе — потом сможете отправить её менеджеру.',
    ctaSend: 'Отправить менеджеру',
  },
  request: {
    title: 'Отправить менеджеру',
    intro: 'Менеджер проверит наличие мест и точные цены на ваши даты и свяжется с вами.',
    name: 'Имя',
    contact: 'Как с вами связаться',
    contactHint: 'Телефон, email или Telegram',
    comment: 'Комментарий',
    commentHint: 'Даты, сколько взрослых и детей, пожелания',
    optional: 'необязательно',
    submit: 'Отправить',
    sending: 'Отправляем…',
    nameError: 'Укажите имя',
    contactError: 'Укажите телефон, email или ник в Telegram',
    tooLong: (max: number) => `Не больше ${max} символов`,
    sentTitle: 'Отправлено',
    sentText: (name: string) => `Спасибо, ${name}! Менеджер Callipso Club скоро свяжется с вами.`,
    again: 'Отправить ещё раз',
    failed: 'Не получилось отправить. Попробуйте ещё раз.',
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
    introMine: 'The tours you marked with ♡. Your shortlist is saved in this browser.',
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
    removeShort: 'Remove',
    summary: (tours, price) => `${tours} · from ${price}`,
    nextStep: 'Next step',
    or: 'or',
    discussTitle: 'Want to talk it over first?',
    discussText: 'Send the link to family or friends: it opens on any phone, no sign-up needed.',
    sharedNextTitle: 'Like these?',
    sharedNextText: 'Save the shortlist to your device: you can send it to an agent later.',
    ctaSend: 'Send to an agent',
  },
  request: {
    title: 'Send to an agent',
    intro: 'An agent will check availability and exact prices for your dates and get back to you.',
    name: 'Name',
    contact: 'How can we reach you',
    contactHint: 'Phone, email or Telegram',
    comment: 'Comment',
    commentHint: 'Dates, number of adults and children, wishes',
    optional: 'optional',
    submit: 'Send',
    sending: 'Sending…',
    nameError: 'Please enter your name',
    contactError: 'Please enter a phone number, email or Telegram username',
    tooLong: (max) => `${max} characters at most`,
    sentTitle: 'Sent',
    sentText: (name) => `Thank you, ${name}! A Callipso Club agent will be in touch soon.`,
    again: 'Send again',
    failed: 'Could not send. Please try again.',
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
