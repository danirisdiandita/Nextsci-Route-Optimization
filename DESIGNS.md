# Design system

Nextsci uses one visual language for the dispatcher web app and the driver app. It is quiet and precise, and it comes in a dark theme and a light theme. Content carries the color. The interface around it stays neutral.

The dashboard renders these tokens through shadcn/ui components on Tailwind CSS. `next-router/dashboard/src/tailwind.css` maps shadcn's names to the tokens. [`.agents/ui.md`](.agents/ui.md) has the rules. The project website in `landing-page/` has its own monochrome design, defined in [`landing-page/DESIGN.md`](landing-page/DESIGN.md).

The tokens below exist as CSS custom properties in [`next-router/dashboard/src/design.css`](next-router/dashboard/src/design.css). Use the variables in code. Do not paste raw hex values into components.

## Principles

- **Dark first, light equal.** The dark base is near-black, not gray, and the light base is near-white. Surfaces lift by a few steps of lightness, never by heavy shadows. Every screen must work in both themes.
- **Color means data.** Neutral grays build the interface. Saturated color marks routes, drivers, and status. One accent color marks the primary action.
- **Thin lines, soft light.** Separate regions with 1px borders at low opacity. Use a faint radial glow for emphasis instead of solid fills.
- **Tight, confident type.** Large headings use negative letter spacing and short line height. Body text stays small and calm.
- **Show the product.** Every marketing claim sits next to a picture of the interface that does it.
- **Motion is a hint.** Fade and lift by a few pixels. Never bounce or spin. Respect `prefers-reduced-motion`.

## Color

### Themes

The dashboard offers three choices: **System**, **Light**, and **Dark**. System is the default and follows the operating system, including when it changes while the page is open. The choice is saved per browser.

- **Tokens hold both values.** Every color token in `design.css` is `light-dark(<light>, <dark>)`. CSS `color-scheme` picks the side: `light dark` by default, or one side when `<html>` has `data-theme="light"` or `data-theme="dark"`.
- **The store.** `src/hooks/useTheme.ts` keeps the choice in a zustand store persisted to `localStorage` under `nextsci.theme`, and sets or removes `data-theme`. An inline script in `index.html` applies a saved choice before the first paint.
- **The switch.** A three-button group with Monitor, Sun, and Moon icons, labeled "System theme", "Light theme", and "Dark theme". The dashboard builds it from the shadcn toggle group (`src/components/ThemeToggle.tsx`). It sits in the top bar, and at the top right of the sign-in screen.
- **Tints mix a token.** For a translucent color, mix a token with transparent, such as `color-mix(in srgb, var(--text) 10%, transparent)` for a hairline that is white on dark and black on light. Never write `rgb()` with fixed values outside `design.css`.

### Neutrals

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#08090a` | `#fcfcfd` | Page background |
| `--bg-raised` | `#0e0f10` | `#f5f6f7` | Alternate section background |
| `--surface` | `#131416` | `#ffffff` | Cards, panels, window frames |
| `--surface-hover` | `#1a1b1e` | `#f3f4f5` | Hover state of a surface |
| `--surface-inset` | `#0b0c0d` | `#f1f2f4` | Inputs, code blocks, map background |
| `--border` | `rgb(255 255 255 / 0.08)` | `rgb(15 16 18 / 0.09)` | Default 1px border |
| `--border-strong` | `rgb(255 255 255 / 0.14)` | `rgb(15 16 18 / 0.17)` | Hovered or focused border |
| `--text` | `#f7f8f8` | `#0f1012` | Headings and primary text |
| `--text-2` | `#c9ced6` | `#3c4047` | Body text |
| `--text-3` | `#8a8f98` | `#696e77` | Secondary text and captions |
| `--text-4` | `#5d6168` | `#9a9ea6` | Disabled text and fine print |
| `--shadow` | `#000000` | `rgb(15 16 18 / 0.18)` | Base for drop shadows; mix it, such as `color-mix(in srgb, var(--shadow) 70%, transparent)` |

