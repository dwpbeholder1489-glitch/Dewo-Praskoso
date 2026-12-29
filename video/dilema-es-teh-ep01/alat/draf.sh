#!/bin/bash
# draf.sh <tiap-n-frame> <kolom> : lembar pratinjau seluruh film
set -e; cd "$(dirname "$0")/.."; B=${BDL:-/tmp/bdl-dilema}
npx remotion bundle --out-dir "$B" >/dev/null 2>&1; rm -rf out/seq out/lembar-*
npx remotion render "$B" Gambar out/seq --sequence --image-format=jpeg --every-nth-frame="$1" --scale=0.4 --concurrency=4 --log=error
ls out/seq/*.jp*g | split -l 40 - out/lembar-
for d in out/lembar-??; do montage $(cat "$d") -tile "${2:-10}x" -geometry 250x+3+3 "$d.jpg" & done; wait
