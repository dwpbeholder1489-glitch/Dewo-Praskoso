#!/usr/bin/env bash
# Susun narasi final dari rekaman CapCut (keputusan pemilik 11 Des 2026). Suara TIDAK dipercepat.
# 1) 28,90–29,64 dtk (bunyi aneh setelah "Masalahnya") -> hening
# 2) sisip hening 0,4 dtk di 58,05 (sebelum "Anjir") dan 0,6 dtk di 144,30 (sebelum "PRASARA")
# Peta waktu: t < 58,05 -> t ; 58,05–144,30 -> t + 0,4 ; > 144,30 -> t + 1,0
set -euo pipefail
cd "$(dirname "$0")/.."
IN=public/audio/narasi-capcut.m4a
OUT=public/audio/narasi-ep01.wav
ffmpeg -v error -y -i "$IN" -filter_complex "
[0:a]volume=enable='between(t,28.90,29.64)':volume=0,asplit=3[a][b][c];
[a]atrim=0:58.05,asetpts=PTS-STARTPTS[a1];
[b]atrim=58.05:144.30,asetpts=PTS-STARTPTS[b1];
[c]atrim=144.30,asetpts=PTS-STARTPTS[c1];
anullsrc=r=48000:cl=mono,atrim=0:0.4[s1];
anullsrc=r=48000:cl=mono,atrim=0:0.6[s2];
[a1][s1][b1][s2][c1]concat=n=5:v=0:a=1[o]" -map "[o]" -ac 1 -ar 48000 "$OUT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
