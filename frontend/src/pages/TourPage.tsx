import { Link, useParams } from 'react-router'
import { fetchTour, NotFoundError } from '../api'
import { HeartButton } from '../components/HeartButton'
import { Postcard } from '../components/Postcard'
import { Stars } from '../components/Stars'
import { formatDate, formatPrice, nights } from '../format'
import { useFetch } from '../useFetch'

export function TourPage() {
  const { id = '' } = useParams()
  const { state, retry } = useFetch((signal) => fetchTour(id, signal), [id])

  return (
    <div className="tour">
      <Link to="/" className="back">
        ← Все туры
      </Link>

      {state.status === 'loading' && <div className="postcard postcard--large card--skeleton" />}

      {state.status === 'error' &&
        (state.error instanceof NotFoundError ? (
          <div className="notice">
            <h1 className="notice__title">Этот тур больше недоступен</h1>
            <p>Возможно, места закончились или тур сняли с продажи. Посмотрите другие варианты.</p>
            <Link to="/" className="button">
              К подборке
            </Link>
          </div>
        ) : (
          <div className="notice">
            <p>Не получилось загрузить тур. Проверьте интернет и попробуйте ещё раз.</p>
            <button className="button" onClick={retry}>
              Повторить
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
              <dt>Вылет</dt>
              <dd>
                {formatDate(state.data.departureDate)}, {state.data.departureCity}
              </dd>
            </div>
            <div>
              <dt>Длительность</dt>
              <dd>{nights(state.data.nights)}</dd>
            </div>
            <div>
              <dt>Питание</dt>
              <dd>{state.data.meal}</dd>
            </div>
          </dl>

          <div className="price-box">
            <p className="price-box__price">
              <span className="card__price-from">от</span> {formatPrice(state.data.priceFrom)}
            </p>
            <p className="price-box__note">
              Цена за тур, зависит от дат и числа туристов. Менеджер уточнит наличие мест и
              итоговую стоимость.
            </p>
          </div>

          <HeartButton tourId={state.data.id} hotelName={state.data.hotelName} variant="wide" />
        </article>
      )}
    </div>
  )
}
