import { Link, useParams } from 'react-router'
import { fetchTour, NotFoundError } from '../api'
import { HeartButton } from '../components/HeartButton'
import { Postcard } from '../components/Postcard'
import { Stars } from '../components/Stars'
import { useI18n } from '../i18n'
import { useFetch } from '../useFetch'

export function TourPage() {
  const { id = '' } = useParams()
  const { lang, t, path, formatDate, formatPrice } = useI18n()
  const { state, retry } = useFetch((signal) => fetchTour(id, lang, signal), [id, lang])

  return (
    <div className="tour">
      <Link to={path('/')} className="back">
        {t.tour.back}
      </Link>

      {state.status === 'loading' && <div className="postcard postcard--large card--skeleton" />}

      {state.status === 'error' &&
        (state.error instanceof NotFoundError ? (
          <div className="notice">
            <h1 className="notice__title">{t.tour.goneTitle}</h1>
            <p>{t.tour.goneText}</p>
            <Link to={path('/')} className="button">
              {t.tour.goneBack}
            </Link>
          </div>
        ) : (
          <div className="notice">
            <p>
              {t.tour.loadFailed} {t.common.offline}
            </p>
            <button className="button" onClick={retry}>
              {t.common.retry}
            </button>
          </div>
        ))}

      {state.status === 'ok' && (
        <article>
          <Postcard tour={state.data} large />
          <header className="tour__head">
            <p className="eyebrow">
              {state.data.resort}, {state.data.country}
            </p>
            <h1 className="tour__title">{state.data.hotelName}</h1>
            <Stars count={state.data.stars} />
          </header>

          <p className="tour__lead">{state.data.shortDescription}</p>

          <dl className="details">
            <div>
              <dt>{t.tour.departure}</dt>
              <dd>
                {formatDate(state.data.departureDate)}, {state.data.departureCity}
              </dd>
            </div>
            <div>
              <dt>{t.tour.duration}</dt>
              <dd>{t.count.nights(state.data.nights)}</dd>
            </div>
            <div>
              <dt>{t.tour.meal}</dt>
              <dd>{state.data.meal}</dd>
            </div>
          </dl>

          <div className="price-box">
            <p className="price-box__price">
              <span className="card__price-from">{t.common.from}</span>{' '}
              {formatPrice(state.data.priceFrom)}
            </p>
            <p className="price-box__note">{t.tour.priceNote}</p>
          </div>

          <HeartButton tourId={state.data.id} hotelName={state.data.hotelName} variant="wide" />
        </article>
      )}
    </div>
  )
}
