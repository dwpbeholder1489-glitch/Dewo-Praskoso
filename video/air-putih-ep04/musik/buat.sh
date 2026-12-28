#!/bin/bash
# buat.sh <salinan mesin anidoodle (sudah npm ci)> <rekaman narasi asli .wav, atau - bila belum ada> <folder kerja> [nama lagu ...]
# Merender lagu + efek, lalu mencampurnya mengikuti waktu di src/naskah.ts & src/efek.ts.
set -e
cd "$(dirname "$0")/.."; AKAR=$PWD; MESIN=$1; REK=$2; KERJA=$3; shift 3; mkdir -p "$KERJA" public/audio
cp musik/lagu.ts "$MESIN/src/canvas-core/music/pieces/lagu.ts"
(cd "$MESIN" && for n in ${@:-tetes terik kilau tempo megah pabrik putar terang gerimis}; do ANIDOODLE_THREADS=1 node tools/music.mjs render "src/canvas-core/music/pieces/lagu.ts#$n" "$KERJA/$n.wav" >"$KERJA/$n.log" 2>&1 & done; wait)
"$MESIN/node_modules/.bin/esbuild" musik/efek.entry.ts --bundle --platform=node --format=esm --alias:MESIN="$MESIN/src" --alias:remotion="$AKAR/node_modules/remotion" --outfile="$KERJA/efek.mjs" --log-level=error --banner:js='import{createRequire}from"module";const require=createRequire(import.meta.url);'
NODE_PATH="$MESIN/node_modules" node "$KERJA/efek.mjs" "$KERJA"
"${PYTHON:-python3}" musik/campur.py "$REK" "$KERJA" public/audio
