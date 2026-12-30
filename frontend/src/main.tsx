import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  Link,
  Outlet,
  RouterProvider,
  ScrollRestoration,
  useLocation,
} from 'react-router'
import '@fontsource-variable/onest'
import '@fontsource-variable/cormorant'
import './styles.css'
import { HeartIcon } from './components/HeartButton'
import { Logo } from './components/Logo'
import { toursCount } from './format'
import { CatalogPage } from './pages/CatalogPage'
import { ShortlistPage } from './pages/ShortlistPage'
import { TourPage } from './pages/TourPage'
import { useShortlist } from './shortlist'

function Layout() {
  const { ids } = useShortlist()
  const { pathname } = useLocation()
  const showBar = ids.length > 0 && pathname !== '/shortlist'

  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="site-header__home" aria-label="Callipso Club — на главную">
            <Logo />
          </Link>
          <Link to="/shortlist" className="header-shortlist" aria-label={`Моя подборка: ${toursCount(ids.length)}`}>
            <HeartIcon filled={ids.length > 0} />
            <span className="header-shortlist__label">Подборка</span>
            {ids.length > 0 && (
              <span className="badge" data-testid="shortlist-count">
                {ids.length}
              </span>
            )}
          </Link>
        </div>
      </header>
      <main className="page">
        <Outlet />
      </main>
      {/* On phones the header scrolls away, so the shortlist stays reachable at the bottom. */}
      {showBar && (
        <Link to="/shortlist" className="shortlist-bar">
          <span>В подборке: {toursCount(ids.length)}</span>
          <span className="shortlist-bar__action">Открыть →</span>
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
  return (
    <div className="notice">
      <h1 className="notice__title">Страница не найдена</h1>
      <Link to="/" className="button">
        К подборке туров
      </Link>
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <CatalogPage /> },
      { path: '/tours/:id', element: <TourPage /> },
      { path: '/shortlist', element: <ShortlistPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
