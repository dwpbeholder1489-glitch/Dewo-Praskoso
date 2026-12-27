#!/bin/sh
# Mengisi public/aset/ dari situs pemilik + repo Dewo-Praskoso-Source.
# Pakai: sh ambil-aset.sh /jalur/ke/Dewo-Praskoso-Source
set -e
SRC=${1:?isi jalur repo Dewo-Praskoso-Source}
A="$(cd "$(dirname "$0")" && pwd)/public/aset"
B=https://dewo-prakoso.vercel.app
mkdir -p "$A/film" "$A/sampul" "$A/obj"
ambil() { curl -sSf -o "$A/$2" "$B/$1"; }
ambil tanda.svg tanda.svg
ambil aset/dewo.webp dewo.webp
ambil aset/huruf/instrument.woff2 instrument.woff2
for f in 01-Chrome-Dewo-D 02-Chrome-Infinity 03-Chrome-Star; do ambil aset/objek/$f.webp $f.webp; done
for f in kas analisis kos-kamar; do ambil aset/layar/$f.webp $f.webp; done
for f in ep3 drama1; do ambil aset/film/$f.webp film/$f.webp; done
curl -sSfL https://registry.npmjs.org/@fontsource/caveat/-/caveat-5.2.8.tgz | tar -xzO package/files/caveat-latin-700-normal.woff2 > "$A/caveat.woff2"
git -C "$SRC" fetch -q --depth 1 origin main
dari() { git -C "$SRC" show "FETCH_HEAD:video-promosi/$1" > "$A/$2"; }
dari font/pfi.woff2 pfi.woff2
for f in segara-asih puri-rembulan asmaradana sekar-surya kalangwan candrakirana; do dari promo-prasara/cov/$f.webp sampul/$f.webp; done
for f in bunga-00 bunga-08 kelopak-08 kelopak-16 kelopak-24; do dari promo-prasara/obj/$f.webp obj/$f.webp; done
