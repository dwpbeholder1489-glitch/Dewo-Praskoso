#!/bin/sh
# Gambar diam tiap adegan (pose akhir) -> out/diam/
npx remotion render Portofolio out/diam --sequence --frames=95,190,310,480,750,1035,1275,1470,1680 --image-format=png --scale=${1:-1}
