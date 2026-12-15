# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor, etc.) working in this repository.

## Project

Next Router is the open-source route planning and optimisation platform by Nextsci, similar in scope to OptimoRoute. Dispatchers plan routes on the web, the backend solves them, and drivers run them on mobile. The repository is organised by product. `next-router/` holds everything Next Router runs on, and later products such as `next-scheduler/` get a folder of the same shape. `landing-page/` is the Nextsci website. Each app has its own dependencies and lockfile, and there is no root package manager.

## Repository layout

- `next-router/backend/` — Django 6 API on PostgreSQL with PostGIS, through GeoDjango (`config/` is the project package; `config/tests/` checks that PostGIS and pgvector answer queries). Python 3.14, pinned in `next-router/backend/.python-version`, in a venv at `next-router/backend/.venv` that `scripts/backend-venv.sh` creates with uv; deps pinned in `requirements.txt`. Settings come from environment variables, loaded from `next-router/.env` for local runs.
  - `config/settings/` — `base.py` shared, `dev.py` (default, DEBUG on), `prod.py` (DEBUG off, requires `DJANGO_SECRET_KEY`, HTTPS-only). Select with `DJANGO_SETTINGS_MODULE`.
  - `apps/<app>/` — one Django app per domain in a fixed layout (`models.py`, `services.py`, `selectors.py`, `api/`, `tests/`). Create apps with `scripts/new-backend-app.sh <name>`. Layout, import rules, and the planned domain map: `.agents/backend.md`.
  - `.importlinter` — import contracts that `lint-imports` checks; `requirements-dev.txt` adds dev tools on top of `requirements.txt`.
  - `apps/accounts/` — email-login custom `User` (`AUTH_USER_MODEL = "accounts.User"`) and JWT auth.
  - API is versioned under `/api/v1/`. Auth: `POST auth/token/` (email, password → access, refresh), `POST auth/token/refresh/`, `GET auth/me/`, and `auth/first-admin/` (`GET` → `needs_admin`, true until an active superuser exists; `POST` email, password → access, refresh for a new superuser, 409 once one exists; both open without a token). DRF requires a JWT bearer token by default.
