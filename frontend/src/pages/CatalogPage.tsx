import { useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { fetchTours, type Tour } from '../api'
import { TourCard } from '../components/TourCard'
import { useI18n, type Dict } from '../i18n'
import { useFetch } from '../useFetch'

const SORTS = {
  price: { label: (t: Dict) => t.catalog.sortPrice, compare: (a: Tour, b: Tour) => a.priceFrom - b.priceFrom },
  priceDesc: {
    label: (t: Dict) => t.catalog.sortPriceDesc,
    compare: (a: Tour, b: Tour) => b.priceFrom - a.priceFrom,
  },
  date: {
    label: (t: Dict) => t.catalog.sortDate,
    compare: (a: Tour, b: Tour) => a.departureDate.localeCompare(b.departureDate),
  },
} as const
type SortKey = keyof typeof SORTS

export function CatalogPage() {
  const { lang, t } = useI18n()
  const { state, retry } = useFetch((signal) => fetchTours(lang, signal), [lang])
  // Filters live in the URL (?country=EG&sort=date): the link can be shared
  // and the Back button returns to the same filters. Country codes keep the
  // filter working when the language changes.
  const [params, setParams] = useSearchParams()
  const country = params.get('country')
  const sortParam = params.get('sort')
  const sort: SortKey = sortParam && sortParam in SORTS ? (sortParam as SortKey) : 'price'

  const tours = state.status === 'ok' ? state.data : []
  const countries = useMemo(
    () => [...new Map(tours.map((tour) => [tour.countryCode, tour.country])).entries()],
    [tours],
  )
  const visible = useMemo(
    () =>
      // filter() already returns a new array, so sort() does not mutate the source data.
      // No toSorted(): Safari before 16 lacks it, and most visitors are on phones.
      tours.filter((tour) => !country || tour.countryCode === country).sort(SORTS[sort].compare),
    [tours, country, sort],
  )

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <>
      <section className="intro">
        <p className="eyebrow">{t.catalog.eyebrow}</p>
        <h1 className="intro__title">{t.catalog.title}</h1>
        <p className="intro__text">{t.catalog.intro}</p>
      </section>

      <div className="filters">
        <div className="chips" role="group" aria-label={t.catalog.country}>
          <Chip active={!country} onClick={() => update('country', null)}>
            {t.catalog.allCountries}
          </Chip>
          {countries.map(([code, name]) => (
            <Chip key={code} active={code === country} onClick={() => update('country', code)}>
              {name}
            </Chip>
          ))}
        </div>
      </div>

      <div className="toolbar">
        <span className="toolbar__count" aria-live="polite">
          {state.status === 'ok' && t.count.tours(visible.length)}
        </span>
        <label className="sort">
          <span className="visually-hidden">{t.catalog.sort}</span>
          <select value={sort} onChange={(e) => update('sort', e.target.value)}>
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label(t)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {state.status === 'loading' && (
        <div className="grid" aria-busy="true" aria-label={t.catalog.loading}>
          {[0, 1, 2].map((i) => (
            <div key={i} className="card card--skeleton" />
          ))}
        </div>
      )}
      {state.status === 'error' && (
        <div className="notice">
          <p>
            {t.catalog.loadFailed} {t.common.offline}
          </p>
          <button className="button" onClick={retry}>
            {t.common.retry}
          </button>
        </div>
      )}
      {state.status === 'ok' && (
        <div className="grid">
          {visible.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      )}
    </>
  )
}

function Chip(props: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      className={`chip${props.active ? ' chip--active' : ''}`}
      aria-pressed={props.active}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  )
}
