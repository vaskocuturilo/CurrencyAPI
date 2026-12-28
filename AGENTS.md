# CurrencyAPI

Project overview and working guide for contributors and AI coding agents.

## Overview

**CurrencyAPI** is an open-source exchange-rate platform covering 217 currencies aggregated from 4 central bank providers (rates updated daily):
- **Banca d'Italia (BDI)** (1999–present)
- **European Central Bank (ECB)** (1999–present)
- **Banca Națională a României (BNR)** (2005–present)
- **Bank for International Settlements (BIS)** (1900–present)

Public API (per `README.MD`): `https://www.api.openrates.dev/`

The repository contains:
1. **Backend (`backend/`)** — Go REST API with PostgreSQL storage, Redis caching, daily cron updates, and rate limiting.
2. **Frontend (`frontend/`)** — React + Vite + Tailwind CSS v4 landing page and interactive live currency converter.
3. **E2E Tests (`tests/`)** — Playwright test suite using Page Object Model.
4. **Reverse Proxy & Observability (`nginx_config/`, `infrastructure/`, `docker-compose.yml`)** — Nginx edge proxy plus Prometheus, Loki, Tempo, Alloy, Grafana, and Watchtower.
5. **Kubernetes (`k8s/`)** — Deployment and service manifests (`currency-deployment.yaml`, `currency-service.yaml`).

---

## Architecture

```mermaid
flowchart LR
    Browser[Browser] --> Nginx["Nginx (80:8080)"]
    Nginx -->|"/"| Frontend["Frontend (8080)"]
    Nginx -->|"/api/ & /backend/"| API["Go API (8091)"]
    API --> Redis["Redis 8 (6379, 15m TTL)"]
    API --> Postgres["Postgres 18 (5432)"]
    Cron["Daily Cron Job"] --> Providers["BDI / ECB / BNR / BIS"]
    Providers --> Postgres
    API -.-> Obs["Prometheus / Loki / Tempo / Alloy / Grafana"]
```

---

## Repository Structure

```text
CurrencyAPI/
├── backend/                  # Go 1.26 REST API service
│   ├── cmd/main.go           # Entry point
│   ├── internal/
│   │   ├── app/              # Startup, Postgres/Redis init, router, graceful shutdown
│   │   ├── config/           # Env-based config
│   │   ├── controller/       # HTTP handlers (CurrencyController)
│   │   ├── cron/             # Job scheduler (JobManager)
│   │   ├── handlers/         # CORS middleware, currency handler state
│   │   ├── jobs/             # Daily currency update job
│   │   ├── middleware/       # Rate limiter
│   │   ├── models/           # CurrencyResponse & validation
│   │   ├── providers/        # Aggregator + BDI, ECB, BNR, BIS clients
│   │   ├── repository/       # Postgres + Redis cached repository (15m TTL)
│   │   └── service/          # CurrencyService business layer
│   ├── migrations/           # SQL migrations (golang-migrate)
│   ├── pkg/logger/           # Logger setup
│   ├── Dockerfile
│   └── go.mod
├── frontend/                 # React 19 + Vite 8 + Tailwind v4 app
│   ├── src/
│   │   ├── main.jsx
│   │   ├── index.css         # Tailwind v4 @theme tokens & ticker animation
│   │   ├── App.jsx           # Top-level composition shell (~31 lines)
│   │   ├── config/           # constants.js (env endpoints, GitHub repo & cache TTLs)
│   │   ├── data/             # browsers.js, currencies.js, content.js
│   │   ├── utils/            # currency.js (fallback rate, input validation, formatting)
│   │   ├── services/         # currencyApi.js, githubApi.js (localStorage TTL + backoff)
│   │   ├── hooks/            # useExchangeRate.js, useGitHubStars.js, useRatesPreview.js
│   │   └── components/
│   │       ├── CookieConsentModal.jsx
│   │       ├── common/       # InstallButtons.jsx
│   │       ├── converter/    # HeroPreviewCard.jsx, CurrencyTicker.jsx
│   │       ├── layout/       # Header.jsx, Footer.jsx
│   │       └── sections/     # Hero, Features, HowItWorks, Browsers, Faq, GitHub, Install
│   ├── nginx.conf            # Static SPA serving inside frontend container
│   ├── vite.config.js        # Dev server (:8080) + /api proxy
│   ├── eslint.config.js      # ESLint 10 (react-hooks v7, react-refresh)
│   └── Dockerfile
├── tests/                    # Playwright E2E tests (TypeScript)
│   ├── playwright.config.ts
│   └── tests/                # *.spec.ts + pages/ Page Object Models
├── infrastructure/           # alloy, grafana, loki, prometheus, tempo configs
├── nginx_config/nginx.conf   # Edge reverse proxy, CSP, gzip, rate limiting
├── k8s/                      # Kubernetes deployment & service manifests
├── docker-compose.yml        # Full stack (postgres, api, frontend, redis, observability, nginx, watchtower)
├── Makefile                  # Docker Compose helper targets
├── redis.conf                # Redis config mounted read-only into container
└── README.MD                 # Public API overview
```

---

## Backend Details (`backend/`)

