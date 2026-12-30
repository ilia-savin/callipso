import { shortlist, useShortlist } from '../shortlist'

export function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.7 3.8 4.5 7.1 4.5c2 0 3.4 1.1 4.9 2.9 1.5-1.8 2.9-2.9 4.9-2.9 3.3 0 5.5 3.2 4.3 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"
        fill={filled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface Props {
  tourId: string
  hotelName: string
  /** "icon": round button on a card; "wide": full-width button on the tour page */
  variant?: 'icon' | 'wide'
}

export function HeartButton({ tourId, hotelName, variant = 'icon' }: Props) {
  const { has } = useShortlist()
  const active = has(tourId)

  if (variant === 'wide') {
    return (
      <button
        type="button"
        className={`button button--wide${active ? ' button--outline' : ''}`}
        aria-pressed={active}
        onClick={() => shortlist.toggle(tourId)}
      >
        <HeartIcon filled={active} />
        {active ? 'В подборке — убрать' : 'Добавить в подборку'}
      </button>
    )
  }

  return (
    <button
      type="button"
      className={`heart${active ? ' heart--active' : ''}`}
      aria-pressed={active}
      aria-label={active ? `Убрать ${hotelName} из подборки` : `Добавить ${hotelName} в подборку`}
      onClick={() => shortlist.toggle(tourId)}
    >
      <HeartIcon filled={active} />
    </button>
  )
}
