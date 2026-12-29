#!/bin/bash
# draf.sh <tiap-n-frame> [awal-akhir] : lembar pratinjau (40 gambar per lembar) → out/lembar-*.jpg
set -e; cd "$(dirname "$0")/.."; B=${BDL:-/tmp/bdl-ep02}; mkdir -p out
[ -n "$PAKAI" ] || { rm -rf "$B"; npx remotion bundle --out-dir "$B" >/dev/null 2>&1; }
rm -rf out/seq out/lembar-*
npx remotion render "$B" Gambar out/seq --sequence --image-format=jpeg --every-nth-frame="$1" ${2:+--frames=$2} --scale=0.25 --concurrency=4 --log=error
ls out/seq/*.jp*g | split -l 40 - out/lembar-
for d in out/lembar-??; do montage $(cat "$d") -tile 10x -geometry 236x+2+2 "$d.jpg" & done; wait
