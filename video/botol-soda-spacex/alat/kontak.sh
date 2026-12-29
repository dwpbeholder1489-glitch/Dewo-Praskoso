#!/bin/bash
# alat/kontak.sh <python> <folder> "<set frame> <set frame> ..." : gambar uji kecil, 2 sekaligus
cd "$(dirname "$0")/.."; PY=$1; K=$2; shift 2; mkdir -p "$K" out; node alat/jalur.mjs out/jalur.json >/dev/null
printf '%s\n' "$@" | xargs -P 2 -L 1 bash -c '"$0" blender/render.py "$2" out/jalur.json "$1" 300 5 "$3" 2>&1 | grep -E "KUNCI|Error|error:|File .*line|line [0-9]+, in" | grep -vE "EGL|CUEW"' "$PY" "$K"
