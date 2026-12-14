#!/usr/bin/env bash
# Efek sakuga transparan (WebM VP9+alpha) untuk Ep01 → public/efek/. Benih tetap → hasil sama persis.
set -e
cd "$(dirname "$0")/../../.."
H=.claude/skills/sakuga-vfx/video.html
O=video/masalahnya-ep01/public/efek
r(){ n=$1; d=$2; shift 2; node alat/rekam-kanvas.mjs $H --lebar 540 --tinggi 960 --skala 2 --durasi $d --transparan "$@" --out $O/$n.webm; }
r kilau 1.6 --aksi "0.05:efek.kilau(300,560,1.4)"
r jatuh 1.8 --aksi "0.05:efek.pecah(270,720,1.2)" --aksi "0.05:efek.hantam(270,330,'gachan',1.1)"
r pon 1.2 --aksi "0.05:efek.letup(270,400,'pon',1.0)"
r tebas 1.0 --aksi "0.05:efek.tebas(270,480,'',1.4)"
r kilau2 1.8 --aksi "0.05:efek.kilau(270,420,1.8)"
r asap 1.6 --aksi "0.05:efek.asap(270,800,1.3)"
echo EFEK-SELESAI
