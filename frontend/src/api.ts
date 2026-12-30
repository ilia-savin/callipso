import type { Lang } from './i18n'

/** Mirrors dev.callipso.tour.Tour on the backend. Text fields come in the requested language. */
export interface Tour {
  id: string
  /** ISO 3166 code, e.g. "TR": the same in every language */
  countryCode: string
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

export const fetchTours = (lang: Lang, signal?: AbortSignal) =>
  getJson<Tour[]>(`/api/tours?lang=${lang}`, signal)

export const fetchTour = (id: string, lang: Lang, signal?: AbortSignal) =>
  getJson<Tour>(`/api/tours/${encodeURIComponent(id)}?lang=${lang}`, signal)

export interface TourRequest {
  name: string
  /** Phone, email or Telegram, as the client typed it */
  contact: string
  comment: string
  tourIds: string[]
  lang: Lang
}

/**
 * Sends a request to the agent. For now a stub: nothing leaves the browser.
 * Later this becomes POST /api/requests, validated on the server, which emails the agent.
 */
export async function submitRequest(request: TourRequest): Promise<void> {
  void request
  await new Promise((resolve) => setTimeout(resolve, 500))
}
