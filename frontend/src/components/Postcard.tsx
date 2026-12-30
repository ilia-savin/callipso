import type { CSSProperties } from 'react'
import type { Tour } from '../api'

/** Postcard colour per country, used until tours have their own photos. */
const COUNTRY_TONES: Record<string, string> = {
  Турция: '#9c4f3c',
  Египет: '#a9813f',
  ОАЭ: '#2f5b5e',
  Таиланд: '#41604a',
  Россия: '#3f5373',
}
const DEFAULT_TONE = '#4a2d33'

interface Props {
  tour: Tour
  large?: boolean
}

export function Postcard({ tour, large = false }: Props) {
  if (tour.imageUrl) {
    return (
      <img
        className={`postcard postcard--photo${large ? ' postcard--large' : ''}`}
        src={tour.imageUrl}
        alt={`${tour.hotelName}, ${tour.resort}`}
        loading="lazy"
      />
    )
  }

  return (
    <div
      className={`postcard${large ? ' postcard--large' : ''}`}
      style={{ '--tone': COUNTRY_TONES[tour.country] ?? DEFAULT_TONE } as CSSProperties}
      aria-hidden="true"
    >
      <span className="postcard__country">{tour.country}</span>
      <span className="postcard__resort">{tour.resort}</span>
    </div>
  )
}
