#!/bin/sh
# Turns real app captures into the web images the Sloomo page uses.
#   scripts/sloomo-art.sh <folder with the PNG captures> [wide art for link previews, PNG/JPG]
# The captures keep the names from Sloomo's design/store-screenshots/v2/raw/en (1320 x 2868, iPhone 17 Pro Max).
# See docs/SLOOMO_ART_SWAP.md.
set -eu
SRC=${1:?usage: scripts/sloomo-art.sh <captures folder> [preview art]}
OUT=$(cd "$(dirname "$0")/.." && pwd)/public/sloomo/art
mkdir -p "$OUT"
missing=0
for name in tonight-idle tonight-rain tonight-fire-idle tonight-fire tonight-ocean-idle tonight-ocean story stories mixer morning pip wardrobe; do
  if [ ! -f "$SRC/$name.png" ]; then echo "missing: $SRC/$name.png (old image kept)"; missing=1; continue; fi
  for w in 480 880; do
    cwebp -quiet -q 84 -m 6 -sharp_yuv -resize "$w" 0 "$SRC/$name.png" -o "$OUT/$name-$w.webp"
  done
done
# Link preview (1200 x 630): the middle of the store header art, where the title and Pip are.
if [ -n "${2:-}" ]; then
  ffmpeg -v error -y -i "$2" -vf "crop=iw*0.52:iw*0.52*630/1200:(iw-ow)/2:ih*0.12,scale=1200:630:flags=lanczos" -q:v 3 -update 1 "$OUT/link-preview.jpg"
fi
ls -la "$OUT"
exit $missing
