// Versi "beat": semua waktu dalam KETUKAN lagu (130 BPM, 1 ketukan = 0,4615 dtk). 130 ketukan = tepat 60 dtk.
export const BPM = 130, SUB = 5, FPS = 30; // SUB = gambar per frame untuk blur gerak (dirata-rata ffmpeg, lihat render-beat.sh)
export const FRAME = 1800, KE_FRAME = (FPS * 60) / BPM;
export const B = { chat: 0, kenalan: 12, cari: 20, jeda: 28, prasara: 32, undangan: 52, hunian: 64, revisi: 76, demo: 88, tim: 104, kata: 116, akhir: 124, habis: 130 };
export const CHAT: [number, boolean, string][] = [[-0.5, true, 'bisa bikin website?'], [2, false, 'bisa.'], [3.5, true, 'kalau aplikasi?'], [5.5, false, 'bisa juga.'], [7, true, 'animasi sekalian??'], [9, false, 'bisa. orangnya sama']];
export const KASIR = [32, 36, 40, 44, 48];
export const LANGKAH_TIM: [number, string][] = [[109, 'ide'], [110, 'rancang'], [111, 'bangun'], [112, 'uji'], [113, 'tayang']];
