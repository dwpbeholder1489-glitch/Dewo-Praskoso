#!/bin/bash
S=/tmp/claude-0/s/952685976591/scratchpad; cd /home/user/Dewo-Praskoso/video/rice-cooker
A=(); for n in $(seq 1 42); do case $n in 10|12|19|22|28|39) k=s${n}a,s${n}b;; 41) k=s41a,s41b,s41c;; *) k=s$(printf %02d $n);; esac; A+=($n:$k); done
time $S/v/bin/python alat/uji.py $S/final $S/film.wav $S/rice_cooker_1080p.mp4 "${A[@]}" 2>&1 | tail -3
f=$S/rice_cooker_1080p.mp4; ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv $f; ls -la $f
ffmpeg -hide_banner -i $f -vf "freezedetect=n=0.0005:d=0.6,blackdetect=d=0.1" -af ebur128=peak=true -f null - 2>&1 | grep -E "freeze_|black_|^ +I:|Peak:" | tail -20
ffmpeg -v error -y -i $f -vf "fps=1/2.3,scale=170:-1,tile=12x5:padding=3" -frames:v 1 $S/lfilm.jpg; echo JADI
