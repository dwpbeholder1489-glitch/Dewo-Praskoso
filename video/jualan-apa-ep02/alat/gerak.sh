#!/bin/bash
# video kecil bisu untuk mengukur gerak & cek macet → out/kecil.mp4
set -e; cd "$(dirname "$0")/.."; B=${BDL:-/tmp/bdl-ep02}; rm -rf "$B"; npx remotion bundle --out-dir "$B" >/dev/null 2>&1; mkdir -p out
npx remotion render "$B" Gambar out/kecil.mp4 --scale=0.25 --concurrency=4 --log=error --muted
