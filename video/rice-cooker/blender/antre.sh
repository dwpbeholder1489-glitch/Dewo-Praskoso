#!/bin/bash
# pekerja render: antre.sh <i> <n> <daftar.txt> <folder>; membaca daftar shot berulang sampai ada baris SELESAI
cd "$(dirname "$0")"; P=/tmp/claude-0/s/952685976591/scratchpad
while true; do
  baru=0
  for s in $(grep -v SELESAI $3); do
    [ -e $4/.$s.$1 ] && continue
    baru=1
    timeout 5400 $P/v/bin/python film.py $s $4 720 6 24 $1/$2 >> $4/log_$1.txt 2>&1 && touch $4/.$s.$1 || { echo "GAGAL $s $1" >> $4/gagal.txt; touch $4/.$s.$1; }
  done
  [ $baru = 0 ] && { grep -q SELESAI $3 && exit 0; sleep 20; }
done
