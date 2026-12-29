#!/bin/bash
# alat/render3d.sh <python> <folder kerja> <lebar latar> <sampel> <lebar gerak> <sampel> [shot ...]
# Latar kunci semua set + lapisan benda bergerak tiap shot, 2 proses sekaligus. Bisa dilanjutkan: berkas yang sudah ada dilewati.
cd "$(dirname "$0")/.."; PY=$1; K=$2; LL=$3; SL=$4; LG=$5; SG=$6; shift 6; mkdir -p "$K/log" "$K/kunci" "$K/gerak"; node alat/jalur.mjs "$K/jalur.json" >/dev/null
{ [ -z "$TANPA_LATAR" ] && node -e 'new Set(JSON.parse(require("fs").readFileSync(process.argv[1])).map(s=>s.set)).forEach(s=>console.log("L",s))' "$K/jalur.json"
  node -e 'const p=process.argv.slice(2);JSON.parse(require("fs").readFileSync(process.argv[1])).filter(s=>!p.length||p.includes(s.nama)).forEach(s=>console.log("G",s.set,s.nama))' "$K/jalur.json" "$@"; } |
xargs -P 2 -L 1 bash -c 'K=$1; if [ "$6" = L ]; then "$0" blender/render.py $7 $K/jalur.json $K/kunci $2 $3 >$K/log/L-$7.txt 2>&1; else "$0" blender/render.py $7 $K/jalur.json $K/gerak $4 $5 gerak $8 >$K/log/G-$8.txt 2>&1; fi; echo "$6 $7 $8 selesai $? $(date +%H:%M:%S)"' "$PY" "$K" $LL $SL $LG $SG
