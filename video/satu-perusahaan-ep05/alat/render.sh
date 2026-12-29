#!/bin/bash
# alat/render.sh <python dgn bpy> <folder kerja> <set> [lebar] [sampel] [saringan shot]
set -e; cd "$(dirname "$0")/.."; PY=$1; K=$2; mkdir -p "$K/kunci"; node alat/jalur.mjs "$K/jalur.json" >/dev/null
"$PY" blender/render.py "$3" "$K/jalur.json" "$K/kunci" "${4:-1080}" "${5:-8}" "${6:-}" 2>&1 | grep -E "KUNCI|SELESAI|Error|error:|line [0-9]" | grep -vE "EGL|CUEW"
