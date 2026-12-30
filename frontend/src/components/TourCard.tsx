import { Link } from 'react-router'
import type { Tour } from '../api'
import { formatDate, formatPrice, nights } from '../format'
import { HeartButton } from './HeartButton'
import { Postcard } from './Postcard'
import { Stars } from './Stars'

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <article className="card" data-testid="tour-card">
      <Link to={`/tours/${tour.id}`} className="card__link">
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
              {formatDate(tour.departureDate)}, {nights(tour.nights)}
            </li>
            <li>{tour.meal}</li>
            <li>Вылет: {tour.departureCity}</li>
          </ul>
          <p className="card__price">
            <span className="card__price-from">от</span> {formatPrice(tour.priceFrom)}
          </p>
        </div>
      </Link>
      {/* A sibling of the link, not inside it: a button inside <a> is invalid HTML. */}
      <HeartButton tourId={tour.id} hotelName={tour.hotelName} />
    </article>
  )
}
