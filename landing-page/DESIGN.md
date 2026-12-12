# Website design system

This file defines the design of the Nextsci website in `landing-page/`: the landing page and the legal pages. The dashboard (Next Router) and the driver app follow [`../DESIGNS.md`](../DESIGNS.md) instead. The two systems share only the favicon and the language flags in `public/flags/`.

Every value below exists as a CSS custom property in [`src/site.css`](src/site.css). That file is the only one in `landing-page/src/` allowed to hold a raw color. `scripts/check-design.sh` fails when a color appears anywhere else. Use `var(--token)` in components. If no token fits, add one to `site.css` and to the tables here in the same commit.

All copy and links live in [`src/landing/content.ts`](src/landing/content.ts), once per locale: English and Indonesian. Change words there, not in the components, and change both languages together. Indonesian copy is written for operations managers in Indonesia, not translated word for word, and keeps brand names and code as they are.

## 1. Principles

1. **Ink, paper, and one signal.** Near-black ink and warm paper do the work. One signal orange marks what matters: the main action, the active layer, the route or forecast the eye should follow. Never a second accent.
2. **Drawn like a plan.** Our work is routes, forecasts, and maps, so the page borrows the look of a planning sheet: a 48px map grid on ink, thin rules, mono labels, numbered items.
3. **Show the work.** The hero animates the three things we build, routing, forecasting, and demand maps, instead of decorating with texture or stock photos.
4. **Confident, not shouty.** Geist at weight 500 with moderate negative tracking. Plenty of space. Square corners with a 4px radius.
5. **One light theme.** Paper pages with full-bleed ink sections for emphasis. The website has no dark mode and no theme switch.

## 2. References, not templates

The first version of this site followed a reference design too closely. Keep the qualities we liked (calm pacing, big type, generous space) and leave its signatures alone. Do not bring back:

- grey-blue radial gradients with film grain
- mono "node" labels with a black port square, or a `■` after a label
- a centred product-name lockup such as "nextsci method"
- weight-300 display type with very tight tracking
- strict black-and-white with white pill buttons
- copy that mirrors another company's lines, such as "Applied AI for …" or "Transform your operating model with …"

## 3. Typography

All three families are open source (SIL OFL 1.1) and load from Google Fonts in [`index.html`](index.html).

| Role | Family | Weights | Token |
| --- | --- | --- | --- |
| Display and headings | Geist | 400, 500 | `--font-display` |
| Body and UI | Inter | 400, 500 | `--font-body` |
| Labels, indexes, code | IBM Plex Mono | 400 | `--font-mono` |

### Type scale

Each row is a class in `site.css`, except where a file is named.

| Class | Font | Size / line-height | Weight | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `display-xl` | display | 72 / 1.02 | 500 | -0.04em | Hero H1, industry panel title |
| `display-l` | display | 48 / 1.05 | 500 | -0.035em | Legal page title |
| `display-m` | display | 40 / 1.1 | 500 | -0.032em | Section H2, footer call to action |
| `display-panel` | display | 34 / 1.1 | 500 | -0.03em | Two-up panel titles (`landing.css`) |
| `display-s` | display | 24 / 1.2 | 500 | -0.025em | Card titles |
| `heading-xs` | display | 20 / 1.2 | 500 | -0.02em | Legal section headings, layer names |
| `body-l` | body | 18 / 1.5 | 400 | -0.011em | Lead paragraphs |
| body (default) | body | 17 / 1.5 | 400 | -0.011em | Default copy, set on `body` |
| `body-s` | body | 14 / 1.5 | 400 | -0.011em | Card and step descriptions |
| `caption` | body | 12 / 1.2 | 400 | -0.011em | Meta, copyright |
| `mono-tag` | mono | 12 / 1, uppercase | 400 | +0.02em | Eyebrows, card tags, indexes, footer headings |

Add `signal-tag` to a `mono-tag` to colour it `--signal`. Use it for section eyebrows and numbered indexes, not for body text.

