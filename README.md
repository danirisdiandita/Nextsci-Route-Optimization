<div align="center">

# Nextsci

**Open-source optimisation software for operations teams.**

Nextsci is an applied AI and optimisation studio. This repository holds the products we build in the open and the Nextsci website.

[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)](#contribute)

[Products](#products) · [Get started](#get-started) · [Next Router](#next-router) · [Website](#website) · [Add a product](#add-a-product) · [Contribute](#contribute)

</div>

---

## Products

Each product lives in its own top-level folder with everything it needs to run: its apps, its database image, its `compose.yaml`, and its config. You can run, deploy, or delete one product without touching another.

| Product | Folder | What it does | Status |
| --- | --- | --- | --- |
| Next Router | [`next-router/`](next-router/) | Route planning for delivery and field-service teams. Dispatchers plan on the web, a solver builds the routes, and drivers follow them on their phones. | Early. See [Status](#status). |
| Next Scheduler | `next-scheduler/` | Planned. | Not started. |
| Nextsci website | [`landing-page/`](landing-page/) | The studio's public site: landing page, terms, and privacy policy. It is not part of any product deployment. | Deploys to Railway from `main`. |

## Repository layout

```text
.
├── next-router/              Next Router: everything it needs to run
│   ├── backend/              Django API server
│   ├── dashboard/            React dashboard for dispatchers
│   ├── mobile/               Expo driver app
│   ├── db/                   PostgreSQL image with pgvector and PostGIS
│   ├── compose.yaml          The whole product in Docker
│   └── .env.example          Every Next Router config variable
├── landing-page/             Nextsci website (Vite + React, prerendered)
├── scripts/                  Checks and end-to-end tests for every product
├── docs/                     Operator guides, such as creating the first admin
├── .agents/                  Topic guides for AI coding agents
├── .moon/                    moon task runner workspace
├── AGENTS.md                 Commands and conventions for people and agents
├── DESIGNS.md                Design system for the product apps
└── landing-page/DESIGN.md    Design system for the website
```

Every app keeps its own dependencies and lockfile. There is no root package manager. [moon](https://moonrepo.dev) runs tasks across the apps.

## Get started

You need:

- [moon](https://moonrepo.dev) to run tasks across apps.
- Node.js 22 (`.prototools` pins the exact version for moon).
- [uv](https://docs.astral.sh/uv/) (`curl -LsSf https://astral.sh/uv/install.sh | sh`), which installs Python 3.14 for the Next Router API.
- The GDAL library (`sudo apt install gdal-bin` on Debian or Ubuntu, `brew install gdal` on macOS).
- [Docker](https://docs.docker.com/get-docker/) with Compose, for the Next Router database.
- The Android SDK with an emulator (Android Studio installs both) and JDK 17, for the driver app. `ANDROID_HOME` must point at the SDK.

Then pick what to run. Each command installs what its apps need first.

| Command | Starts |
| --- | --- |
| `moon run router:dev` | All of Next Router: its database, API, dashboard, and the driver app on Android |
| `moon run landing-page:dev` | The website |
| `moon run :dev` | Everything above |

| App | Address |
| --- | --- |
| Website | http://localhost:5173 |
| Next Router dashboard | http://localhost:5174 |
| Next Router API | http://localhost:8000 |
| Next Router Metro (driver app bundler) | port 8081 |
| Next Router PostgreSQL | `localhost:${POSTGRES_HOST_PORT}`, 5432 by default |

Before your first Next Router run, create its config file: `cp next-router/.env.example next-router/.env`. Every variable is described in that file.

## Next Router

Teams that deliver parcels, service equipment, or visit customers answer the same question every morning. Which driver visits which stop, in what order, inside each customer's time window? Commercial tools answer it well, but they are closed and charge per driver. Next Router gives the same workflow as software you host yourself:

- Import the day's orders and stops.
- Describe your fleet, with vehicle capacities and driver shifts.
- Let the solver assign stops to drivers and order each route.
- Send each route to the driver's phone and follow progress live.

```mermaid
flowchart LR
	D["Dashboard<br/>next-router/dashboard/"] -->|HTTP API| B["API server<br/>next-router/backend/"]
	M["Driver app<br/>next-router/mobile/"] -->|HTTP API| B
	B --> P[("PostgreSQL<br/>next-router/db/")]
```

| App | Path | Stack |
| --- | --- | --- |
| API server | [`next-router/backend/`](next-router/backend/) | Django 6.1, Python 3.14, PostGIS through GeoDjango |
| Dashboard | [`next-router/dashboard/`](next-router/dashboard/) | React 19, TypeScript, Vite 8, TanStack Router and Query, shadcn/ui |
| Driver app | [`next-router/mobile/`](next-router/mobile/) | Expo SDK 58, React Native, Expo Router |
| Database | [`next-router/db/`](next-router/db/) | PostgreSQL 17 with pgvector and PostGIS |

### Status

> [!NOTE]
> Next Router is at an early stage. You can still shape its core design, so now is a good time to join.

The dashboard already runs the whole dispatcher workflow, but on an in-browser mock server that keeps every table in localStorage. The API server has only accounts and sign-in so far. The driver app is the Expo starter.

| Feature | Dashboard (mock data) | API server | Driver app |
| --- | --- | --- | --- |
| Sign-in | Yes, against the API | Yes | No |
| Depots, vehicles, drivers, and stops | Yes | No | No |
| Stop import from CSV, with address review | Yes | No | No |
| Route solver for capacity and time windows | Yes, a simple deterministic planner | No | No |
| Map and timeline to plan and edit routes | Yes | No | No |
| Send routes to drivers, follow the live day | Yes, simulated | No | No |
| Dispatch agent that sets up and runs the day | Yes, rule-based | No | No |
| Route list and turn-by-turn handoff | No | No | No |
| Proof of delivery with photos and signatures | No | No | No |

The next big step is moving the dashboard's mock tables to real API endpoints. [`.agents/react.md`](.agents/react.md) describes how a mock call moves to the backend.

### Run it in Docker

This runs every Next Router service in containers and needs nothing but Docker.

1. Clone the repository and enter the product folder.

	```bash
	git clone https://github.com/danirisdiandita/Nextsci-Route-Optimization.git
	cd Nextsci-Route-Optimization/next-router
	```

2. Create the config file.

	```bash
	cp .env.example .env
	```

3. Start the stack.

	```bash
	docker compose up --build
	```

4. Open http://localhost:5174. The server has no account yet, so the dashboard asks you to create the master admin. Enter an email address and a password. To create the admin from the server instead, run this command before you open the dashboard:

	```bash
	docker compose exec router-backend python manage.py createsuperuser
	```

5. Use the dashboard as the master admin. To add accounts for your team, follow [Create the master admin and sign in](docs/admin.md).

> [!TIP]
> To open the driver app in Expo Go on your phone, set `HOST_LAN_IP` in `next-router/.env` to your computer's LAN address, such as `192.168.1.20`. Then scan the QR code in the `router-mobile` service logs.

> [!WARNING]
> If PostgreSQL already runs on your computer, port 5432 is taken. Set `POSTGRES_HOST_PORT=5433` in `next-router/.env` before you start the stack.

### Run it without Docker

Use this for faster reloads and a debugger. `moon run router:dev` starts the database container and runs the API and the dashboard on your machine. For the driver app it runs `expo run:android`, which generates `next-router/mobile/android/`, builds a debug APK, starts your first Android emulator if no device is connected, installs the app, and serves it from Metro. The first build takes a few minutes. Later runs reuse the Gradle cache. The dashboard's first visit creates the master admin. To create it from the command line instead, run this task. It applies migrations first, then asks for an email address and a password:

```bash
moon run backend:createsuperuser
```

> [!NOTE]
> The driver app task fails, and stops `router:dev` with it, when no Android device or emulator is available. To use Expo Go on a phone instead, run `cd next-router/mobile && npx expo start` in its own terminal and scan its QR code.

To run one app at a time, use the steps below.

<details>
<summary><strong>API server</strong> (<code>next-router/backend/</code>)</summary>

1. Set the `POSTGRES_*` values in `next-router/.env` for your PostgreSQL server. `docker compose up -d router-db`, run in `next-router/`, starts one.
2. Install the dependencies and run the server.

	```bash
	scripts/backend-venv.sh
	cd next-router/backend
	.venv/bin/pip install -r requirements.txt
	.venv/bin/python manage.py migrate
	.venv/bin/python manage.py runserver
	```

Django reads its settings from environment variables. For local runs, it loads them from `next-router/.env`. Variables already set in the environment take priority.

</details>

<details>
<summary><strong>Dashboard</strong> (<code>next-router/dashboard/</code>)</summary>

```bash
cd next-router/dashboard
npm install
npm run dev
```

The dashboard runs on http://localhost:5174 and sends `/api` requests to http://localhost:8000. Set `API_PROXY_TARGET` to use another address. `npm test` runs the mock server tests.

</details>

<details>
<summary><strong>Driver app</strong> (<code>next-router/mobile/</code>)</summary>

```bash
cd next-router/mobile
npm install
npm run android    # builds and installs the app on an emulator or a connected device
```

`npx expo start` serves the app to Expo Go instead, without a native build.

Install new packages with `npx expo install <package>`, not `npm install`, so versions match the SDK. Read [`next-router/mobile/AGENTS.md`](next-router/mobile/AGENTS.md) before you change native configuration.

</details>

## Website

[`landing-page/`](landing-page/) is the Nextsci website: the landing page, the terms of service, and the privacy policy. It has its own design system in [`landing-page/DESIGN.md`](landing-page/DESIGN.md), and all of its copy lives in `landing-page/src/landing/content.ts`.

```bash
cd landing-page
npm install
npm run dev      # http://localhost:5173
npm run build    # prerenders every page into dist/
```

Set `SITE_URL` at build time to add canonical URLs and a `sitemap.xml`. The `Dockerfile` serves the built site with nginx. Pushes to `main` that touch `landing-page/` deploy it to Railway through [`.github/workflows/landing-railway.yml`](.github/workflows/landing-railway.yml).

## Add a product

A new product, such as `next-scheduler/`, follows the shape of `next-router/`:

1. Create the folder with its apps, and a `compose.yaml` and `.env.example` if it needs services.
2. Register each app as a moon project in [`.moon/workspace.yml`](.moon/workspace.yml), and add a project at the product folder whose `dev` task depends on every app's `dev` task. `next-router/moon.yml` is the example.
3. Add the product's apps to `scripts/check.sh`.
4. Describe the folder and its commands in [`AGENTS.md`](AGENTS.md), and add a row to the [Products](#products) table.

## Contribute

We welcome code, documentation, bug reports, and design feedback. Look for issues labeled [`good first issue`](https://github.com/danirisdiandita/Nextsci-Route-Optimization/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22), or open an issue to discuss a larger idea before you write code.

### Send a pull request

1. Fork the repository and create a branch from `dev`.

	```bash
	git switch dev
	git switch -c feat/short-description
	```

2. Make your change in small, focused commits.
3. Run the full check. It installs, lints, typechecks, tests, and builds every app, and enforces the design, React layout, and docs rules.

	```bash
	./scripts/check.sh
	```

4. Push your branch and open a pull request against `dev`, not `main`.

| Branch | Purpose |
| --- | --- |
| `dev` | Integration branch. All pull requests target `dev`. |
| `main` | Stable releases. Maintainers merge `dev` into `main`. |

### Guidelines

- Keep each pull request to one change. Split unrelated fixes into separate pull requests.
- Add or update tests when you change behavior.
- Never commit secrets. Each product's `.env` is ignored by git, so keep credentials there.
- Describe new commands and folders in [`AGENTS.md`](AGENTS.md). AI coding agents and people both read it.

### Use AI coding agents

[`AGENTS.md`](AGENTS.md) describes the layout and commands, and [`CLAUDE.md`](CLAUDE.md) loads it for Claude Code. Longer topic guides live in [`.agents/`](.agents/): start with [`.agents/README.md`](.agents/README.md).

## License

A license is not yet chosen. Until the repository includes a `LICENSE` file, the default copyright rules apply. Watch the repository for the license announcement before you reuse the code elsewhere.
