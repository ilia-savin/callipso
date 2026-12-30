import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { fetchTour, NotFoundError, type Tour } from '../api'
import { RequestForm } from '../components/RequestForm'
import { TourCard } from '../components/TourCard'
import { useI18n, type Lang } from '../i18n'
import { idsFromQuery, shareUrl, shortlist, useShortlist } from '../shortlist'

/** Keyed by "lang:id". null = the tour no longer exists (taken off sale). */
type Loaded = Record<string, Tour | null>

export function ShortlistPage() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { lang, t, path } = useI18n()
  const { ids: myIds } = useShortlist()

  // /shortlist?ids=a,b opens a shortlist someone shared; plain /shortlist shows your own.
  const sharedIds = idsFromQuery(params.get('ids'))
  const isShared = params.has('ids')
  const ids = isShared ? sharedIds : myIds

  const { loaded, failed, retry } = useTours(ids, lang)
  const alreadyMine = sharedIds.every((id) => myIds.includes(id))
  const availableIds = ids.filter((id) => loaded[`${lang}:${id}`])

  return (
    <div className="shortlist">
      <section className="intro">
        <p className="eyebrow">{isShared ? t.shortlist.eyebrowShared : t.shortlist.eyebrowMine}</p>
        <h1 className="intro__title">{isShared ? t.shortlist.titleShared : t.shortlist.titleMine}</h1>
        <p className="intro__text">{isShared ? t.shortlist.introShared : t.shortlist.introMine}</p>
      </section>

      {ids.length === 0 ? (
        <div className="notice">
          <p>{t.shortlist.empty}</p>
          <Link to={path('/')} className="button">
            {t.shortlist.browse}
          </Link>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <span className="toolbar__count">{t.count.tours(ids.length)}</span>
            {isShared ? (
              <button
                type="button"
                className="button button--small"
                disabled={alreadyMine}
                onClick={() => {
                  shortlist.addAll(sharedIds)
                  navigate(path('/shortlist'))
                }}
              >
                {alreadyMine ? t.shortlist.saved : t.shortlist.save}
              </button>
            ) : (
              <ShareButton ids={myIds} />
            )}
          </div>

          {failed ? (
            <div className="notice">
              <p>
                {t.shortlist.loadFailed} {t.common.offline}
              </p>
              <button className="button" onClick={retry}>
                {t.common.retry}
              </button>
            </div>
          ) : (
            <div className="grid">
              {ids.map((id) => {
                const tour = loaded[`${lang}:${id}`]
                if (tour === undefined) return <div key={id} className="card card--skeleton" />
                if (tour === null) return <UnavailableCard key={id} id={id} removable={!isShared} />
                return <TourCard key={id} tour={tour} />
              })}
            </div>
          )}

          {/* Only for your own shortlist, and only tours that are still on sale. */}
          {!isShared && availableIds.length > 0 && <RequestForm tourIds={availableIds} />}
        </>
      )}
    </div>
  )
}

/**
 * Loads only the tours that are not loaded yet. Removing a tour therefore
 * does not reload the whole list or make the page flicker.
 */
function useTours(ids: string[], lang: Lang) {
  const [loaded, setLoaded] = useState<Loaded>({})
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const missing = ids.filter((id) => !(`${lang}:${id}` in loaded))
  const missingKey = `${lang}:${missing.join(',')}`

  useEffect(() => {
    if (missing.length === 0) return
    const controller = new AbortController()
    setFailed(false)
    Promise.all(
      missing.map((id) =>
        fetchTour(id, lang, controller.signal).then(
          (tour) => [`${lang}:${id}`, tour] as const,
          (error) => {
            if (error instanceof NotFoundError) return [`${lang}:${id}`, null] as const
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
  const { lang, t } = useI18n()
  const [copied, setCopied] = useState<string | null>(null)
  const url = shareUrl(ids, lang)

  async function share() {
    // On phones this opens the native share sheet (Telegram, WhatsApp, Mail…).
    if (navigator.share) {
      try {
        await navigator.share({ title: t.shortlist.shareTitle, url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setCopied(t.shortlist.copied)
    } catch {
      setCopied(t.shortlist.copyManually)
    }
  }

  return (
    <div className="share">
      <button type="button" className="button button--small" onClick={share}>
        {t.shortlist.share}
      </button>
      {copied && (
        <div className="share__result" role="status">
          <span>{copied}</span>
          <input
            className="share__url"
            readOnly
            value={url}
            aria-label={t.shortlist.linkLabel}
            onFocus={(e) => e.currentTarget.select()}
          />
        </div>
      )}
    </div>
  )
}

function UnavailableCard({ id, removable }: { id: string; removable: boolean }) {
  const { t } = useI18n()
  return (
    <div className="card card--unavailable" data-testid="unavailable-card">
      <p className="card__title">{t.shortlist.goneTitle}</p>
      <p className="card__place">{t.shortlist.goneText}</p>
      {removable && (
        <button type="button" className="button button--small" onClick={() => shortlist.remove(id)}>
          {t.shortlist.remove}
        </button>
      )}
    </div>
  )
}
