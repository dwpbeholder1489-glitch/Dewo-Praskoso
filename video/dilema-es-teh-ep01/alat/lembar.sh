#!/usr/bin/env bash
# Lembar pratinjau uji gerak: bash alat-lembar.sh <jarak frame> <hasil.jpg>
set -e
rm -rf out/seq; npx remotion render UjiGerak out/seq --sequence --image-format=jpeg --every-nth-frame="${1:-15}" --scale=0.4 --log=error
montage out/seq/*.jp*g -tile 8x -geometry 324x+3+3 "${2:-out/lembar.jpg}"
