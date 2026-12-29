#!/bin/bash
# alat/draf.sh <folder kerja> <skala> <keluar.mp4> [lain-lain] : film dari latar & lapisan di folder kerja
cd "$(dirname "$0")/.."; for d in latar gerak; do rm -rf "public/$d"; ln -s "$PWD/$1/$d" "public/$d"; done
npx remotion render Film "$3" --scale="$2" --concurrency=4 --log=error --crf=${CRF:-20} "${@:4}"
