#!/bin/bash
# gambar uji cepat: uji.sh <keluar.jpg> <kolom> shot:detik,.. shot:detik,..   (3 proses, kecil)
P=/tmp/claude-0/s/952685976591/scratchpad; K=$1; C=$2; shift 2; D=$P/uji; mkdir -p $D
cd "$(dirname "$0")"
printf '%s\n' "$@" | xargs -P 4 -I{} sh -c 'a={}; timeout 170 '$P'/v/bin/python film.py ${a%%:*} '$D' ${L:-300} 4 24 ${a#*:} > '$D'/${a%%:*}.log 2>&1; grep -hE "^[A-Za-z]*Error:|, line .*(adegan|barang|alat_masak|kos|orang)" '$D'/${a%%:*}.log'
F=(); for a in "$@"; do for t in $(echo ${a#*:} | tr , ' '); do F+=("$D/${a%%:*}_$(printf %.2f $t).jpg"); done; done
$P/v/bin/python - "$K" "$C" "${F[@]}" <<'P'
import sys, cv2, numpy as np, os
k, c, f = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
I = [cv2.imread(x) if os.path.exists(x) else None for x in f]
s = next((i.shape for i in I if i is not None), (533, 300, 3))
I = [np.zeros(s, np.uint8) if i is None else i for i in I]
for i, x in zip(I, f): cv2.putText(i, os.path.basename(x)[:-4], (6, 18), 0, .5, (0, 0, 255), 1)
while len(I) % c: I.append(np.zeros(s, np.uint8))
cv2.imwrite(k, np.vstack([np.hstack(I[j:j + c]) for j in range(0, len(I), c)]))
P
