import { Link } from 'react-router'
import type { Tour } from '../api'
import { useI18n } from '../i18n'
import { HeartButton } from './HeartButton'
import { Postcard } from './Postcard'
import { Stars } from './Stars'

export function TourCard({ tour }: { tour: Tour }) {
  const { t, path, formatDate, formatPrice } = useI18n()
  return (
    <article className="card" data-testid="tour-card">
      <Link to={path(`/tours/${tour.id}`)} className="card__link">
        <Postcard tour={tour} />
        <div className="card__body">
          <div className="card__head">
            <h2 className="card__title">{tour.hotelName}</h2>
            <Stars count={tour.stars} />
          </div>
          <p className="card__place">
            {tour.resort}, {tour.country}
          </p>
          <ul className="facts">
            <li>
              {formatDate(tour.departureDate)}, {t.count.nights(tour.nights)}
            </li>
            <li>{tour.meal}</li>
            <li>{t.card.departure(tour.departureCity)}</li>
          </ul>
          <p className="card__price">
            <span className="card__price-from">{t.common.from}</span> {formatPrice(tour.priceFrom)}
          </p>
        </div>
      </Link>
      {/* A sibling of the link, not inside it: a button inside <a> is invalid HTML. */}
      <HeartButton tourId={tour.id} hotelName={tour.hotelName} />
    </article>
  )
}
