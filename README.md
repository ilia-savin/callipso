# Callipso Club: tour catalog

A website for **Callipso Club**, a small travel agency. Clients browse hand-picked tours on their phone,
shortlist the ones they like and send the selection to their travel agent, without creating an account.

> **Status:** work in progress. The catalog and tour pages work. The shortlist and request form are next
> (see [Roadmap](#roadmap)). All tours in the repo are **fictional sample data**.

<p>
  <img src="docs/screenshots/mobile-catalog.png" alt="Catalog on a phone" width="260">
  &nbsp;
  <img src="docs/screenshots/mobile-tour.png" alt="Tour page on a phone" width="260">
</p>

<img src="docs/screenshots/desktop-catalog.png" alt="Catalog on desktop" width="800">

## Features

- **Tour catalog** with country filter and sorting by price or departure date.
- **Filters live in the URL** (`?country=…&sort=date`), so a filtered list can be shared
  and the Back button restores it.
- **Tour page** with dates, duration, board type and a "from" price.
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
- **No unnecessary dependencies.** Data fetching is a small `useFetch` hook with request cancellation,
  and styling is plain CSS with design tokens.

## Project structure

```
backend/    Spring Boot REST API (/api/tours, /api/tours/{id})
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
- [ ] Shortlist (♡): saved in the browser, plus a shareable link to open it on another device
- [ ] Request form: the client sends the shortlist, the agent gets an email
- [ ] Deployment, privacy policy and imprint
- [ ] Admin area for the agent to manage tours and requests
- [ ] CI with GitHub Actions

## Notes

Hotel names, prices and descriptions in this repository are made up for development.
The Callipso Club name and logo belong to the agency.