- **Tech stack:** Go `1.26.0`, Gin `v1.12`, PostgreSQL `18`, Redis `8`, `golang-migrate`, `go-cron`, `tollbooth` (20 req/s limiter), Prometheus client.
- **Startup flow** (`internal/app/app.go`):
  1. Open and ping PostgreSQL.
  2. Apply SQL migrations automatically.
  3. Connect to Redis (gracefully continues without cache if unreachable).
  4. Wrap Postgres repository with Redis cache (`15m` TTL).
  5. Fetch initial daily exchange rates from providers (fallback to DB if external APIs fail).
  6. Register and start the daily cron update job.
  7. Start HTTP server with graceful shutdown (`5s` timeout).
- **HTTP Endpoints:**
  - `GET /health` — returns `200 OK`
  - `GET /api/v1/currencies` — returns all current exchange rates (JSON array)
  - `GET /api/v1/currencies?scope=<ISO-4217>` — returns rate for a specific currency (e.g., `USD`), `404` if not found
- **Response model (`models.CurrencyResponse`):**
  ```json
  {
    "date": "YYYY-MM-DD",
    "base": "EUR",
    "quote": "USD",
    "rate": 1.0823
  }
  ```

---

## Frontend Details (`frontend/`)

- **Tech stack:** React `19.3`, Vite `8.3`, Tailwind CSS `v4` (`@tailwindcss/vite`), `lucide-react`, ESLint `10`.
- **Environment variables:**
  - `VITE_BASE_URL` — optional API base URL prefix (trailing slashes stripped; empty defaults to same-origin `/api/v1/currencies`).
  - `VITE_API_PROXY_TARGET` — Vite dev server proxy target for `/api` (defaults to `http://localhost:8091`).
- **Key behaviors:**
  - **Live Converter (`HeroPreviewCard`):** Uses `useExchangeRate` with `AbortController` cleanup. Tracks `{ pairKey, rate, source }` state to avoid synchronous `setState` inside `useEffect` (`eslint-plugin-react-hooks` v7). Displays `getFallbackRate(from, to)` while loading and formats `JPY`/`KRW` with 0 decimal places.
  - **Rates Online preview (`GitHubSection`):** Uses `useRatesPreview` and shares `fetchCurrencies(signal)` from `services/currencyApi.js`.
  - **GitHub Stars (`githubApi.js` + `useGitHubStars.js`):** Caches responses in `localStorage` (`github_stars:<repo>`) for 1 hour, deduplicates in-flight requests (including React `<StrictMode>`), and enforces cooldown backoff using `x-ratelimit-reset` (or 15-minute fallback) on `403`/`429` responses. Falls back to `GITHUB_FALLBACK_STARS` (`"2,223"`).
  - **Cookie Consent (`CookieConsentModal.jsx`):** Uses `localStorage` key `cookie_consent` wrapped in `try/catch`; renders after a 1s delay if unset.
- **Conventions:**
  - Keep components modular under `src/components/{common,converter,layout,sections}/`.
  - Keep React component exports separate from non-component exports (`react-refresh` ESLint rule).
  - App modules use 4-space indentation, double quotes, and semicolons (`CookieConsentModal.jsx` uses 2 spaces).

---

## Infrastructure & Proxy

- **Edge Nginx (`nginx_config/nginx.conf`):**
  - Exposes port `80` → container `8080`.
  - Proxies `/` → `frontend:8080`, `/api/` → `api:8091/api/`, `/backend/` → `api:8091/`.
  - Rate limits requests (`1r/s`, `burst=20 nodelay`, HTTP `429`).
  - Sets security headers including CSP (`connect-src 'self' https://api.github.com;`, Google Fonts allowed).
- **Docker Compose services:** `postgres`, `api`, `frontend`, `redis`, `redis-insight`, `prometheus`, `loki`, `tempo`, `alloy`, `grafana`, `nginx`, `watchtower`.
- **Observability ports (bound to `127.0.0.1`):** Prometheus `9090`, Loki `3100`, Tempo `3200`, Alloy `9080`/`4317`/`4318`, Grafana `3000`.

---

## Common Commands

### Frontend (`cd frontend`)
```bash
npm run dev       # Vite dev server on http://localhost:8080 (proxies /api to :8091)
npm run lint      # ESLint (react-hooks v7, react-refresh)
npm run build     # Production build to dist/
npm run preview   # Preview production build on :8080
```

### Backend (`cd backend`)
```bash
go test ./...     # Run unit tests across providers, repo, service, controller, handlers, jobs, migrations
go build ./...    # Verify Go compilation
```

### E2E Tests (`cd tests`)
```bash
npx playwright test   # Runs chromium, firefox, webkit against http://localhost:8080 (auto-starts frontend dev server)
```

### Docker Compose / Makefile (repo root)
```bash
docker-compose up -d     # Start full stack
docker-compose down      # Stop stack
make logs                # Tail last 200 log lines
```
*(Note: `Makefile` also references a `nexus` service in `up`/`infra` targets that is not currently defined in `docker-compose.yml`.)*

---

## Notes & Guardrails

- **Route discrepancy:** `README.MD` references `/v1/currencies`, while the Go router in `backend/internal/app/app.go` actually mounts `/api/v1/currencies` (and `/health`).
- **Secrets:** Never read, print, or commit `.env` files (`./.env`, `backend/.env`). Never expose private tokens (such as a GitHub PAT) via Vite `VITE_*` variables in the frontend bundle.
- **No frontend unit test runner:** `frontend/package.json` has `lint` and `build`, while UI tests live in `tests/` (Playwright).
