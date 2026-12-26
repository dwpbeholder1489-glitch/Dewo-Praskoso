cd "$(dirname "$0")"; cat adegan_*.js susunan.js > film.js; export MODUL=${MODUL:-$S/w/node_modules} GL=mesa W=960 H=540
for k in $1; do O="{\"g\":\"$k\"}" timeout 100 node render.mjs foto 1 $S/maja/g_$k.jpg 6 | grep -v "ms$" & done; wait; f=""; for k in $1; do f="$f $S/maja/g_$k.jpg"; done; montage $f -tile 2x -geometry +4+4 $S/maja/m.jpg