### Accent and status

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--accent` | `#5e9bff` | `#2f6fe0` | Links, focus rings, primary highlights |
| `--accent-soft` | `rgb(94 155 255 / 0.14)` | `rgb(47 111 224 / 0.12)` | Accent backgrounds and glows |
| `--success` | `#4cc38a` | `#1d9460` | Delivered, on time |
| `--warning` | `#f5b544` | `#b7791f` | At risk, late soon |
| `--danger` | `#ef5a5a` | `#d93636` | Failed, late |
| `--danger-text` | `#f6a4a4` | `#b42323` | Error message text on a `--danger` tint |
| `--fill-primary` | `#e8e9ea` | `#0f1012` | Primary button background |
| `--fill-primary-hover` | `#ffffff` | `#2b2d31` | Primary button background on hover |

### Route colors

Each driver gets one route color. Assign colors in this order, and reuse them in the same order after the sixth driver.

| Token | Dark | Light |
| --- | --- | --- |
| `--route-1` | `#5e9bff` | `#2f6fe0` |
| `--route-2` | `#f2994a` | `#e07b25` |
| `--route-3` | `#4cc38a` | `#1d9460` |
| `--route-4` | `#c084fc` | `#9b5de5` |
| `--route-5` | `#f5c451` | `#c99a0e` |
| `--route-6` | `#38c6d9` | `#1a9fb4` |

## Typography