**Mobile (760px and below).** Display sizes shrink: `display-xl` 44, `display-l` 32, `display-m` 30, `display-s` 21. Body sizes stay the same.

## 4. Colour

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#0f100d` | Hero, approach, industry panel, dark panel, terminal, ink buttons |
| `--ink-800` | `#1c1d1a` | Body text (`--text`) |
| `--ink-700` | `#2a2b27` | Ink button hover, legal body text |
| `--grey-500` | `#63625b` | Secondary text on paper and cards (`--text-muted`) |
| `--grey-400` | `#9a988f` | Decorative only, such as the terminal comment |
| `--paper` | `#f6f4ef` | Page background (`--bg`), text on ink (`--text-on-ink`) |
| `--paper-2` | `#ece9e1` | Cards and the light panel |
| `--white` | `#ffffff` | Text in ghost buttons on ink |
| `--signal` | `#ff5a1f` | The one accent |
| `--signal-hover` | `#ff7442` | Signal button hover |
| `--code-text` | `#e8e6df` | Terminal text |

| Translucent token | Value | Use |
| --- | --- | --- |
| `--signal-soft` | signal 16% | Forecast band, hot hexagons |
| `--white-70` | white 70% | Secondary text on ink |
| `--white-55` | white 55% | Tertiary text on ink, route line |
| `--white-35` | white 35% | Ghost button border on ink, "today" line |
| `--white-18` | white 18% | Rules on ink |
| `--white-10` | white 10% | Faint rules, picker selection |
| `--white-06` | white 6% | The map grid |
| `--ink-15` | ink 15% | Ghost button and control borders on paper |
| `--ink-10` | ink 10% | Hairlines on paper (`--border`) |

**Signal on paper is for marks, not text.** Orange on paper is 2.8:1, so use it for fills, rules, and short mono labels only. Text on a signal fill is `--ink` (6.1:1).

**Map grid.** `.ink-grid` paints `--ink` with 1px `--white-06` lines every 48px. Use it on full-bleed ink sections and the industry panel.

## 5. Space, layout, and shape

- **Base unit.** 4px. Common steps: 4, 8, 12, 16, 20, 24, 32, 40, 64, 96, 128.
- **Gutter.** `--gutter`, 40px on desktop and 20px on mobile, applied with `.gut`.
- **Sections.** `--section-y`, 128px vertical on desktop and 80px on mobile.
- **Radius.** `--radius-s`, 4px, for every button, card, panel, and control. Nothing is pill-shaped.
- **Shadows.** None. Separate with 1px rules and the ink/paper contrast.

## 6. Components

### Buttons

`.btn` plus one variant. 44px tall, 18px side padding, 14px weight-500 text. Add `btn-sm` for 36px.

| Variant | Fill | Text | Use |
| --- | --- | --- | --- |
| `btn-signal` | `--signal` | `--ink` | The main action, on ink or paper |
| `btn-ink` | `--ink` | `--paper` | A product action on paper, such as "Next Router on GitHub" |
| `btn-ghost-light` | 1px `--white-35` border | `--white` | Second action on ink |
| `btn-ghost-dark` | 1px `--ink-15` border | `--ink` | Second action on paper |

Hover changes the fill or the border colour over 150ms. Hover never scales and never adds a shadow.

### Announcement bar

An ink strip above the nav on every page: a 6px signal square, 12px text, and an underlined link.

### Nav

The wordmark, five section links (14px, weight 500), and a small signal "Get in touch" button. `Nav` takes a tone: `media` sits inside the ink hero with links at `--white-70`, and `light` sits on paper with a hairline below. Below 760px the links hide.