- `next-router/dashboard/` — Vite + React + TypeScript dispatcher app that self-hosters deploy. Opens on sign-in, or on `/create-admin` while the server has no superuser, and has no landing page. Calls the API on its own origin (`/api`); in development Vite proxies `/api` to Django (`API_PROXY_TARGET`, default `http://localhost:8000`). Only sign-in and creating the master admin use the API today: depots, vehicles, drivers, stops, plans, and the agent conversation come from a mock server in `src/api/mock/` that keeps every table in localStorage (`nextsci.mock.v1`). A first visit starts empty and opens the setup checklist; the user menu's **Reset demo data** loads a sample Yogyakarta kitchen and **Start empty** clears it. Every screen has a URL: `/sign-in`, `/create-admin`, `/today`, `/onboarding`, `/routes` (with `/routes/new`, `/routes/timeline`, `/routes/live`), `/stops` (with `/stops/new`, `/stops/import`, `/stops/import/$importId`, `/stops/review`, `/stops/$orderId`), `/drivers` (with `/drivers/new`, `/drivers/vehicles`, `/drivers/$driverId`), and `/depots` (with `/depots/new`, `/depots/$depotId`). `/` opens `/onboarding` until a plan exists, then `/today`. `src/app/` holds the TanStack Router route tree and its sign-in guards (`router.tsx`) and the signed-in shell (`shell/AppShell.tsx`: sidebar sections in `shell/sections.ts`, header slots, and the **Agent** button that opens the dispatch agent panel). How to add a screen: the Routing section of `.agents/react.md`; how the mock works and how a call moves to `fetch`: its Mock server section. Each domain lives in `src/features/<name>/` (`auth`, `onboarding`, `routes`, `stops`, `drivers`, `depots`, `assistant`): its calls in `api.ts`, its hooks and TanStack Query in `hooks/`, its screens in `components/`. Shared code: domain types in `src/api/types.ts`, shadcn/ui components on Tailwind CSS v4 in `src/components/ui/`, other shared components in `src/components/` (`RouteMap`, `Timeline`, `HeaderSlot`, `ConfirmDialog`, `FormField`, `EmptyState`), shared hooks in `src/hooks/` (data several features read, such as `useDrivers` and `useCurrentPlan`, and `useWorkspaceMutation`; the persisted theme choice is a zustand store in `src/hooks/useTheme.ts`, and the language choice one in `src/hooks/useLocale.ts`), and query keys in `src/lib/queryKeys.ts`. The dashboard speaks English and Indonesian: a first visit follows the browser's language, and a language dropdown with a flag beside each language (`src/components/LanguageToggle.tsx`, flags in `public/flags/`) switches it from the header, the sign-in screen, and the user menu on phones. Each folder keeps its copy in a `messages.ts` table read with `useMessages` (the Copy and languages section of `.agents/react.md`). The mock server and its agent still answer in English. `npm test` runs the mock server tests in `tests/`. npm. The Vite dev server answers every path with `index.html`. A production static host must do the same for any path that is not a file, or deep links and reloads return 404.
- `landing-page/` — Vite + React + TypeScript public website for Nextsci, an applied AI and optimisation studio, with Next Router as its open-source product. Landing page in `src/landing/`, copy in `src/landing/content.ts`. Speaks English (default, at `/` and also `/en/`) and Indonesian (under `/id/`): `src/i18n.ts` holds `Locale`, each locale's name and flag (`public/flags/<locale>.svg`, the same files as the dashboard's), the path prefix of each locale, and `localeHref`, which puts a site path such as `/#work` under the current locale. The nav's language menu is a `<details>` dropdown of links to the same page in each language. Picking one saves it in a persisted zustand store (`src/hooks/useLocalePreference.ts`), and `src/main.tsx` sends an unprefixed path to the saved language before hydrating; `/en/` and `/id/` paths never redirect. `content.ts` and `legal.ts` export one dictionary entry per locale typed as the English one, so a missing Indonesian string fails the typecheck. Its own design system, light only, in `landing-page/DESIGN.md`; tokens in `src/site.css`. Not part of a self-hosted deployment. npm.
  - `src/pages.ts` lists every page (`/`, `/terms/`, `/privacy/`) in each locale, plus the English copies under `/en/`, with its path, locale, title, and description (titles and descriptions come from `content.ts`). `pageFromPath` returns the page and locale for a URL. `npm run build` prerenders each one: `src/entry-server.tsx` renders `App` for a page and locale, and `scripts/prerender.mjs` writes it into `dist/<path>/index.html`, which `src/main.tsx` then hydrates. To add a page, add its English path to `englishPaths` in `pages.ts`, its title and description to `meta` in `content.ts` for every locale, and its entry to the `body` table in `src/App.tsx`. Code that runs on import must not touch `window` or `document`, because it also runs in Node at build time. The prerender sets `<html lang>`, the title, and the description of each page. Set `SITE_URL` at build time to add the canonical URL (the `/en/` copies point at the unprefixed path), `hreflang` alternates, and `sitemap.xml`.
  - `src/landing/legal.ts` holds the terms of service and privacy policy text. Each document exists in English and Indonesian: change both together and update both `updated` dates, and keep the privacy policy true: it says the website has no analytics or cookies and the software sends no telemetry.
  - `Dockerfile` builds the prerendered site and serves it with nginx (`nginx.conf.template`, listens on `$PORT`, default 8080). nginx redirects `/id` and `/en` to their trailing-slash folders, and uppercase or mixed-case `/ID...` and `/EN...` to lowercase.
