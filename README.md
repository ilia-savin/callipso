# Callipso Club: tour catalog

A website for **Callipso Club**, a small travel agency. Clients browse hand-picked tours on their phone,
shortlist the ones they like and send the selection to their travel agent, without creating an account.

> **Status:** work in progress. The catalog, tour pages, shortlist and request form UI work.
> The form does not send anything yet: sending it to the agent by email is next (see [Roadmap](#roadmap)).
> All tours in the repo are **fictional sample data**.

<p>
  <img src="docs/screenshots/mobile-catalog.png" alt="Catalog on a phone" width="260">
  &nbsp;
  <img src="docs/screenshots/mobile-tour.png" alt="Tour page on a phone" width="260">
  &nbsp;
  <img src="docs/screenshots/mobile-shortlist.png" alt="Shortlist on a phone" width="260">
</p>

<img src="docs/screenshots/desktop-catalog.png" alt="Catalog on desktop" width="800">

## Features

- **Tour catalog** with country filter and sorting by price or departure date.
- **Filters live in the URL** (`?country=…&sort=date`), so a filtered list can be shared
  and the Back button restores it.
- **Tour page** with dates, duration, board type and a "from" price.
- **Shortlist without an account.** Tap ♡ on any tour. The shortlist is saved in the browser,
  stays in sync across open tabs and survives a reload. A counter in the header and a bottom bar on phones
  keep it one tap away.
- **Share link.** "Share" opens the phone's native share sheet (or copies the link on desktop).
  The link contains tour ids only, no personal data, and opens the same shortlist on any device,
  where it can be saved with one tap.
- **Shortlist page laid out like a cart.** A compact list of tours next to one "next step" panel:
  a summary ("3 tours · from ₽76,900"), the main action (send to an agent) and the secondary one
  (share a link to talk it over with family). On desktop the panel sits beside the list; on phones it
  follows the list, and a bottom button jumps straight to the form until the panel is in view.
- **Request form** in that panel: name, contact (phone, email or Telegram) and an optional comment.
  Validation with accessible error messages (focus moves to the first invalid field, errors are linked
  via `aria-describedby`). Sending is a stub for now, so the form shows "Sent" without contacting anyone.
- **Russian and English.** The language is part of the URL (`/` and `/en/…`), so every page can be
  shared or indexed in either language. The RU/EN switch keeps the current page and filters.
  Tour data (countries, resorts, board, descriptions) is translated too.
- **Mobile-first layout.** Most clients open the site on a phone. One column on phones, three on desktop,
  no horizontal scroll (covered by a test).
- **Clear error states.** A tour that has been taken off sale, a broken link or a network error
  each get a readable message with a way back, instead of a blank screen.
- **Agency branding** taken from the office sign: the CC hexagon monogram (redrawn as SVG),
  plum and gold colours, Cormorant + Onest typefaces.

## Tech stack

| Layer    | Choice                                                                        |
|----------|-------------------------------------------------------------------------------|
| Backend  | Java 25, Spring Boot 4, Maven Wrapper                                         |
| Frontend | React 19, TypeScript, Vite, React Router, plain CSS (no UI framework)         |
| Tests    | JUnit 5 + MockMvc (API), Playwright end-to-end on iPhone 13 (WebKit) and desktop Chrome |

## Design decisions

- **Tour source behind an interface.** Controllers depend on `TourProvider`, not on where tours come from.
  Today it is `SampleTourProvider` with fictional data. Later it can be replaced by a tour aggregator API
  (e.g. Tourvisor) or a database without changing the controller or the frontend (dependency inversion).
- **`Tour` is a Java `record`.** Catalog data is immutable, and records serialise to JSON with no extra code.
- **404 for unknown tours.** Tours go off sale. The API says so explicitly and the UI shows
  "This tour is no longer available" rather than breaking.
- **Self-hosted fonts.** Fonts are bundled via `@fontsource` instead of being loaded from Google Fonts.
  German courts have ruled that embedding Google Fonts can violate the GDPR, because it sends visitors'
  IP addresses to Google.
- **One deployable in production (planned).** The built frontend will be served by Spring Boot,
  so hosting needs a single Java app. In development, Vite proxies `/api` to the backend.
- **Shortlist stores ids, not tour copies.** Prices and availability always come fresh from the API.
  Tours taken off sale show up as "no longer available" with a remove button. Storage access is wrapped
  in try/catch with an in-memory fallback, so private mode or corrupted data never breaks the page.
  Why a share link at all: `localStorage` does not move between devices, is wiped when the browser is
  cleared, and Safari may delete it after about 7 days without a visit.
- **Own typed dictionary instead of an i18n library.** Two languages and about a hundred strings don't need one.
  The English dictionary is typed as the Russian one, so a missing translation fails the build.
  Plurals, dates and prices use the built-in `Intl` API ("1 ночь / 5 ночей", "1 night / 5 nights").
  The API takes `?lang=en`, and the country filter uses ISO codes (`?country=EG`) so it works in both languages.
- **No unnecessary dependencies.** Data fetching is a small `useFetch` hook with request cancellation,
  and styling is plain CSS with design tokens.

## Project structure

```
backend/    Spring Boot REST API (/api/tours, /api/tours/{id}, both take ?lang=ru|en)
frontend/   React + TypeScript single-page app
  e2e/      Playwright tests
docs/       Screenshots
```

## Running locally

Requirements: JDK 25 and Node.js 22.

```bash
# Terminal 1: API on http://localhost:8080
cd backend
./mvnw spring-boot:run

# Terminal 2: website on http://localhost:5173
cd frontend
npm install
npm run dev
```

## Tests

```bash
# Backend unit and API tests
cd backend && ./mvnw test

# End-to-end tests (start both servers automatically)
cd frontend
npx playwright install webkit chromium   # first run only
npm run test:e2e
```

## Roadmap

- [x] Tour catalog with filters and tour page (sample data)
- [x] Shortlist (♡): saved in the browser, plus a shareable link to open it on another device
- [x] Request form UI with validation
- [ ] Sending requests: server-side validation, spam protection, email to the agent
- [ ] Deployment, privacy policy and imprint
- [ ] Admin area for the agent to manage tours and requests
- [ ] CI with GitHub Actions

## Notes

Hotel names, prices and descriptions in this repository are made up for development.
The Callipso Club name and logo belong to the agency.
