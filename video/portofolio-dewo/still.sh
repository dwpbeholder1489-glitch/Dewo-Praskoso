#!/bin/sh
# Gambar diam tiap adegan -> out/diam/
npx remotion render Portofolio out/diam --sequence --frames=60,165,285,480,750,1035,1275,1470,1680 --image-format=png --scale=${1:-1}
