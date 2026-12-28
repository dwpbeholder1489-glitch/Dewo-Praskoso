#!/bin/bash
# Lembar pratinjau (motion-qa): bash lembar.sh nama 30,60,90 [Promo|Beat]. Untuk Beat, angka = KETUKAN lagu.
C=${3:-Promo}; F=$2; [ $C = Beat ] && F=$(python3 -c "print(','.join(str(round(float(x)*1800/130)*5) for x in '$2'.split(',')))")
rm -rf pratinjau/$1; npx remotion render src/index.ts $C pratinjau/$1 --frames=$F --image-format=jpeg --scale=0.34 --concurrency=4 --muted --log=error
montage $(ls pratinjau/$1/* | sort -V) -tile 8x -geometry +6+6 -background '#888' pratinjau/$1.jpg
