const priceFormat = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export const formatPrice = (rub: number) => priceFormat.format(rub)

const dateFormat = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long' })
const dateYearFormat = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

/** "2027-05-14" → "14 мая" (or "14 мая 2027 г." if it is not the current year). */
export function formatDate(iso: string, today = new Date()) {
  // Parse by hand: new Date("2027-05-14") is treated as UTC and can shift the day.
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  return (y === today.getFullYear() ? dateFormat : dateYearFormat).format(date)
}

const plural = new Intl.PluralRules('ru-RU')

/** plural(5, ['ночь', 'ночи', 'ночей']) → "5 ночей" */
export function pluralize(n: number, [one, few, many]: [string, string, string]) {
  const form = { one, few, many, other: few }[plural.select(n) as 'one' | 'few' | 'many' | 'other']
  return `${n} ${form}`
}

export const nights = (n: number) => pluralize(n, ['ночь', 'ночи', 'ночей'])
export const toursCount = (n: number) => pluralize(n, ['тур', 'тура', 'туров'])
