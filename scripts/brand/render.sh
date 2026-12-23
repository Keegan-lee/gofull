#!/usr/bin/env bash
# Renders the PNG and ICO files from the SVGs written by build_marks.py.
# Usage: scripts/brand/render.sh <path to logo-design skill render_png.py>
# render_png.py ships with the logo-design skill and uses headless Chrome when
# no SVG library is installed.
set -euo pipefail
RENDER="${1:?path to render_png.py}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
for app in gofullbitcoin gofullcrypto; do
  A="$ROOT/apps/$app"; B="$A/.brand-build"
  python3 "$RENDER" "$B/icon-tile.svg" -o "$A/src/app/icon.png" --size 512
  python3 "$RENDER" "$B/icon-square.svg" -o "$A/src/app/apple-icon.png" --size 180
  python3 "$RENDER" "$B/favicon.svg" --ico "$A/src/app/favicon.ico" --ico-sizes 16 32 48
  for s in 192 512; do
    python3 "$RENDER" "$B/icon-tile.svg" -o "$A/public/brand/icon-$s.png" --size "$s"
    python3 "$RENDER" "$B/icon-square.svg" -o "$A/public/icons/icon-$s.png" --size "$s"
  done
  python3 "$RENDER" "$B/logo.svg" -o "$A/public/brand/logo.png" --width 1200 --height 200
done
