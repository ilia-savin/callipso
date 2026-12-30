import { useMemo, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { fetchTours, type Tour } from '../api'
import { TourCard } from '../components/TourCard'
import { toursCount } from '../format'
import { useFetch } from '../useFetch'

const SORTS = {
  price: { label: 'Сначала дешевле', compare: (a: Tour, b: Tour) => a.priceFrom - b.priceFrom },
  priceDesc: { label: 'Сначала дороже', compare: (a: Tour, b: Tour) => b.priceFrom - a.priceFrom },
  date: {
    label: 'По дате вылета',
    compare: (a: Tour, b: Tour) => a.departureDate.localeCompare(b.departureDate),
  },
} as const
type SortKey = keyof typeof SORTS

export function CatalogPage() {
  const { state, retry } = useFetch((signal) => fetchTours(signal), [])
  // Фильтры живут в адресе (?country=Египет&sort=date): ссылкой можно поделиться,
  // а кнопка «Назад» возвращает к тем же фильтрам.
  const [params, setParams] = useSearchParams()
  const country = params.get('country')
  const sortParam = params.get('sort')
  const sort: SortKey = sortParam && sortParam in SORTS ? (sortParam as SortKey) : 'price'

  const tours = state.status === 'ok' ? state.data : []
  const countries = useMemo(() => [...new Set(tours.map((t) => t.country))], [tours])
  const visible = useMemo(
    () =>
      // filter() уже возвращает новый массив, поэтому sort() не меняет исходные данные.
      // toSorted() не используем: его нет в Safari до 16 версии, а сайт смотрят с телефонов.
      tours.filter((t) => !country || t.country === country).sort(SORTS[sort].compare),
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
        <p className="eyebrow">Подборка агентства</p>
        <h1 className="intro__title">Куда поедем?</h1>
        <p className="intro__text">
          Цены указаны «от» и зависят от дат и числа туристов. Точную стоимость подтвердит
          менеджер Callipso Club.
        </p>
      </section>

      <div className="filters">
        <div className="chips" role="group" aria-label="Страна">
          <Chip active={!country} onClick={() => update('country', null)}>
            Все страны
          </Chip>
          {countries.map((c) => (
            <Chip key={c} active={c === country} onClick={() => update('country', c)}>
              {c}
            </Chip>
          ))}
        </div>
      </div>

      <div className="toolbar">
        <span className="toolbar__count" aria-live="polite">
          {state.status === 'ok' && toursCount(visible.length)}
        </span>
        <label className="sort">
          <span className="visually-hidden">Сортировка</span>
          <select value={sort} onChange={(e) => update('sort', e.target.value)}>
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {state.status === 'loading' && <SkeletonList />}
      {state.status === 'error' && (
        <div className="notice">
          <p>Не получилось загрузить туры. Проверьте интернет и попробуйте ещё раз.</p>
          <button className="button" onClick={retry}>
            Повторить
          </button>
        </div>
      )}
      {state.status === 'ok' && (
        <div className="grid">
          {visible.map((t) => (
            <TourCard key={t.id} tour={t} />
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

function SkeletonList() {
  return (
    <div className="grid" aria-busy="true" aria-label="Загрузка туров">
      {[0, 1, 2].map((i) => (
        <div key={i} className="card card--skeleton" />
      ))}
    </div>
  )
}
