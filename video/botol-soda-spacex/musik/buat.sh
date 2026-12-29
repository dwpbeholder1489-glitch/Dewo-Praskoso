#!/bin/bash
# buat.sh <salinan mesin anidoodle (sudah npm ci)> <folder kerja> : efek suara + narasi → public/audio/tanpa-musik.m4a
set -e
cd "$(dirname "$0")/.."; AKAR=$PWD; MESIN=$1; KERJA=$2; mkdir -p "$KERJA" public/audio
"$MESIN/node_modules/.bin/esbuild" musik/efek.entry.ts --bundle --platform=node --format=esm --alias:MESIN="$MESIN/src" --alias:remotion="$AKAR/node_modules/remotion" --outfile="$KERJA/efek.mjs" --log-level=error --banner:js='import{createRequire}from"module";const require=createRequire(import.meta.url);'
NODE_PATH="$MESIN/node_modules" node "$KERJA/efek.mjs" "$KERJA"
"${PYTHON:-python3}" musik/campur.py public/audio/narasi-asli.m4a "$KERJA" public/audio
