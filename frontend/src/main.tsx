import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, Link, Outlet, RouterProvider, ScrollRestoration } from 'react-router'
import '@fontsource-variable/onest'
import '@fontsource-variable/cormorant'
import './styles.css'
import { Logo } from './components/Logo'
import { CatalogPage } from './pages/CatalogPage'
import { TourPage } from './pages/TourPage'

function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="site-header__inner">
          <Link to="/" className="site-header__home" aria-label="Callipso Club — на главную">
            <Logo />
          </Link>
        </div>
      </header>
      <main className="page">
        <Outlet />
      </main>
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
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
