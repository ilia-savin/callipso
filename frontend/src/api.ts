/** Mirrors dev.callipso.tour.Tour on the backend. */
export interface Tour {
  id: string
  country: string
  resort: string
  hotelName: string
  stars: number
  meal: string
  departureCity: string
  /** ISO date, e.g. "2027-05-14" */
  departureDate: string
  nights: number
  /** "From" price in roubles for the whole tour */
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
