#!/usr/bin/env bash
# Enforces the design rules in .agents/ui.md. The dashboard follows DESIGNS.md and the website follows landing-page/DESIGN.md.
set -uo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"
fail=0
err() { echo "design: $*" >&2; fail=1; }

# 1. The favicon, which is also the logo, and the language flags in public/flags/ are byte-identical in both apps.
for f in public/favicon.svg; do
  cmp -s "landing-page/$f" "next-router/dashboard/$f" ||
    err "landing-page/$f and next-router/dashboard/$f differ. Edit one, then copy it: cp landing-page/$f next-router/dashboard/$f"
done
diff -rq landing-page/public/flags next-router/dashboard/public/flags >/dev/null ||
  err "landing-page/public/flags and next-router/dashboard/public/flags differ. Edit one, then copy it: cp -r landing-page/public/flags/. next-router/dashboard/public/flags/
$(diff -rq landing-page/public/flags next-router/dashboard/public/flags 2>&1)"

# 2. Colors come from tokens. Only each app's token file defines raw colors: next-router/dashboard/src/design.css, where each
#    has a light and a dark value, and landing-page/src/site.css. For a tint, mix a token: color-mix(in srgb, var(--text) 10%, transparent).
hex=$(grep -rnE '#[0-9a-fA-F]{3}([0-9a-fA-F]{3}([0-9a-fA-F]{2})?)?\b|\b(rgba?|hsla?)\(' landing-page/src next-router/dashboard/src \
  --include='*.css' --include='*.ts' --include='*.tsx' | grep -vE '^(next-router/dashboard/src/design|landing-page/src/site)\.css:')
[[ -z "$hex" ]] || err "raw colors outside the token files. Use a token (DESIGNS.md for the dashboard, landing-page/DESIGN.md for the website), mix one with color-mix(), or add one to next-router/dashboard/src/design.css or landing-page/src/site.css:
$hex"

# 3. Dashboard styles never restyle a shared component from design.css. They may position it through a parent selector.
shared=$(grep -oE '^\.[a-z][a-z0-9-]*' next-router/dashboard/src/design.css | sort -u | sed 's/^\.//' | paste -sd'|' -)
redefined=$(grep -rnE "^\.(${shared})([ :,.{]|$)" next-router/dashboard/src --include='*.css' | grep -v '/design\.css:')
[[ -z "$redefined" ]] || err "app styles redefine shared components from design.css. Change design.css instead, or scope with a parent selector:
$redefined"

# 4. The dashboard maps shadcn onto the tokens. shadcn's own theme variables must never come back:
#    a :root or .dark block would override --accent, --border, and --radius, and these names are undefined
#    here or mean something else in design.css. Only tailwind.css maps tokens to these names; code uses classes such as bg-primary.
#    --sidebar-width and --sidebar-width-icon are layout sizes that SidebarProvider sets inline, not theme colors, so they pass.
shadcn_vars='background|foreground|primary|primary-foreground|secondary|secondary-foreground|muted|muted-foreground|accent|accent-foreground|destructive|border|input|ring|card|card-foreground|popover|popover-foreground|radius|radius-(sm|md|lg|xl|2xl|3xl|4xl)|sidebar(-(primary|primary-foreground|foreground|accent|accent-foreground|border|ring))?|chart-[0-9]'
bad=$(grep -rnE "var\(--(${shadcn_vars})[),]" next-router/dashboard/src --include='*.ts' --include='*.tsx' --include='*.css' | grep -vE '/(design|tailwind)\.css:')
[[ -z "$bad" ]] || err "dashboard code reads a shadcn theme variable. Use the mapped class (bg-primary, border-input, text-muted-foreground) or a design token:
$bad"
bad=$(grep -nE '^[[:space:]]*(:root|\.dark)[[:space:]]*\{' next-router/dashboard/src/tailwind.css)
[[ -z "$bad" ]] || err "next-router/dashboard/src/tailwind.css defines a :root or .dark block. Map shadcn names in @theme inline to design.css tokens instead:
$bad"

[[ $fail -eq 0 ]] && echo "design checks passed"
exit $fail
