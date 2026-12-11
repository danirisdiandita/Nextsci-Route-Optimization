#!/usr/bin/env bash
# Renders the driver app's icons from the shared mark in next-router/dashboard/public/favicon.svg.
#   scripts/app-icons.sh
# Rerun it after the mark changes, and commit the PNGs it writes to next-router/mobile/assets/images/.
# Needs Inkscape and ImageMagick (`sudo apt install inkscape imagemagick`, or `brew install inkscape imagemagick`).
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
src="$root/next-router/dashboard/public/favicon.svg"
out="$root/next-router/mobile/assets/images"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
im() { if command -v magick >/dev/null; then magick "$@"; else convert "$@"; fi; }
render() { inkscape "$1" --export-type=png --export-filename="$2" "${@:3}" >/dev/null 2>&1; }

# iOS and Android cut their own corner shape, so the app icon is the mark on a full square.
sed -E 's/ rx="[^"]*"//' "$src" >"$tmp/square.svg"
# The mark alone, without its rounded square, for the layers that the launcher puts on its own background.
sed -E 's/<rect[^>]*\/>//' "$src" >"$tmp/mark.svg"
sed -E 's/fill="#[0-9a-fA-F]{3,6}"/fill="#000000"/g' "$tmp/mark.svg" >"$tmp/mono.svg"
paper=$(grep -oE '<rect[^>]*fill="#[0-9a-fA-F]+"' "$src" | grep -oE '#[0-9a-fA-F]+')

render "$tmp/square.svg" "$out/icon.png" -w 1024 -h 1024
render "$src" "$out/favicon.png" -w 48 -h 48
render "$tmp/mark.svg" "$out/splash-icon.png" --export-area-drawing -w 456
# Android shows only the middle 61% of an adaptive icon's layers, so the mark spans about half the layer.
render "$tmp/mark.svg" "$tmp/fg.png" --export-area-drawing -w 266
im "$tmp/fg.png" -background none -gravity center -extent 512x512 "$out/android-icon-foreground.png"
render "$tmp/mono.svg" "$tmp/mono.png" --export-area-drawing -w 225
im "$tmp/mono.png" -background none -gravity center -extent 432x432 "$out/android-icon-monochrome.png"
im -size 512x512 "xc:$paper" "$out/android-icon-background.png"
echo "wrote icon.png, favicon.png, splash-icon.png, and the Android adaptive layers to $out (background $paper)"
