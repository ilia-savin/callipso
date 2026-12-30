import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
  type RouteObject,
} from 'react-router'
import '@fontsource-variable/onest'
import '@fontsource-variable/cormorant'
import './styles.css'
import { HeartIcon } from './components/HeartButton'
import { Logo } from './components/Logo'
import { LangContext, localizedPath, stripLang, useI18n, type Lang } from './i18n'
import { CatalogPage } from './pages/CatalogPage'
import { ShortlistPage } from './pages/ShortlistPage'
import { TourPage } from './pages/TourPage'
import { useShortlist } from './shortlist'

function Layout({ lang }: { lang: Lang }) {
  return (
    <LangContext.Provider value={lang}>
      <Page />
    </LangContext.Provider>
  )
}

function Page() {
  const { lang, t, path } = useI18n()
  const { ids } = useShortlist()
  const { pathname, search } = useLocation()
  const showBar = ids.length > 0 && stripLang(pathname) !== '/shortlist'

  // Same page and filters in the other language.
  const otherLang: Lang = lang === 'ru' ? 'en' : 'ru'
  const otherLangHref = localizedPath(otherLang, stripLang(pathname)) + search

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Link to={path('/')} className="site-header__home" aria-label={t.layout.home}>
            <Logo />
          </Link>
          <nav className="site-header__nav">
            <Link
              to={path('/shortlist')}
              className="header-shortlist"
              aria-label={t.layout.shortlistAria(t.count.tours(ids.length))}
            >
              <HeartIcon filled={ids.length > 0} />
              <span className="header-shortlist__label">{t.layout.shortlist}</span>
              {ids.length > 0 && (
                <span className="badge" data-testid="shortlist-count">
                  {ids.length}
                </span>
              )}
            </Link>
            <Link
              to={otherLangHref}
              className="lang-switch"
              hrefLang={otherLang}
              lang={otherLang}
              aria-label={t.layout.switchTo}
              title={t.layout.switchTo}
            >
              {otherLang.toUpperCase()}
            </Link>
          </nav>
        </div>
      </header>
      <main className="page">
        <Outlet />
      </main>
      {/* On phones the header scrolls away, so the shortlist stays reachable at the bottom. */}
      {showBar && (
        <Link to={path('/shortlist')} className="shortlist-bar">
          <span>{t.layout.bar(t.count.tours(ids.length))}</span>
          <span className="shortlist-bar__action">{t.layout.open}</span>
        </Link>
      )}
      <footer className="site-footer">
        <p>© {new Date().getFullYear()} Callipso Club</p>
      </footer>
      <ScrollRestoration />
    </>
  )
}

function NotFoundPage() {
  const { t, path } = useI18n()
  return (
    <div className="notice">
      <h1 className="notice__title">{t.notFound.title}</h1>
      <Link to={path('/')} className="button">
        {t.notFound.back}
      </Link>
    </div>
  )
}

/** The same pages for every language: "/tours/x" in Russian, "/en/tours/x" in English. */
const pages: RouteObject[] = [
  { index: true, element: <CatalogPage /> },
  { path: 'tours/:id', element: <TourPage /> },
  { path: 'shortlist', element: <ShortlistPage /> },
  { path: '*', element: <NotFoundPage /> },
]

const router = createBrowserRouter([
  { path: '/en', element: <Layout lang="en" />, children: pages },
  { path: '/', element: <Layout lang="ru" />, children: pages },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