Left of the button, a language menu (`.lang-menu` in `site.css`) shows the current language's flag and code, such as `EN`, in 12px mono inside a 36px squared box: a 1px `--white-35` border on the hero and `--ink-15` on paper, like the ghost buttons. It is a `<details>` disclosure, so it opens and closes without JavaScript. Open, it lists every language as a real link to the same page in that language, with its flag and its name in its own language ("English", "Bahasa Indonesia"). The list sits on `--ink-800` with a `--white-10` border on the hero, and on `--white` with a `--border` hairline on paper. Links are `--white-70` or `--text-muted`, and the current one, marked `aria-current="page"`, is `--white` or `--ink` at weight 500. With JavaScript, pressing outside the menu or Escape closes it. It stays visible on mobile.

Each flag is `public/flags/<locale>.svg`, the same files as the dashboard's, in a 16 by 12px `.flag` box with a 2px radius and a 1px `--ink-15` outline (`--white-18` on the hero), so Indonesia's white half shows on white. Its alt text is empty, because the code or name beside it says the language.

Picking a language saves it in the browser (`src/hooks/useLocalePreference.ts`, a zustand store persisted under `nextsci.locale`). An unprefixed path such as `/` or `/terms/` is English only by default, so `src/main.tsx` sends a visitor who saved Indonesian to the same page under `/id/` before it hydrates. Paths under `/en/` and `/id/` name their language and never redirect.

### Hero

A full-bleed `.ink-grid` section. The headline breaks over two lines, and the second line is `--signal` ("Operations, / optimised."). A `--white-70` lead, a signal button, and a ghost button follow. A hairline-topped strip of uppercase mono capability words closes it.

