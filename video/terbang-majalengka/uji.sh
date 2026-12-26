# bash uji.sh "detik,detik ..." [n]   -> gambar uji kecil di $S/maja/u_<detik>.jpg ; tiap kelompok = satu proses
cd "$(dirname "$0")"; S=${S:-/tmp}; cat adegan_*.js susunan.js > film.js; export MODUL=${MODUL:-$S/w/node_modules} GL=${GL:-mesa} W=${W:-960} H=${H:-540}
for k in $1; do timeout 170 node render.mjs foto $k $S/maja/u_%.jpg ${2:-3} | grep -v "ms$" & done; wait
f=""; for t in ${1//,/ }; do f="$f $S/maja/u_$(printf %.2f $t).jpg"; done; montage $f -tile ${T:-3}x -geometry 660x+4+4 $S/maja/m.jpg
