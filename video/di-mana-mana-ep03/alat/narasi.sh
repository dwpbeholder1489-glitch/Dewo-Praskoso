#!/bin/bash
# alat/narasi.sh <python+numpy> <folder kerja> : susun public/audio/narasi.wav dari narasi-asli.m4a
set -e; cd "$(dirname "$0")/.."; npx esbuild src/naskah.ts --bundle --platform=node --format=cjs --outfile=out/naskah.cjs --log-level=error
node -e 'const n=require("./out/naskah.cjs");require("fs").writeFileSync(process.argv[1],JSON.stringify({potong:n.POTONG,durasi:n.DURASI/30}));console.log("durasi",n.DURASI/30)' "$2/potong.json"
ffmpeg -v error -y -i public/audio/narasi-asli.m4a -ac 1 -ar 48000 "$2/narasi.wav"; "$1" alat/suara.py "$2/potong.json" "$2/narasi.wav" public/audio/narasi.wav
