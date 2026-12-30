import type { CSSProperties } from 'react'
import type { Tour } from '../api'

/** Postcard colour per country, used until tours have their own photos. */
const COUNTRY_TONES: Record<string, string> = {
  TR: '#9c4f3c',
  EG: '#a9813f',
  AE: '#2f5b5e',
  TH: '#41604a',
  RU: '#3f5373',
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
      style={{ '--tone': COUNTRY_TONES[tour.countryCode] ?? DEFAULT_TONE } as CSSProperties}
      aria-hidden="true"
    >
      <span className="postcard__country">{tour.country}</span>
      <span className="postcard__resort">{tour.resort}</span>
    </div>
  )
}

/** Small square version for list rows: country colour and a sun-over-the-sea mark. */
export function PostcardThumb({ tour }: { tour: Tour }) {
  return (
    <span
      className="thumb"
      style={{ '--tone': COUNTRY_TONES[tour.countryCode] ?? DEFAULT_TONE } as CSSProperties}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M9 17a7 7 0 0 1 14 0" />
        <path d="M5 21h22M9 25h14" />
      </svg>
    </span>
  )
}