On the right, `HeroScene.tsx`, built with [Motion](https://motion.dev), plays three scenes in turn, 6.5 seconds each:

- **Routing.** Paper stops pop in, four routes draw out from a signal depot, and a signal vehicle circles each loop. One route is signal, the rest are white.
- **Forecasting.** A paper demand line draws up to a dotted "today" line. Then a dashed signal forecast and its `--signal-soft` band sweep in.
- **Demand map.** A hex grid fills in from the centre, shaded by demand, and the busiest cells pulse in signal.

The geometry is pure data in `heroScenes.ts`, deterministic so the prerendered HTML matches the hydrated page. A segmented control of uppercase mono buttons at the top right picks a scene (`aria-pressed`). A 2px signal bar under the active button fills until the next scene. `useAutoAdvance` in `src/hooks/` runs the timer and restarts it when someone picks a scene. On mobile the control hides and the picture fades to 40% behind the text.

The headline, lead, buttons, and capability words rise 16px and fade in, 60ms apart.

### Work rail

A `display-m` heading with two 36px square arrow buttons (1px `--ink-15` border). Below it, a scroll-snap rail of 320 × 340px `--paper-2` cards, 12px apart. Each card has a signal mono index (`01`) and a muted mono tag at the top, and a `display-s` title with a `body-s` line at the bottom. A card that links out ends its tag with ` ↗` and its border turns signal on hover.

### Approach stack

A full-bleed `.ink-grid` section in two columns. The left column holds a signal eyebrow, a `display-m` heading, a `--white-70` paragraph, and a signal button. The right column is the stack: one row per layer, top to bottom from "Your systems" to "Your data", each with a mono index (`L6` to `L1`), a 20px name, and a short note, divided by `--white-18` rules. The active layer (`approach.active`, "Optimise") is a solid signal row with ink text. Below 900px the columns stack.

### Two-up panels

Two equal panels on paper, 16px apart, 40px padding. The ink panel lists numbered steps with signal numbers. The `--paper-2` panel holds a 2 × 2 grid of paper offer cards, each with a 2px signal left rule. Both start with a signal eyebrow, a `display-panel` title, and a 15px description. They stack on mobile.

### Industry switcher

A segmented control: buttons joined in one 1px `--ink-15` frame, the pressed one filled `--ink` with paper text. On mobile it becomes one row that scrolls sideways. Below it, a 520px `.ink-grid` panel shows the chosen industry: a signal tag, a `display-xl` name, a `--white-70` line, and a signal button. The content fades and shifts 8px when the industry changes.

### Terminal

An `--ink` block, 4px radius, 28px padding, with a 2px signal top rule. 13px mono at line-height 1.9. Commands start with `$ `. A `--grey-400` comment closes it.

### Footer

A `display-m` call to action with a signal button on the right. Below, a 5-column grid (2 on mobile): the wordmark with a tagline, then four link columns with uppercase mono headings and 14px links. A `caption` copyright line ends the page.

### Legal pages

A 720px column on paper: a mono "Legal" tag, a `display-l` title, the updated date in `caption`, a `body-l` intro, and sections with `heading-xs` headings and 15px body text in `--ink-700`.

## 7. Mark and names

- **Mark.** `public/favicon.svg`: an ink italic "N" followed by a signal chevron, on a paper rounded square. It is the favicon and the app icon, identical to the dashboard's copy. Render it with `<img>`, never inline it, and never recolour it.
- **Wordmark.** "NEXT" in ink inside a signal arrow, then "SCI" (`.wordmark`). `public/wordmark.svg` has an ink "SCI" for paper, and `public/wordmark-light.svg` a white one for the ink hero, which the `media` nav uses. Both are shown with `<img alt="Nextsci">` at 24px tall in the nav and 22px in the footer. Never rebuild it from type.
- **Products.** Next Router, the route planner in `next-router/dashboard/`, is a Nextsci product. Write its name as two words, "Next Router". The site never calls it "Nextsci".
- **Icons.** Inline SVG at 1.5 to 1.6px stroke, in the style of Lucide (ISC). Set stroke and fill through CSS, because SVG presentation attributes cannot read tokens.

## 8. Motion

- **Library.** [Motion](https://motion.dev) (`motion/react`) drives the hero and the industry switcher. Everything else uses CSS transitions.
- **Easing.** `cubic-bezier(0.22, 1, 0.36, 1)` for entrances. 150ms ease-out for hovers.
- **Rail.** Scroll snap on the cards. The arrows scroll one card smoothly.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, the hero shows each scene complete with no draw-in, no vehicles, no pulse, and no timer, so it stays on routing until someone picks another scene. Hero text fades without moving. Anchor and rail scrolling jump instead of gliding.
- **Hydration.** Never render different markup for reduced motion. The server cannot know the setting, so a difference breaks hydration (React error 418). Branch on it in transitions and effects, and hide looping parts with the CSS media query.

## 9. Voice and content

- Short, declarative headlines in sentence case. Two-line headlines may put the payoff on the second line ("Operations, / optimised.").
- Calls to action are 2 or 3 word verbs: "Get in touch", "See how we work", "Talk to us".
- No emojis. No invented customers, logos, quotes, or numbers. A metric goes in a title only when it is real and we can show where it came from.
- Spelling is British ("optimise", "colour").

## 10. Accessibility

- Body text uses `--ink-800` (15.4:1 on `--paper`) or `--grey-500` (5.6:1 on `--paper`, 5.1:1 on `--paper-2`). Text on ink uses `--paper` or `--white-70`.
- Signal is never the colour of body text on paper. Text on a signal fill is `--ink`.
- Main action buttons are 44px tall.
- Every focusable element shows a 2px `--signal` outline with a 3px offset on `:focus-visible`.
- Decorative SVGs carry `aria-hidden`. The rail arrows have `aria-label`s, and the scene and industry controls use `aria-pressed`.

## 11. Verify a change

1. Run `./scripts/check.sh`. It includes the design check.
2. Build and serve the site (`npm run build && npx vite preview` in `landing-page/`), then capture both widths:

	```bash
	node scripts/screenshot.mjs http://localhost:4173/ /tmp/site-1440.png 1440
	node scripts/screenshot.mjs http://localhost:4173/ /tmp/site-390.png 390
	```

3. Run `node scripts/e2e/website.mjs http://localhost:4173`. It checks the hero and its scenes, the section anchors, the industry switcher, the rail arrows, the legal pages, the Indonesian pages, the language menu and the saved language choice, sideways scrolling, and console errors.
