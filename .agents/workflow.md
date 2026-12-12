# Make and verify a change

This guide takes a change from a clean checkout to a merged commit on `dev`.

## Set up once

1. Copy the config file: `cp next-router/.env.example next-router/.env`. Set the `POSTGRES_*` values for a running PostgreSQL 17 server with the PostGIS and pgvector extensions. `docker compose up -d router-db` starts one. The user needs the `CREATEDB` permission, because the tests create a throwaway database.
2. Install the GDAL, GEOS, and PROJ system libraries, which Django's GIS support loads at runtime. On Debian or Ubuntu run `sudo apt install gdal-bin`. On macOS run `brew install gdal`. With GDAL older than 3.9, `manage.py check` prints warning `gis.W001`. The warning does not fail a check, and the backend Docker image ships GDAL 3.10.
3. Install [uv](https://docs.astral.sh/uv/): `curl -LsSf https://astral.sh/uv/install.sh | sh`. The backend runs on the Python version in `next-router/backend/.python-version` (3.14), and uv downloads it, so the system `python3` does not matter.
4. Install moon from [moonrepo.dev](https://moonrepo.dev), or set up each app by hand with the commands in `AGENTS.md`.
5. Create the master admin. Open the dashboard: while the server has no admin, it opens **Create the master admin**. Or run `moon run backend:createsuperuser`, which creates `next-router/backend/.venv`, applies migrations, then asks for an email and password. [`docs/admin.md`](../docs/admin.md) has the other ways and how to add more accounts.

## Run the apps

Run `moon run :dev` from the repository root. It installs what each app needs, then starts all three:

| App | Address |
| --- | --- |
| Django API server and admin | http://localhost:8000 |
| Dashboard | http://localhost:5174 |
| Project website | http://localhost:5173 |

The dashboard sends `/api` requests to the API server. To use another address, set `API_PROXY_TARGET` before you start it.

## Branches and commits

Every feature, bug fix, and chore is built in its own git worktree, then merged into the local `dev` branch as soon as it passes the checks. Separate worktrees let several tasks run in parallel without touching each other's files.

**Agents never push and never open pull requests.** The maintainer reviews the local `dev` and pushes it by hand. Every merge and every conflict fix happens in the local `dev` in the main checkout.

**The local `dev` is always the latest version, and `dev` is the default local branch.** The main checkout stays on `dev` at all times: other branches live only in worktrees, and anything that switches the main checkout away switches it back. `origin/dev` can only lag behind the local `dev`, so never pull, reset, or rebase the local `dev` to match it.

1. **Start from the local `dev`.** Check that the main checkout is on `dev` with `git branch --show-current`, and branch from it, never from `origin/dev`. Do not pull. If `git fetch origin && git log dev..origin/dev` shows commits the local `dev` lacks, someone pushed from elsewhere: stop and ask.
2. **Create a worktree for the task.** Name the branch `feat/<short-name>`, `fix/<short-name>`, or `chore/<short-name>`, and put the worktree next to the repository, not inside it:

	```bash
	git worktree add -b feat/<short-name> ../Nextsci-Route-Optimization-worktrees/feat-<short-name> dev
	```

	A new worktree has no `next-router/.env`, `next-router/backend/.venv`, or `node_modules`. Copy `next-router/.env` from the main checkout, then run `moon run :install` inside the worktree. If two worktrees run dev servers at the same time, give each its own ports.
3. **Work and commit in the worktree only.** Run one worktree per task. Never edit the same task in two worktrees, and never commit a task's work in the main checkout.
4. **Merge into the local `dev` when the checks pass.** In the main checkout, merge the branch without pushing anything:

	```bash
	git switch dev
	git merge --no-ff feat/<short-name>
	```

5. **Resolve conflicts in the local `dev`.** If the merge conflicts, fix every conflict right there in the main checkout so that both sides' intent survives, commit the merge, and run `./scripts/check.sh` on the merged `dev`. Never discard the other side's changes to make a conflict go away. If you cannot tell what one side meant, stop and ask.
6. **Clean up.** Remove the worktree with `git worktree remove ../Nextsci-Route-Optimization-worktrees/feat-<short-name>` and delete the branch with `git branch -d feat/<short-name>`. Leave the local `dev` unpushed, and tell the maintainer it is ready to push.

Commits:

- Make small commits. Each commit builds and passes the checks by itself, so a reviewer can read the branch one commit at a time.
- Write the subject as a command in sentence case, at most about 70 characters: `Add vehicle capacity to the fleet API`. Use the body to say why, not what the diff shows.

## Verify the change

Pick every row that matches what you changed. The build passing is never enough by itself.

| You changed | Run | It proves |
| --- | --- | --- |
| Anything | `./scripts/check.sh` | Every app installs, typechecks, builds, and passes the enforced rules and the backend tests |
| Django models, services, or endpoints | `cd next-router/backend && .venv/bin/python manage.py test` | The API behaves as the tests describe. Add a test in the app's `tests/` folder for new behavior |
| Django imports between modules or apps | `cd next-router/backend && .venv/bin/lint-imports` | The layering and the domain order still hold |
| Dashboard sign-in, sessions, `src/features/auth/api.ts`, the routes in `src/app/router.tsx`, the sidebar shell, or any dashboard screen | `./scripts/e2e-dashboard.sh <dir>`, once with `COLOR_SCHEME=light` and once with `COLOR_SCHEME=dark` | The first visit creates the master admin and closes that screen for good, sign-in, wrong-password errors, reloads, token refresh, URL routing (deep links, the sign-in redirect and its same-origin check, back, reload, not-found), the sidebar (collapse, persistence, sections, phone sheet), the theme switch in the shell header, and sign-out work in Chrome against the real API server. Then `scripts/e2e/tour.mjs` opens every screen on the mock data, resets the demo data from the user menu, edits a depot and reloads, and opens the agent panel. `scripts/e2e/setup.mjs` walks manual setup with real typing: the checklist, a depot, drivers, the defaults, vehicles, and the delete rules. `scripts/e2e/stops.mjs` imports a CSV, fixes addresses, and edits stops. `scripts/e2e/routes.mjs` plans, edits the timeline, sends, and runs the live day. `scripts/e2e/assistant.mjs` walks the agent's first day on Today: describe, confirm, review the orders, plan, change a route by asking, send, and the live day. The screenshots in `<dir>` show every screen in that theme. Open them and look |
| The dashboard mock server in `next-router/dashboard/src/api/mock/` | `cd next-router/dashboard && npm test` | CRUD, the delete rules, the planner, the import, sending, and the live clock behave as `tests/mock.test.ts` describes. Add a test there for new mock behavior |
| Any screen in the dashboard or the website | `node scripts/screenshot.mjs <url> <file.png> 1280` and again with `390` | The screen renders at desktop and phone width without sideways scrolling. Open the images and look at them |
| `design.css` | Screenshots of both apps | A shared change shows up in both apps |
| `next-router/compose.yaml` or a `Dockerfile` | `docker compose up --build` in `next-router/` on a machine with Docker | The stack starts. If you could not run Docker, say so in the pull request |

`scripts/e2e-dashboard.sh` creates a throwaway database with no users, uses ports 8777, 5199, and 9333, and removes everything when it exits. Set `E2E_API_PORT`, `E2E_DASHBOARD_PORT`, and `E2E_CHROME_PORT` to run two copies at once, such as from two worktrees. `scripts/e2e/first-admin.mjs` runs first and creates the master admin through the dashboard, and the other scripts sign in with that account.

## Report the result

In the pull request or your final message:

- List the checks you ran and their results.
- Name anything you did not verify, and why.
- Mark numbers as measured, and estimates as estimates.

## Write docs

Docs here are read by people and by agents. Follow these rules:

- Lead with what the reader can do. Put commands in code blocks.
- Use sentence-case headings, short sentences, and one idea per sentence.
- Write instructions as commands: "Run", "Add", "Open".
- Describe what exists. Mark planned work as planned.
- Use real file names, commands, and flags, not descriptions of them.
- Add no emojis and no filler.