Use [Inter](https://rsms.me/inter/) with the variable weight axis. Enable the `cv11`, `ss01`, and `ss03` font features for the single-story `a` and the straight digits.

| Token | Size | Line height | Weight | Letter spacing | Use |
| --- | --- | --- | --- | --- | --- |
| `--font-display` | `clamp(44px, 7vw, 80px)` | 1.02 | 600 | -0.035em | Hero heading |
| `--font-h2` | `clamp(32px, 4.4vw, 52px)` | 1.08 | 600 | -0.03em | Section headings |
| `--font-h3` | `20px` | 1.3 | 560 | -0.012em | Card titles |
| `--font-lead` | `clamp(17px, 1.6vw, 20px)` | 1.55 | 400 | -0.005em | Text under a heading |
| `--font-body` | `15px` | 1.6 | 400 | 0 | Body text |
| `--font-small` | `13px` | 1.5 | 500 | 0 | Labels, captions, UI text |
| `--font-mono` | `13px` | 1.6 | 400 | 0 | Code, using `ui-monospace` |

Headings use `--text`. Give the hero heading a vertical gradient from `--text` to 55% opacity. Body text uses `--text-2`. Do not make body text pure white.

## Space, size, and shape

- **Spacing.** Use a 4px grid: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- **Content width.** Keep content at most 1120px wide (`--content`). Keep text blocks at most 640px wide.
- **Section rhythm.** Separate sections by 128px of vertical padding on desktop and 80px on mobile.
- **Radius.** `--radius-sm` 6px for buttons and chips, `--radius` 10px for cards, and `--radius-lg` 16px for product frames.
- **Elevation.** A raised surface has a 1px `--border` plus an inner top highlight, `--highlight`. Product frames add one large, soft shadow.

## Components

The buttons, the `.brand` logo lockup, and the `.dot` status marker live in the shared components section of `design.css`. Both apps use those classes as they are. The components below that section are specified here, and each app builds them from tokens.

The logo is the Nextsci mark in `public/favicon.svg`, the same file in both apps: an ink italic "N" followed by a signal-orange chevron, on a paper rounded square, so it holds on light and dark backgrounds alike. The dashboard is the Next Router product, so it pairs the mark with the name "Next Router". Render the mark with an `<img>` element. Do not inline a copy of its SVG. The driver app's icons are rendered from the same file by `scripts/app-icons.sh`.

### Buttons

| Variant | Background | Text | Border | Use |
| --- | --- | --- | --- | --- |
| Primary | `--fill-primary` | `--bg` | none | One main action per view |
| Secondary | `--surface` | `--text` | `--border` | Other actions |
| Ghost | transparent | `--text-3` | none | Navigation and tertiary actions |

Buttons are 36px tall, or 44px tall in the hero. They use `--font-small` at weight 560 and `--radius-sm`. On hover, primary buttons move to `--fill-primary-hover` and secondary buttons switch to `--border-strong`.

### Pill

A pill is a small rounded label above a heading, such as a release note. It has a `--surface` background, a `--border`, `--font-small`, and an optional colored dot.

### Eyebrow

An eyebrow is a short label above a section heading. It uses `--font-small`, `--accent`, and weight 560. It is never all caps.

### Card

A card has a `--surface` background, a `--border`, `--radius`, and 24px padding. Its contents are an icon, then a title in `--font-h3`, then body text in `--text-3`. On hover, the border changes to `--border-strong`. Cards never move on hover.

### Product frame

A product frame is a static picture of the interface, drawn with HTML and SVG, not a screenshot. It has a `--surface` background, `--radius-lg`, a `--border`, and a 36px title bar with three neutral dots. Content inside the frame uses real interface tokens at 0.8 to 0.9 scale.

### Map

Draw maps with SVG on `--surface-inset`. Draw streets as 1px lines in `--text` at about 6%, through `color-mix()`. Draw routes as 2.5px lines in route colors with round joins. Draw stops as 7px circles with a 2px `--surface-inset` outline. Draw the depot as a `--text` square.

### Icons

Draw icons as 16px or 20px inline SVG, with a 1.5px stroke, round caps, `currentColor`, and no fill. Put a feature icon in a 32px square with `--surface-hover` and `--radius-sm`.

## Sign-in screen

The dashboard opens on the sign-in screen at [`SignInPage.tsx`](next-router/dashboard/src/features/auth/components/SignInPage.tsx). From 1024px wide it splits in two. The form sits on the left on `--bg`. The brand panel ([`SignInBrand.tsx`](next-router/dashboard/src/features/auth/components/SignInBrand.tsx)) sits on the right on `--bg-raised` behind a 1px `--border`. The panel holds the logo and "Nextsci", an eyebrow, the hero heading at `--font-h2` with the heading gradient, the lead, the route map in a 16px-radius frame, and the three value facts. Below 1024px the panel hides and the form centers over a faint accent glow. The form is a 360px column. It holds the logo, a 24px heading, one line of `--text-3`, two inputs, and one full-width primary button. Inputs are 40px tall on `--surface-inset`. Their focus state is an `--accent` border with an `--accent-soft` ring. Errors appear above the button in a `--danger` tinted box with `role="alert"`. There is no sign-up link, because an administrator creates accounts. While the server has no admin, the dashboard opens **Create the master admin** at `/create-admin` instead. It uses the same layout, with a third input to confirm the password, and its button says **Create admin**.

## Dashboard shell

After sign-in, the dashboard shows a sidebar beside the active section. Each section has its own URL, such as `/routes` or `/drivers`, and the active section is the one whose route matched. The shell lives in [`next-router/dashboard/src/app/shell/AppShell.tsx`](next-router/dashboard/src/app/shell/AppShell.tsx), the sidebar in [`AppSidebar.tsx`](next-router/dashboard/src/app/shell/AppSidebar.tsx), the list of sections in [`sections.ts`](next-router/dashboard/src/app/shell/sections.ts), and the routes in [`router.tsx`](next-router/dashboard/src/app/router.tsx). To add a section, add its entry to `sections.ts` and its route to `router.tsx`.

- **Sidebar.** 256px wide on `--bg-raised`, with a 1px `--border` on its right edge. The header holds the logo and "Next Router". The middle holds one 36px link per section, each with a 16px icon and a `--font-small` label at weight 500. Each item is a real link, so a middle-click or Ctrl-click (⌘-click on a Mac) opens the section in a new tab. The footer holds the account button: an initial on a 24px circle and the email. The account button opens a menu with **Reset demo data**, **Start empty**, and **Sign out**. On phones, where the header hides it, the menu also holds the language dropdown. Both demo data actions ask first in a confirmation dialog.
- **Item states.** Labels use `--text-2` and icons use `--text-3`. The active item has `aria-current="page"`, and it has a fill of `--text` mixed at 5%, the inner top highlight, and `--text` for both icon and label. On hover, the item gets 60% of that fill. The fill is a tint rather than `--surface-hover`, because `--surface-hover` almost matches `--bg-raised` in the light theme. Keyboard focus shows the standard 2px `--accent` outline.
- **Collapsed.** The sidebar narrows to a 52px icon rail. Labels fade out, and each icon shows its label in a tooltip on hover. Every icon, the logo, and the avatar center on the same vertical line in both states, and every label starts at the same x, so nothing moves sideways. Toggle it with the header button, the rail on the sidebar edge, or Ctrl+B (⌘B on a Mac). A cookie keeps the choice across reloads.
- **Motion.** The width changes over 200ms with ease-out. It stops under `prefers-reduced-motion: reduce`.
- **Phone.** Under 768px the sidebar is a sheet that slides in from the left over the page, dimmed by `--shadow` at 70%. Choosing a section closes it.
- **Main area.** A 56px header holds the sidebar toggle and the screen name on the left, and the **Agent** button, the language dropdown, and the theme switch on the right. Its bottom border lines up with the sidebar header's border. A screen under a section shows the section first as a breadcrumb in `--text-3`, such as "Depots › New depot". A setup screen shows "Setup step N of 4" in `--text-3` at the right until all four steps are done. A screen can add its own date, badge, or action to the header. Below the header, the screen scrolls by itself. A screen with nothing to show centers an empty state: an icon in a 40px raised square, a 20px title, a short `--text-3` sentence, and an action. The browser tab shows the screen name and the product, such as "Routes · Nextsci".
- **Language dropdown.** A 32px shadcn select (`src/components/LanguageToggle.tsx`), the height of the header's small buttons, labeled "Language". The trigger shows the current language's flag and name, and the list shows each language the same way, with a check on the current one. Each flag is `public/flags/<locale>.svg`, shared with the website, in a 16 by 12px box with a 2px radius and a 1px `--border-strong` outline, so Indonesia's white half shows on a white surface. The name beside it says the language, so the flag has empty alt text. It sits in the header, at the top right of the sign-in screen, and in the account menu on phones. `src/hooks/useLocale.ts` keeps the choice in a zustand store persisted under `nextsci.locale`.
- **Agent panel.** The **Agent** button opens the dispatch agent beside the main area: 380px wide from 1024px, with a 1px `--border` on its left and its own 56px header, "Dispatch agent", whose border lines up with the main header. Below 1024px it slides in from the right as a sheet. The browser remembers whether it is open.
- **Not found.** Any other path shows the not-found page inside the shell. It uses the empty-state layout with a search icon, the title "Page not found", one sentence, and a primary **Go to Routes** button. The header and the browser tab say "Page not found", and no sidebar item is active.

## Writing on the page

- Describe what the product does. Name the mechanism, such as "time windows" or "vehicle capacity".
- Do not invent customers, logos, quotes, or numbers. The project is in early development, so mark planned features as planned.
- Use sentence case for headings and buttons.
- Use no emojis.

## Accessibility

- Text meets WCAG AA contrast on its background. `--text-3` on `--bg` is the lowest contrast allowed for body copy.
- Every interactive element has a visible focus ring, a 2px `--accent` outline with a 2px offset.
- Decorative SVGs have `aria-hidden="true"`. Product frames have a text alternative that describes what they show.
- Animations stop under `prefers-reduced-motion: reduce`.
