#!/bin/bash
# Render versi "beat": 150 gambar/dtk → tiap 5 gambar dirata-rata jadi 1 frame (blur gerak asli) + suara. bash render-beat.sh [skala]
set -e; mkdir -p out
npx remotion render src/index.ts Beat out/sub.mp4 --scale=${1:-1} --crf=12 --x264-preset=veryfast --concurrency=4 --muted --log=error
ffmpeg -v error -y -r 150 -i out/sub.mp4 -i public/musik/beat.wav -filter_complex "[0:v]tmix=frames=5:weights='1 1 1 1 1',select='eq(mod(n,5),4)',setpts=N/(30*TB),fps=30,format=yuv420p[v]" -map "[v]" -map 1:a -frames:v 1800 -c:v libx264 -crf 17 -preset medium -c:a aac -b:a 256k -movflags +faststart -t 60 out/promo-beat-60dtk.mp4
rm out/sub.mp4; echo SELESAI
