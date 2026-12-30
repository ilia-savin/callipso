import { useEffect, useRef, useState, type RefObject } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { fetchTour, NotFoundError, type Tour } from '../api'
import { PostcardThumb } from '../components/Postcard'
import { RequestForm } from '../components/RequestForm'
import { useI18n, type Lang } from '../i18n'
import { idsFromQuery, shareUrl, shortlist, useShortlist } from '../shortlist'

/** Keyed by "lang:id". null = the tour no longer exists (taken off sale). */
type Loaded = Record<string, Tour | null>

/**
 * Laid out like a shopping cart: a compact list of tours and one "next step" panel
 * next to it (on desktop) or right below it (on phones). The panel holds the main
 * action, sending the shortlist to an agent, and the secondary one, sharing a link.
 */
export function ShortlistPage() {
  const [params] = useSearchParams()
  const { lang, t, path, formatPrice } = useI18n()
  const { ids: myIds } = useShortlist()

  // /shortlist?ids=a,b opens a shortlist someone shared; plain /shortlist shows your own.
  const isShared = params.has('ids')
  const ids = isShared ? idsFromQuery(params.get('ids')) : myIds

  const { loaded, failed, retry } = useTours(ids, lang)
  const tours = ids.map((id) => loaded[`${lang}:${id}`]).filter((tour): tour is Tour => !!tour)
  const allLoaded = ids.every((id) => `${lang}:${id}` in loaded)
  const minPrice = tours.length > 0 ? Math.min(...tours.map((tour) => tour.priceFrom)) : null

  const panelRef = useRef<HTMLElement>(null)
  const panelVisible = useInView(panelRef)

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
      ) : failed ? (
        <div className="notice">
          <p>
            {t.shortlist.loadFailed} {t.common.offline}
          </p>
          <button className="button" onClick={retry}>
            {t.common.retry}
          </button>
        </div>
      ) : (
        <div className="shortlist-layout">
          <ul className="items">
            {ids.map((id) => (
              <ShortlistItem key={id} id={id} tour={loaded[`${lang}:${id}`]} removable={!isShared} />
            ))}
          </ul>

          <aside className="panel" ref={panelRef} aria-label={t.shortlist.nextStep}>
            {allLoaded && (
              <p className="panel__summary" data-testid="shortlist-summary">
                {minPrice === null
                  ? t.count.tours(tours.length)
                  : t.shortlist.summary(t.count.tours(tours.length), formatPrice(minPrice))}
              </p>
            )}
            {isShared ? (
              <SharedNextStep ids={ids} />
            ) : (
              tours.length > 0 && <MyNextStep tourIds={tours.map((tour) => tour.id)} />
            )}
          </aside>
        </div>
      )}

      {/* Phones: the panel is below the list, so keep the main action one tap away until it scrolls into view. */}
      {!isShared && tours.length > 0 && !panelVisible && (
        <button
          type="button"
          className="shortlist-bar shortlist-bar--button"
          onClick={() => {
            panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            document.getElementById('request-name')?.focus({ preventScroll: true })
          }}
        >
          <span>{t.shortlist.ctaSend}</span>
          <span className="shortlist-bar__action" aria-hidden="true">
            ↓
          </span>
        </button>
      )}
    </div>
  )
}

function MyNextStep({ tourIds }: { tourIds: string[] }) {
  const { t } = useI18n()
  return (
    <>
      <h2 className="panel__title">{t.request.title}</h2>
      <p className="panel__text">{t.request.intro}</p>
      <RequestForm tourIds={tourIds} />

      <p className="panel__or">
        <span>{t.shortlist.or}</span>
      </p>

      <h3 className="panel__subtitle">{t.shortlist.discussTitle}</h3>
      <p className="panel__text">{t.shortlist.discussText}</p>
      <ShareButton ids={tourIds} />
    </>
  )
}

function SharedNextStep({ ids }: { ids: string[] }) {
  const { t, path } = useI18n()
  const navigate = useNavigate()
  const { ids: myIds } = useShortlist()
  const alreadyMine = ids.every((id) => myIds.includes(id))

  return (
    <>
      <h2 className="panel__title">{t.shortlist.sharedNextTitle}</h2>
      <p className="panel__text">{t.shortlist.sharedNextText}</p>
      <button
        type="button"
        className="button button--wide"
        disabled={alreadyMine}
        onClick={() => {
          shortlist.addAll(ids)
          navigate(path('/shortlist'))
        }}
      >
        {alreadyMine ? t.shortlist.saved : t.shortlist.save}
      </button>
    </>
  )
}

interface ItemProps {
  id: string
  /** undefined = still loading, null = taken off sale */
  tour: Tour | null | undefined
  removable: boolean
}

function ShortlistItem({ id, tour, removable }: ItemProps) {
  const { t, path, formatDate, formatPrice } = useI18n()

  if (tour === undefined) return <li className="item item--skeleton" aria-hidden="true" />

  if (tour === null) {
    return (
      <li className="item item--gone" data-testid="unavailable-card">
        <div className="item__body">
          <p className="item__title">{t.shortlist.goneTitle}</p>
          <p className="item__meta">{t.shortlist.goneText}</p>
        </div>
        {removable && (
          <button type="button" className="item__remove" onClick={() => shortlist.remove(id)}>
            {t.shortlist.remove}
          </button>
        )}
      </li>
    )
  }

  return (
    <li className="item" data-testid="shortlist-item">
      <PostcardThumb tour={tour} />
      <div className="item__body">
        <Link to={path(`/tours/${tour.id}`)} className="item__title">
          {tour.hotelName}
        </Link>
        <p className="item__meta">
          {tour.resort}, {tour.country}
        </p>
        <p className="item__meta">
          {formatDate(tour.departureDate)} · {t.count.nights(tour.nights)} · {tour.meal}
        </p>
        <p className="item__price">
          <span className="card__price-from">{t.common.from}</span> {formatPrice(tour.priceFrom)}
        </p>
      </div>
      {removable && (
        <button
          type="button"
          className="item__remove"
          aria-label={t.heart.remove(tour.hotelName)}
          onClick={() => shortlist.remove(tour.id)}
        >
          {t.shortlist.removeShort}
        </button>
      )}
    </li>
  )
}

/** Whether the element is on screen; hides the bottom button once the panel is visible. */
function useInView(ref: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '0px 0px -80px 0px',
    })
    observer.observe(element)
    return () => observer.disconnect()
  })
  return visible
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
      <button type="button" className="button button--wide button--outline" onClick={share}>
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
