#!/bin/bash
# render_semua.sh <python> <folder> [proses=2] [shot ...]  (bisa dilanjutkan: potongan yang sudah ada dilewati)
PY=$1; O=$2; P=${3:-2}; shift 3; D=$(cd "$(dirname "$0")/../blender" && pwd)
[ $# -eq 0 ] && set -- $($PY $D/waktu.py | awk '{print $1}')
printf '%s\n' "$@" | xargs -P $P -I{} sh -c "[ -f $O/{}/data.json ] || { mkdir -p $O/{}; $PY $D/film.py {} $O/{} 720 4 15 > $O/{}/log.txt 2>&1; }"
