#!/bin/bash
# uji.sh <python> <folder> <lebar> <spl> "shot detik" ...  -> gambar uji, 2 proses sekaligus
PY=$1; O=$2; W=$3; S=$4; shift 4; D=$(cd "$(dirname "$0")/../blender" && pwd)
printf '%s\n' "$@" | xargs -P 3 -L 1 sh -c 'timeout 280 '"$PY $D"'/film.py $0 '"$O $W $S"' 15 $1 > '"$O"'/$0.log 2>&1; grep -A12 "Traceback" '"$O"'/$0.log | tail -5 | sed "s/^/$0: /"'
