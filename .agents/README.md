# Agent docs

This folder holds the rules for working in this repository. [`AGENTS.md`](../AGENTS.md) at the root gives the layout and the commands. The files here give the rules for each area, the way to verify a change, and the mistakes that this project already made once.

Read `AGENTS.md` first. Then read this file and every other doc in this folder before you start any task. The table below says which doc matters most for each area.

## Rules for every change

1. **Read every doc in this folder before you start a task.** The table below names the one that matters most for each area.
2. **Plan every task in `plan/`.** Write the task to `plan/todo/`, its steps to `plan/steps/`, move each step to `plan/steps-done/` when it is done, and the task to `plan/done/` when all of it is done. `plan/` is gitignored and local to each person. The names and steps are in [`plan.md`](plan.md).
3. **Work in a git worktree branched from the local `dev`, and merge into the local `dev` as soon as the checks pass.** The local `dev` is always the latest version and the main checkout always stays on it, so never pull, reset, or rebase it to match `origin/dev`. Resolve merge conflicts yourself in the local `dev`, and run tasks in parallel in separate worktrees. Never push and never open a pull request: the maintainer pushes `dev` by hand. `main` holds releases only. The steps are in [`workflow.md`](workflow.md#branches-and-commits).
4. **Run `./scripts/check.sh` before you call the work done.** It installs, builds, and tests every app, and it runs every enforced rule below.
5. **Verify on the real thing.** A passing build does not prove that a screen or an endpoint works. [`workflow.md`](workflow.md) lists the check for each kind of change.
6. **Turn a rule into a check.** When you write the same instruction a second time, add it to a script in `scripts/` instead, and list it in the table of enforced rules. Prose rules drift. Checks do not.
7. **Keep the docs true in the same commit.** When you change a folder, a command, or a rule, update `AGENTS.md` and the doc here. `scripts/check-docs.sh` fails when a link breaks or a doc in this folder is not listed.
8. **Report what you verified and how.** Say which checks ran. Say plainly what you did not test.
9. **Never commit secrets.** Local credentials live in the gitignored `next-router/.env`.

## Which doc to read

| You change | Read |
| --- | --- |
| Anything | [`workflow.md`](workflow.md), [`lessons.md`](lessons.md), and [`plan.md`](plan.md) |
| `next-router/backend/` | [`backend.md`](backend.md) |
| `next-router/dashboard/src/` | [`ui.md`](ui.md), [`react.md`](react.md), and [`DESIGNS.md`](../DESIGNS.md) |
| `landing-page/src/` | [`ui.md`](ui.md), [`react.md`](react.md), and [`landing-page/DESIGN.md`](../landing-page/DESIGN.md) |
| `next-router/mobile/` | [`next-router/mobile/AGENTS.md`](../next-router/mobile/AGENTS.md) and [`DESIGNS.md`](../DESIGNS.md) |
| Accounts or sign-in | [`backend.md`](backend.md) and [`docs/admin.md`](../docs/admin.md) |

## Enforced rules

`scripts/check.sh` runs every check in this table. Run one by itself when you work in its area.

| Rule | Check | Defined in |
| --- | --- | --- |
| `favicon.svg` and `public/flags/` are identical in the website and the dashboard, and raw colors appear only in each app's token file | `scripts/check-design.sh` | [`ui.md`](ui.md) |
| Colors come from design tokens, never raw hex | `scripts/check-design.sh` | [`ui.md`](ui.md) |
| Apps never restyle a shared component | `scripts/check-design.sh` | [`ui.md`](ui.md) |
| Dashboard code never reads a shadcn theme variable, and `tailwind.css` has no `:root` block | `scripts/check-design.sh` | [`ui.md`](ui.md) |
| Custom hooks and TanStack Query only in hook folders, `fetch` only in API modules, features never import each other, shared code never imports a feature | `scripts/check-react.sh` | [`react.md`](react.md) |
| JSX holds no copy: text comes from a messages table in English and Indonesian | `scripts/check-react.sh` | [`react.md`](react.md#copy-and-languages) |
| Inside a Django app, `api` → `services`/`selectors` → `models` | `lint-imports` in `next-router/backend/` | [`backend.md`](backend.md) |
| Django apps import only apps below them in the domain order | `lint-imports` in `next-router/backend/` | [`backend.md`](backend.md) |
| Every doc here is indexed, and every relative link resolves | `scripts/check-docs.sh` | this file |

## Add a doc to this folder

1. Write the doc. Use one topic per file and a name that says the topic, such as `testing.md`.
2. Add a row for it to "Which doc to read" in this file.
3. Add a line for it under "Agent docs" in `AGENTS.md`.
4. Run `./scripts/check-docs.sh`.
