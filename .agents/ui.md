# UI rules for the website and the dashboard

`next-router/dashboard/` (the app that self-hosters deploy) and `landing-page/` (the project website) have separate designs. [`DESIGNS.md`](../DESIGNS.md) defines the dashboard's, which the driver app shares. [`landing-page/DESIGN.md`](../landing-page/DESIGN.md) defines the website's: ink, paper, and one signal orange, light only, with Geist display type and squared buttons. The two share only `public/favicon.svg` and the flags in `public/flags/`.

Read `DESIGNS.md` before you change anything in `next-router/dashboard/src/`, and `landing-page/DESIGN.md` before you change anything in `landing-page/src/`.

## Rules that a script enforces

`scripts/check-design.sh` runs inside `scripts/check.sh`. It fails when you break one of these rules:

1. **`public/favicon.svg` and the language flags in `public/flags/` are identical in both apps.** The favicon is also the dashboard's logo. Each flag is `public/flags/<locale>.svg`, such as `en.svg`, and both language pickers show it. Edit one copy, then copy it to the other app. The flags hold raw colors, which is allowed because rule 2 scans only `src/`.
2. **No raw colors outside the token files.** Each app has one: `next-router/dashboard/src/design.css` and `landing-page/src/site.css`. Hex, `rgb()`, and `hsl()` values anywhere else fail. Use `var(--token)`, or mix one for a tint: `color-mix(in srgb, var(--text) 10%, transparent)`. SVG presentation attributes such as `stroke=` cannot read variables, so set them through `style` or a class. If no token fits, add one to the app's token file and to its design doc in the same commit. In the dashboard, a new color is a `light-dark()` pair, because a fixed color is right in only one theme.
3. **Dashboard styles never restyle a shared component.** A rule that starts with a class from `design.css`, such as `.btn-primary { ... }`, belongs in `design.css` only. To place a shared component, scope it with a parent selector, such as `.topbar .brand { margin-right: auto; }`.

4. **Dashboard code never reads a shadcn theme variable.** `var(--secondary)` is undefined here, and `var(--accent)` and `var(--border)` mean something else in `design.css`. Use the mapped classes described below. Only `next-router/dashboard/src/tailwind.css` may read those names.
5. **`next-router/dashboard/src/tailwind.css` has no `:root` or `.dark` block.** shadcn's default theme block overrides the design tokens.

Run the check by itself with `./scripts/check-design.sh`.

## Dashboard components come from shadcn/ui

The dashboard builds its interface from [shadcn/ui](https://ui.shadcn.com) components on Tailwind CSS v4. The website uses neither. It is plain CSS on the tokens in `landing-page/src/site.css`.

- **Use shadcn for every interactive control.** Before you write a dialog, popover, menu, select, combobox, tooltip, tabs, toast, checkbox, or table, add the shadcn component. It handles focus, keyboard use, and screen readers, which hand-built versions usually get wrong.
- **Add a component from `next-router/dashboard/`.** Run `npx shadcn@latest add <name>`. The code lands in `src/components/ui/` and belongs to this repository, so edit it.
- **Fit each new component to `DESIGNS.md` before you use it.** Set control heights to 36px for buttons and 40px for inputs. Set button text to weight 560. Replace any raw shadcn variable with a mapped class. `components/ui/button.tsx` and `components/ui/input.tsx` are the reference.
- **Style with the mapped classes.** `src/tailwind.css` maps shadcn names to tokens: `bg-background`, `bg-card`, `bg-popover`, `bg-inset`, `text-foreground`, `text-muted-foreground`, `border-border`, `border-input`, `bg-primary`, `bg-muted`, `text-destructive`, `ring-ring`, and `text-brand` for the accent blue. When a token has no class, use it in an arbitrary value, such as `text-[var(--text-2)]`. Never write a hex or `oklch()` color.
- **Keep the mapping in one file.** If `shadcn init` or `shadcn add` rewrites `src/tailwind.css`, restore the `@theme inline` mapping and delete any `:root` or `.dark` block it added. The design check fails until you do.
- **Rename hooks that shadcn adds.** shadcn writes hooks such as `src/hooks/use-mobile.ts`. Rename each one to its hook name, such as `useIsMobile.ts`, so `scripts/check-react.sh` passes.
- **Leave `dark:` variants to shadcn.** Tokens already switch with the theme, so your own code needs no `dark:` classes. shadcn components keep theirs: `src/tailwind.css` points the `dark` variant at the theme the page shows, so they stay correct.
- **Keep `design.css` rules inside their cascade layers.** Base rules sit in `@layer base` and shared components sit in `@layer components`, so Tailwind utilities and app styles override them. An unlayered rule in `design.css` would beat every Tailwind class.

## Rules that need your judgment

- **Build from existing components first.** In the dashboard, look in `src/components/ui/` and in the shadcn catalog. On the website, use the type classes and `.btn` buttons in `site.css`. Use what exists if it is close enough.
- **Keep app stylesheets small.** `next-router/dashboard/src/app.css`, `landing-page/src/landing/landing.css`, and `landing-page/src/landing/legal.css` hold layout and app-only parts. New rules take colors and radii from tokens.
- **Match type and spacing to the scales.** Use the type sizes in the app's design doc and the 4px spacing scale.
- **Keep the dashboard plain.** The dashboard is a work tool. Use glows, gradients, and large display type only on the sign-in screen and empty states. Data screens use flat surfaces, 1px borders, and `--font-small` and `--font-body` text.
- **Use the same words in both apps.** Call things by the names in `DESIGNS.md`: "route", "stop", "driver", "depot", and "time window". Do not rename them in the dashboard.
- **Write copy by the design doc's rules.** Use sentence case, no emojis, and no invented customers or numbers.
- **Mobile follows the same tokens.** React Native cannot import CSS. When you style a mobile screen, take values from the `DESIGNS.md` tables and keep them in one theme file under `next-router/mobile/src/`. After that file exists, change it in the same commit as any token it copies.

## Before you finish UI work

1. Run `./scripts/check.sh`. It includes the design check.
2. Run the changed app and look at it. Capture both widths with `scripts/screenshot.mjs`:

	```bash
	node scripts/screenshot.mjs http://localhost:5174/ /tmp/dashboard-1280.png 1280
	node scripts/screenshot.mjs http://localhost:5174/ /tmp/dashboard-390.png 390
	```

	The script prints a warning when the page scrolls sideways. Use it rather than Chrome's `--window-size`, which cannot go below 500px.
3. In the dashboard, capture both themes. Prefix the command with `COLOR_SCHEME=light` or `COLOR_SCHEME=dark` to emulate the OS setting, and look at each. The website has one light theme.
4. If you changed the dashboard's theme store, the switch, or `index.html`, run `node scripts/e2e/theme.mjs <url>`. It checks the default, both overrides, a reload, and a bad saved value. If you changed the language store or its switch, run `node scripts/e2e/language.mjs <url>/sign-in` the same way.
5. If you changed the website, run `node scripts/e2e/website.mjs <url>` against a build or dev server. It checks the hero, the section anchors, the industry tabs, the rail arrows, the legal pages, the language menu and the saved language choice, and console errors.
