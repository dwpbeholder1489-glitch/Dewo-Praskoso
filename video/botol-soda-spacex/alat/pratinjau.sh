#!/bin/bash
# alat/pratinjau.sh <python dgn bpy 5.3> <set> <frame> [lebar] [sampel] : satu latar 3D → public/latar, lalu gambar lengkap → out/
set -e; cd "$(dirname "$0")/.."; mkdir -p out public/latar; node alat/jalur.mjs out/jalur.json >/dev/null
"$1" blender/render.py "$2" out/jalur.json public/latar "${4:-1080}" "${5:-96}" "$3" 2>&1 | grep -E "KUNCI|Error|error:|File .*line" | grep -vE "EGL|CUEW" || true
npx remotion still Film "out/$2.png" --frame="$3" --log=error
