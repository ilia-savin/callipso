import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { fetchTour, NotFoundError, type Tour } from '../api'
import { TourCard } from '../components/TourCard'
import { toursCount } from '../format'
import { idsFromQuery, shareUrl, shortlist, useShortlist } from '../shortlist'

/** null = the tour no longer exists (taken off sale) */
type Loaded = Record<string, Tour | null>

export function ShortlistPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { ids: myIds } = useShortlist()

  // /shortlist?ids=a,b opens a shortlist someone shared; plain /shortlist shows your own.
  const sharedIds = idsFromQuery(params.get('ids'))
  const isShared = params.has('ids')
  const ids = isShared ? sharedIds : myIds

  const { loaded, failed, retry } = useTours(ids)
  const alreadyMine = sharedIds.every((id) => myIds.includes(id))

  return (
    <div className="shortlist">
      <section className="intro">
        <p className="eyebrow">{isShared ? 'Подборка по ссылке' : 'Выбранные туры'}</p>
        <h1 className="intro__title">{isShared ? 'Вам прислали подборку' : 'Моя подборка'}</h1>
        <p className="intro__text">
          {isShared
            ? 'Сохраните её себе, чтобы вернуться позже, или отметьте отдельные туры ♡.'
            : 'Подборка хранится в этом браузере. Чтобы открыть её на другом устройстве или показать близким, отправьте ссылку.'}
        </p>
      </section>

      {ids.length === 0 ? (
        <div className="notice">
          <p>Пока здесь пусто. Нажмите ♡ на туре, который понравился, и он появится в подборке.</p>
          <Link to="/" className="button">
            Смотреть туры
          </Link>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <span className="toolbar__count">{toursCount(ids.length)}</span>
            {isShared ? (
              <button
                type="button"
                className="button button--small"
                disabled={alreadyMine}
                onClick={() => {
                  shortlist.addAll(sharedIds)
                  navigate('/shortlist')
                }}
              >
                {alreadyMine ? 'Уже в вашей подборке' : 'Сохранить себе'}
              </button>
            ) : (
              <ShareButton ids={myIds} />
            )}
          </div>

          {failed ? (
            <div className="notice">
              <p>Не получилось загрузить туры. Проверьте интернет и попробуйте ещё раз.</p>
              <button className="button" onClick={retry}>
                Повторить
              </button>
            </div>
          ) : (
            <div className="grid">
              {ids.map((id) => {
                const tour = loaded[id]
                if (tour === undefined) return <div key={id} className="card card--skeleton" />
                if (tour === null) return <UnavailableCard key={id} id={id} removable={!isShared} />
                return <TourCard key={id} tour={tour} />
              })}
            </div>
          )}
        </>
      )}
    </div>
  )
}

/**
 * Loads only the tours that are not loaded yet. Removing a tour therefore
 * does not reload the whole list or make the page flicker.
 */
function useTours(ids: string[]) {
  const [loaded, setLoaded] = useState<Loaded>({})
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const missing = ids.filter((id) => !(id in loaded))
  const missingKey = missing.join(',')

  useEffect(() => {
    if (missing.length === 0) return
    const controller = new AbortController()
    setFailed(false)
    Promise.all(
      missing.map((id) =>
        fetchTour(id, controller.signal).then(
          (tour) => [id, tour] as const,
          (error) => {
            if (error instanceof NotFoundError) return [id, null] as const
            throw error
          },
        ),
      ),
    ).then(
      (entries) => setLoaded((prev) => ({ ...prev, ...Object.fromEntries(entries) })),
      () => {
        if (!controller.signal.aborted) setFailed(true)
      },
    )
    return () => controller.abort()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [missingKey, attempt])

  return { loaded, failed, retry: () => setAttempt((a) => a + 1) }
}

function ShareButton({ ids }: { ids: string[] }) {
  const [copied, setCopied] = useState<string | null>(null)
  const url = shareUrl(ids)

  async function share() {
    // On phones this opens the native share sheet (Telegram, WhatsApp, Mail…).
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Подборка туров Callipso Club', url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied('Ссылка скопирована')
    } catch {
      setCopied('Скопируйте ссылку:')
    }
  }

  return (
    <div className="share">
      <button type="button" className="button button--small" onClick={share}>
        Поделиться ссылкой
      </button>
      {copied && (
        <div className="share__result" role="status">
          <span>{copied}</span>
          <input
            className="share__url"
            readOnly
            value={url}
            aria-label="Ссылка на подборку"
            onFocus={(e) => e.currentTarget.select()}
          />
        </div>
      )}
    </div>
  )
}

function UnavailableCard({ id, removable }: { id: string; removable: boolean }) {
  return (
    <div className="card card--unavailable" data-testid="unavailable-card">
      <p className="card__title">Тур больше недоступен</p>
      <p className="card__place">Возможно, места закончились или тур сняли с продажи.</p>
      {removable && (
        <button type="button" className="button button--small" onClick={() => shortlist.remove(id)}>
          Убрать из подборки
        </button>
      )}
    </div>
  )
}
