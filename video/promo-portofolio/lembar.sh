#!/bin/bash
# Lembar pratinjau: bash lembar.sh nama 30,60,90   → pratinjau/nama.jpg (motion-qa langkah 2)
rm -rf pratinjau/$1; npx remotion render src/index.ts Promo pratinjau/$1 --frames=$2 --image-format=jpeg --scale=0.34 --concurrency=4 --muted --log=error
montage $(ls pratinjau/$1/* | sort -V) -tile 8x -geometry +6+6 -background '#888' pratinjau/$1.jpg
