# landing-page

Before you change `src/`, read the repository rules for the Vite apps:

- [`../.agents/react.md`](../.agents/react.md): custom hooks live in `src/hooks/`, TanStack Query appears only in those hooks, and only `src/api/` calls `fetch`.
- [`DESIGN.md`](DESIGN.md): the website's design system. Every color is a token in `src/site.css`.
- [`../.agents/ui.md`](../.agents/ui.md): the rules a script enforces, and how to verify UI work.

Run `../scripts/check.sh` before you finish. It runs `check-react.sh` and `check-design.sh`.
