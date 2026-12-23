#!/bin/bash
# Lembar pratinjau: bash alat/lembar.sh <setiap-n-frame> <keluaran.jpg> [awal-akhir]
set -e
D=$(mktemp -d)
npx remotion render UjiGaya "$D/s" --sequence --image-format=jpeg --scale=0.25 --every-nth-frame="$1" ${3:+--frames=$3} --muted --log=error
ffmpeg -v error -y -pattern_type glob -i "$D/s/*.jpeg" -vf "tile=8x4:padding=4" -frames:v 1 "$2"
rm -r "$D"
