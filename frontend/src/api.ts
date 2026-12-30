/** Совпадает с dev.callipso.tour.Tour на бэкенде. */
export interface Tour {
  id: string
  country: string
  resort: string
  hotelName: string
  stars: number
  meal: string
  departureCity: string
  /** ISO-дата, например "2027-05-14" */
  departureDate: string
  nights: number
  /** Цена «от», в рублях за тур */
  priceFrom: number
  imageUrl: string | null
  shortDescription: string
}

export class NotFoundError extends Error {}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal })
  if (res.status === 404) throw new NotFoundError(url)
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res.json() as Promise<T>
}

export const fetchTours = (signal?: AbortSignal) => getJson<Tour[]>('/api/tours', signal)

export const fetchTour = (id: string, signal?: AbortSignal) =>
  getJson<Tour>(`/api/tours/${encodeURIComponent(id)}`, signal)
