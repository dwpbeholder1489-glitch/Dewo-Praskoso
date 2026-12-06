import SUARA from "./suara.json";

/** Jadwal Ep02 (detik di dalam adegan). Durasi baris dari rekaman pemilik (src/ep02/suara.json). */
export type Baris = { tokoh: "lyra" | "kode" | "dewo"; teks: string; dur: number; env: number[] };
export const SUARA_BARIS = SUARA as unknown as Record<string, Baris>;

type Adegan = {
  nama: string;
  dur: number;
  /** [id baris, mulai (detik)] */
  baris: [string, number][];
  /** [mulai (detik), nama sfx, volume] */
  efek: [number, string, number][];
};

export const ADEGAN: Adegan[] = [
  {
    nama: "penjahat",
    dur: 25,
    baris: [["01", 3.0], ["02", 6.2], ["03", 10.2], ["04", 13.5], ["05", 15.8], ["06", 17.8]],
    efek: [[0.4, "whoosh", 0.5], [1.6, "pop", 0.6], [2.6, "notif", 0.7], [5.4, "ketik", 0.35], [15.6, "notif", 0.6], [16.3, "kartu", 0.5], [21.2, "hantam", 0.8]],
  },
  {
    nama: "rencana",
    dur: 28,
    baris: [["07", 0.5], ["08", 7.2], ["09", 10.3], ["10", 15.6], ["11", 21.4], ["12a", 24.0], ["12b", 24.05]],
    efek: [[1.2, "data", 0.5], [3.4, "whoosh", 0.4], [10.6, "tanya", 0.25], [12.6, "whoosh", 0.6], [13.6, "pop", 0.6], [15.9, "kertas", 0.5], [17.4, "pop", 0.5], [18.9, "pop", 0.5], [20.6, "glitch", 0.6], [24.0, "scratch", 0.7], [24.1, "hantam", 0.6]],
  },
  {
    nama: "kejar",
    dur: 21,
    baris: [["13", 0.3], ["14", 2.5], ["15", 5.0], ["16", 7.5], ["17", 10.0], ["18", 12.2], ["19", 15.6]],
    efek: [[0.2, "whoosh", 0.6], [2.9, "kartu", 0.7], [3.3, "hantam", 0.4], [5.5, "kartu", 0.7], [5.9, "hantam", 0.4], [8.0, "kartu", 0.7], [8.4, "hantam", 0.4], [10.6, "kartu", 0.7], [11.0, "hantam", 0.4], [12.6, "ricuh", 0.3], [18.5, "alarm", 0.5]],
  },
  {
    nama: "ingatan",
    dur: 28,
    baris: [["20", 0.8], ["21", 5.4], ["22", 10.3], ["23", 15.0], ["24", 18.4], ["25", 23.0]],
    efek: [[0.2, "alarm", 0.6], [5.6, "glitch", 0.5], [7.6, "glitch", 0.4], [11.8, "ketik", 0.5], [13.2, "ding", 0.6], [19.6, "portal", 0.8], [21.6, "whoosh", 0.6], [22.4, "centang", 0.6]],
  },
  {
    nama: "stop",
    dur: 15.5,
    baris: [["26", 0.5], ["27", 4.0], ["28", 5.6], ["29", 8.9]],
    efek: [[3.4, "notif", 0.9], [5.3, "lambat", 0.8], [9.0, "pop", 0.5], [11.9, "tombol", 0.8], [12.3, "glitch", 0.4]],
  },
  {
    nama: "khianat",
    dur: 9,
    baris: [["30", 0.3], ["31", 2.2], ["32", 5.6]],
    efek: [[0.25, "scratch", 0.5], [3.2, "centang", 0.6], [5.4, "notif", 0.6]],
  },
  {
    nama: "twist",
    dur: 19.8,
    baris: [["33", 3.2], ["34", 6.6], ["35", 9.6], ["36", 11.6]],
    efek: [[0.2, "whoosh", 0.6], [1.4, "naik", 0.4], [5.0, "retak", 0.5], [15.0, "ketik", 0.35], [16.4, "sukses", 0.7], [18.6, "notif", 0.9]],
  },
];

export const FPS = 30;
export const fr = (detik: number) => Math.round(detik * FPS);

/** Frame awal tiap adegan & durasi total. */
export const AWAL: number[] = [];
let _a = 0;
for (const a of ADEGAN) {
  AWAL.push(_a);
  _a += fr(a.dur);
}
export const TOTAL = _a;

/** Semua baris dengan frame mulai absolut. */
export const TERJADWAL = ADEGAN.flatMap((a, i) =>
  a.baris.map(([id, t]) => ({ id, mulai: AWAL[i] + fr(t), ...SUARA_BARIS[id] })),
);

/** Frame mulai baris (lokal adegan) — dipakai komponen adegan. */
export const tB = (i: number, id: string) => {
  const b = ADEGAN[i].baris.find((x) => x[0] === id);
  if (!b) throw new Error(`baris ${id} tidak ada di adegan ${i}`);
  return fr(b[1]);
};
/** Frame akhir baris (lokal adegan). */
export const zB = (i: number, id: string) => tB(i, id) + Math.ceil(SUARA_BARIS[id].dur * FPS);

/** Bukaan mulut tokoh pada frame absolut (0..1), dari selubung suara. */
export const bukaan = (tokoh: string, f: number): number => {
  for (const b of TERJADWAL) {
    if (b.tokoh !== tokoh) continue;
    const i = f - b.mulai;
    if (i >= 0 && i < b.env.length) return b.env[i];
  }
  return 0;
};