- `.github/workflows/landing-railway.yml` — deploys only `landing-page/` to Railway on pushes to `main` that touch it, or by hand. Needs the repository secrets `RAILWAY_TOKEN` (a project token) and `RAILWAY_LANDING_PAGE_SERVICE_ID`.
- `next-router/dashboard/src/design.css` — the dashboard's design tokens (each color a `light-dark()` pair), base styles, and shared components. `landing-page/src/site.css` is the website's token file. `scripts/check-design.sh` allows raw colors only in these two files.
- `scripts/check-design.sh` — enforces the UI rules in `.agents/ui.md`; `scripts/check.sh` runs it
- `scripts/check-react.sh` — enforces the React code layout in `.agents/react.md`; `scripts/check.sh` runs it
- `next-router/dashboard/AGENTS.md`, `landing-page/AGENTS.md` — per-app pointers to the rules below, loaded by agents working inside each app
- `scripts/app-icons.sh` — renders the driver app's icon, splash, favicon, and Android adaptive layers into `next-router/mobile/assets/images/` from the shared mark in `next-router/dashboard/public/favicon.svg`; rerun it after the mark changes (needs Inkscape and ImageMagick)
- `scripts/screenshot.mjs` — full-page screenshot of a running app at an exact width, including widths under 500px
- `scripts/e2e/theme.mjs` — end-to-end test of the dashboard's System, Light, and Dark theme switch against a running app
- `scripts/e2e/language.mjs` — end-to-end test of the dashboard's language dropdown on the sign-in screen: the browser-language default, the listed languages and their flags, both choices, a reload, and a bad saved value
- `scripts/e2e/website.mjs` — end-to-end test of the website against a running build or dev server: hero and its animated scenes, section anchors, industry tabs, story rail, legal pages, the Indonesian pages under `/id/` with the language menu, the saved language choice and its redirect, and console errors
- `scripts/e2e-dashboard.sh` — end-to-end dashboard test in Chrome against a throwaway database with no users: creating the master admin on the first visit, sign-in, URL routing (deep links, the sign-in redirect, back, reload, not-found), the sidebar, the theme switch and the language dropdown, and sign-out, then a tour of every screen on the mock data with a screenshot of each (`COLOR_SCHEME=light|dark` sets the screenshots' theme; `E2E_API_PORT`, `E2E_DASHBOARD_PORT`, `E2E_CHROME_PORT` move it off the default ports); drives `scripts/e2e/first-admin.mjs` (the first visit, which creates the admin the other scripts sign in with), `scripts/e2e/language.mjs`, `scripts/e2e/signin.mjs`, `scripts/e2e/tour.mjs`, `scripts/e2e/stops.mjs` (stop import, address review, and stop CRUD), `scripts/e2e/setup.mjs` (checklist, depot, driver, and vehicle CRUD), `scripts/e2e/routes.mjs` (plan, timeline edit, send, and the live day), and `scripts/e2e/assistant.mjs` (the dispatch agent's first day, from a description to the live day)
- `scripts/check-docs.sh` — fails when a doc in `.agents/` is not indexed or a relative markdown link breaks; `scripts/check.sh` runs it
- `next-router/mobile/` — Expo (SDK 58) + Expo Router React Native app for drivers. npm. Read `next-router/mobile/AGENTS.md` before touching it.
- `next-router/compose.yaml` — runs Postgres (built from `next-router/db/Dockerfile`), backend, dashboard, and the Expo dev server together. Run `docker compose` from `next-router/`.
- `next-router/pgdata/` — the `router-db` data, bind-mounted by `next-router/compose.yaml`. Gitignored, and owned by the container's postgres user, so git and your user cannot read it. Delete it (with `sudo`) to start from an empty database. A `pgdata/` created before PostGIS was added keeps its data but lacks the extension: run `docker compose up -d --build router-db`, then `docker exec router-db psql -U <POSTGRES_USER> -d <POSTGRES_DB> -c 'CREATE EXTENSION IF NOT EXISTS postgis;'`, and the same with `-d template1`.
- `next-router/geocoder/pelias.json` — config for the self-hosted Pelias geocoder (from [pelias/docker](https://github.com/pelias/docker)). Its `pelias-*` services in `next-router/compose.yaml` sit behind the `geocoder` profile (the one-shot importers behind `geocoder-import`), so a plain `docker compose up` never starts them. Nothing calls it yet.
- `scripts/geocoder.sh` — loads the data that `next-router/geocoder/pelias.json` names and starts only the `pelias-*` containers: Who's On First admin areas for Indonesia, plus the openstreetmap.fr OpenStreetMap extract for Yogyakarta, its venues and addresses and, through `polylines`, its streets (change `imports.openstreetmap.download` and `import` there for another region). Each stage skips work already done, and each import job leaves a marker in `next-router/pelias-data/imported/`, so a rerun imports only the jobs that have not finished; `PELIAS_REIMPORT=1` rebuilds the index. Who's On First has polygons for Indonesian kabupaten but almost none for kecamatan or desa, so streets carry a county and no locality: query with `/v1/search/structured?address=<street>&county=<kabupaten>`, put a house number before the street or drop it (`No 4` breaks the match), and leave out kecamatan and desa. The API answers on `PELIAS_API_PORT` (default 4000), for example `curl 'localhost:4000/v1/search?text=Malioboro'`
- `next-router/pelias-data/` — the geocoder's downloads, Elasticsearch index, and placeholder database. Gitignored. Delete it to load again from scratch
- `next-router/db/Dockerfile` — the `router-db` image: `pgvector/pgvector:pg17` plus the PostGIS 3 package
- `next-router/db/init/` — SQL that the `router-db` service runs once when `pgdata/` is empty; enables the `vector` and `postgis` extensions in the app database and in `template1`
- `next-router/.env.example` — every Next Router config variable; copy to `next-router/.env` (gitignored), which compose, Django, and `scripts/e2e-dashboard.sh` read
- `.moon/workspace.yml`, `landing-page/moon.yml`, `next-router/moon.yml` (the `router` project: `db` and an aggregate `dev`), `next-router/backend/moon.yml`, `next-router/dashboard/moon.yml`, `next-router/mobile/moon.yml` — moon task runner config
- `.prototools` — pins node for proto, which moon puts first on task PATH
- `scripts/backend-venv.sh` — creates `next-router/backend/.venv` with uv on the Python version in `next-router/backend/.python-version`, downloading that Python if needed, and recreates a venv on any other version. The moon `backend:install` task and `scripts/check.sh` call it
- `scripts/check.sh` — installs, typechecks, and builds all four apps; run before declaring work done
- `README.md` — project overview
- `docs/admin.md` — how-to for creating the master admin (Django superuser), signing in to the dashboard, and adding accounts. Update it when account or sign-in behavior changes.
- `AGENTS.md` — this file; the single source of truth for agent instructions
- `CLAUDE.md` — imports this file for Claude Code
- `.agents/` — agent rules, workflow, and lessons; index in `.agents/README.md`. Every agent reads all of it before any task
- `plan/` — gitignored, local to each person's main checkout: every task's plan and progress, kept by the rule in `.agents/plan.md`

## Agent docs

Detailed guidance lives in `.agents/`. **Read every file in `.agents/` before you start any task**, whatever its area. Start with [.agents/README.md](.agents/README.md): it holds the rules for every change, says which doc covers which area, and lists every enforced check. The files:

- [.agents/workflow.md](.agents/workflow.md) — set up, run the apps, branch and commit, and verify each kind of change. Read it before your first change.
- [.agents/plan.md](.agents/plan.md) — plan every task in the gitignored `plan/` folder: the task in `plan/todo/`, its numbered steps in `plan/steps/`, finished steps in `plan/steps-done/`, and the finished task in `plan/done/`. Do it for every task.
- [.agents/lessons.md](.agents/lessons.md) — mistakes this project already made, with the symptom, the cause, and the fix. Read the section for your area.
- [DESIGNS.md](DESIGNS.md) — the dashboard and driver app design system: colors, type, and components. Read it before any UI work in `next-router/dashboard/` or `next-router/mobile/`.
- [landing-page/DESIGN.md](landing-page/DESIGN.md) — the website design system: ink, paper, and one signal orange, Geist type, squared buttons, and each landing section. Read it before any UI work in `landing-page/`.
- [.agents/ui.md](.agents/ui.md) — design rules for the website and the dashboard, and how to verify UI work. Read it before changing `landing-page/src/` or `next-router/dashboard/src/`.
- [.agents/backend.md](.agents/backend.md) — Django layout: one app per domain, `api` → `services`/`selectors` → `models`, the domain dependency order, and the planned apps. Read it before changing `next-router/backend/`.
- [.agents/react.md](.agents/react.md) — React code layout for the Vite apps: one folder per feature in `src/features/`, custom hooks and TanStack Query only in hook folders, server calls only in API modules, and no imports between features. Read it before writing React code in `next-router/dashboard/` or `landing-page/`.

## Commands

Verify everything: `./scripts/check.sh`

Run all of Next Router: `moon run router:dev`. It starts `router-db` with `docker compose up -d --wait` (so needs Docker), then the backend (:8000), dashboard (:5174), and the driver app through `npm run android` (`expo run:android`: generates the gitignored `next-router/mobile/android/`, builds a debug APK, boots the first emulator if no device is connected, installs, and serves from Metro on :8081). Needs the Android SDK (`ANDROID_HOME`) and JDK 17; with no device or emulator the mobile task fails and stops the rest. For Expo Go, run `npx expo start` in `next-router/mobile/` on its own. Run everything, the website (:5173) included: `moon run :dev`. Each project's `install` task runs first: it creates `next-router/backend/.venv` and installs `requirements.txt`, and runs `npm ci` in `next-router/dashboard/` and `landing-page/` when `package-lock.json` changed. Needs a running PostgreSQL configured in `next-router/.env`.

Apply migrations: `moon run backend:migrate`. Create the master admin: open the dashboard on a server with no superuser, or run `moon run backend:createsuperuser` (installs and migrates first, then prompts for email and password; add `-- --noinput` with `DJANGO_SUPERUSER_EMAIL` and `DJANGO_SUPERUSER_PASSWORD` set to skip the prompts).

Whole stack in Docker, from `next-router/`: `cp .env.example .env && docker compose up --build`. Ports: backend 8000, dashboard 5174, Metro 8081, Postgres `POSTGRES_HOST_PORT` (default 5432). Set `HOST_LAN_IP` in `next-router/.env` so Expo Go on a phone can reach Metro. Services and containers are named `router-db`, `router-backend`, `router-dashboard`, and `router-mobile`. Database only: `docker compose up -d router-db`.

Backend (`cd next-router/backend`):
- Setup: install GDAL (`sudo apt install gdal-bin`, or `brew install gdal`), install [uv](https://docs.astral.sh/uv/) (`curl -LsSf https://astral.sh/uv/install.sh | sh`), then `../../scripts/backend-venv.sh && .venv/bin/pip install -r requirements.txt`, then fill the `POSTGRES_*` values in `next-router/.env` for a running Postgres with PostGIS and pgvector
- Migrate: `.venv/bin/python manage.py migrate`
- Run: `.venv/bin/python manage.py runserver`
- Check: `.venv/bin/python manage.py check`
- Import rules: `.venv/bin/lint-imports` (needs `pip install -r requirements-dev.txt`)
- New app: `scripts/new-backend-app.sh <name>` (from the repository root)
- Test: `.venv/bin/python manage.py test` (creates a throwaway test DB, so the Postgres user needs CREATEDB)
- Add a dependency: `.venv/bin/pip install <pkg>`, then add `<pkg>==<version>` by hand to `requirements.txt` (runtime) or `requirements-dev.txt` (tools). Do not `pip freeze` into `requirements.txt`: the venv also holds the dev tools.

Dashboard (`cd next-router/dashboard`):
- Setup: `npm install`
- Run: `npm run dev` (http://localhost:5174; needs the backend on :8000 for sign-in)
- Lint: `npm run lint` (oxlint)
- Build + typecheck: `npm run build`
- Test the mock server: `npm test`

Landing page (`cd landing-page`):
- Setup: `npm install`
- Run: `npm run dev`
- Lint: `npm run lint` (oxlint)
- Build + typecheck: `npm run build`

Mobile (`cd next-router/mobile`):
- Setup: `npm install`
- Run on Android: `npm run android` (`expo run:android`, a native debug build). Expo Go: `npx expo start`
- Typecheck: `npx tsc --noEmit`
- Add a dependency: `npx expo install <pkg>` (never plain `npm install`)

## Conventions

The rules for every change are in `.agents/README.md`. In short:

- The local `dev` is always the latest version and the default branch: keep the main checkout on it, and never pull, reset, or rebase it to match `origin/dev`. Merge finished work into the local `dev` and resolve conflicts there. Never push and never open a pull request: the maintainer pushes `dev` by hand (`.agents/workflow.md`, Branches and commits).
- Plan every task in `plan/` (`.agents/plan.md`): todo, steps, steps-done, done.
- Keep changes small and focused; don't add unrelated refactors.
- Add or update tests alongside behaviour changes.
- Don't commit secrets, credentials, or large data files.
- Document new commands and structure in this file when you add them.
