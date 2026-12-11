/**
 * Efek suara (sfx/gen.py, bunyi buatan kode) & volume musik. Cue sheet lengkap + alasan: naskah/masalahnya-ep01/sfx-cue.md.
 * detik = puncak visual (Ep01 memulai bunyi 2 frame lebih awal). Aturan sfx/README.md: narasi 1, efek 0,2–0,4.
 */
export const EFEK_SUARA: { nama: string; detik: number; volume: number }[] = [
  { nama: "pop", detik: 9.25, volume: 0.25 }, // label 2017
  { nama: "notif", detik: 14.0, volume: 0.25 }, // lemari datang + kilau
  { nama: "tik", detik: 16.0, volume: 0.2 }, // time-lapse barang masuk
  { nama: "tik", detik: 16.4, volume: 0.2 },
  { nama: "tik", detik: 16.8, volume: 0.2 },
  { nama: "tik", detik: 17.2, volume: 0.2 },
  { nama: "whoosh", detik: 18.25, volume: 0.22 }, // masuk orbit
  { nama: "pop", detik: 24.38, volume: 0.25 }, // "kursi"
  { nama: "whoosh", detik: 30.05, volume: 0.2 }, // setelah hening MASALAHNYAAA
  { nama: "kardus", detik: 31.85, volume: 0.4 }, // barang jatuh dari lemari
  { nama: "kardus", detik: 32.05, volume: 0.3 },
  { nama: "tik", detik: 33.05, volume: 0.3 }, // crash zoom
  { nama: "pop", detik: 46.15, volume: 0.3 }, // simpan 1
  { nama: "pop", detik: 48.55, volume: 0.3 }, // simpan 2
  { nama: "pop", detik: 51.95, volume: 0.3 }, // simpan 3
  { nama: "whoosh", detik: 52.62, volume: 0.3 }, // whip ke fantasi
  { nama: "notif", detik: 56.2, volume: 0.22 }, // kilau pahlawan
  { nama: "kardus", detik: 68.9, volume: 0.35 }, // lemari tambahan mendarat
  { nama: "whoosh", detik: 76.25, volume: 0.2 }, // crane up
  { nama: "kardus", detik: 95.35, volume: 0.3 }, // pintu lemari menutup
  { nama: "whoosh", detik: 96.5, volume: 0.25 }, // pintu gudang membuka
  { nama: "pop", detik: 109.6, volume: 0.25 }, // label DISKON
  { nama: "kardus", detik: 112.0, volume: 0.3 }, // kardus ke rak
  { nama: "kardus", detik: 113.0, volume: 0.25 },
  { nama: "koin", detik: 119.1, volume: 0.22 }, // simbol Rp
  { nama: "tik", detik: 120.75, volume: 0.35 }, // gembok terkunci
];

/** Musik latar buatan kode (musik/buat_musik.py). Volume rendah; hening di MASALAHNYAAA, Anjir, dan sebelum PRASARA. */
export const MUSIK_VOLUME = 0.25; // berkas musik −23 LUFS → ±−35 LUFS di bawah narasi (−21); ubah di sini bila terlalu keras/pelan
