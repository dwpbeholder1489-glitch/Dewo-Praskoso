import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SceneCtx } from "./gerak";
import { MasukZoom, Sapuan } from "./mg";
import { DURASI, NARASI } from "./waktu";
import { FONT, VIDEO, W } from "./tema";
import * as A from "./adegan";

const fps = VIDEO.fps;
const fr = (s: number) => Math.round(s * fps);

/** [mulai (detik), adegan] — berurutan; adegan berakhir saat adegan berikutnya mulai. */
export const URUTAN: [number, React.FC][] = [
  [0, A.A_Hook], [4.0, A.A_Rumah], [12.4, A.A_Seratus], [17.2, A.A_Solusi], [19.8, A.A_Sensor], [25.9, A.A_Hemat],
  [28.15, A.A_Pasang], [30.87, A.A_Turun], [35.1, A.A_CEO], [38.5, A.A_Masalah], [40.5, A.A_KamarMandi], [51.5, A.A_Senam],
  [57.5, A.A_Semua], [69.1, A.A_Menyesuaikan], [76.53, A.A_Padahal], [81.13, A.A_Kebalik], [82.57, A.A_Tukar],
  [89.0, A.A_Sering], [92.03, A.A_Tambahan], [99.23, A.A_Aturan], [105.27, A.A_NggakAda], [111.07, A.A_GerakButuh],
  [115.07, A.A_Bisnis], [121.3, A.A_TigaApp], [134.73, A.A_Kelompok], [137.5, A.A_Beban], [143.53, A.A_Sibuk],
  [148.73, A.A_Waktu], [153.13, A.A_Terhubung], [159.7, A.A_Melayani], [163.13, A.A_Penasaran], [165.2, A.A_Penutup],
];

/** Pergantian bagian cerita: sapuan warna diagonal. */
const SAPUAN = [17.2, 69.1, 89.0, 115.07, 137.5];
/** Potong keras tanpa zoom masuk. */
const POTONG = [38.5, 40.5, 81.13, 165.2];

/** Efek suara: [detik, berkas, volume]. Semua bunyi buatan kode (public/sfx). */
export const SFX: [number, string, number][] = [
  [0.3, "pop", .4], [2.4, "retak", .35], [3.3, "cap", .45],
  [6.3, "saklar", .6], [6.4, "cap", .3], [8.9, "saklar", .6], [9.0, "cap", .3], [11.2, "saklar", .6], [11.3, "cap", .3],
  [13.6, "pop", .35], [16.0, "cap", .5], [16.3, "alarm", .25],
  [17.25, "whoosh", .45], [18.6, "ding", .4], [20.0, "geser", .35], [21.9, "centang", .3], [22.6, "saklar", .6], [24.1, "tanya", .3], [25.35, "padam", .55],
  [25.97, "centang", .35], [26.71, "centang", .35], [27.51, "kaching", .4],
  [28.5, "pop", .3], [28.95, "pop", .3], [29.4, "pop", .3], [29.85, "pop", .3],
  [31.6, "geser", .35], [33.7, "naik", .4], [34.0, "cap", .4], [35.6, "whoosh", .3], [36.4, "sorak", .5],
  [38.55, "hantam", .75], [40.0, "cap", .35],
  [41.6, "tanya", .3], [44.2, "padam", .65], [46.0, "whoosh", .3], [46.6, "whoosh", .25], [47.8, "saklar", .6], [49.9, "padam", .65],
  [51.7, "whoosh", .25], [52.3, "whoosh", .25], [52.9, "whoosh", .25], [55.2, "hantam", .6], [55.6, "cap", .5],
  [57.7, "pop", .3], [59.6, "padam", .4], [61.5, "pop", .3], [62.8, "padam", .4], [64.0, "pop", .3], [66.5, "padam", .4],
  [69.4, "geser", .3], [73.6, "cap", .4], [76.8, "ding", .35], [81.3, "glitch", .45], [81.8, "hantam", .6], [81.9, "cap", .45],
  [82.8, "geser", .3], [85.8, "retak", .35], [89.2, "whoosh", .35], [90.6, "cap", .45],
  [92.3, "centang", .3], [96.6, "retak", .3], [97.2, "retak", .3], [97.4, "cap", .45], [97.8, "retak", .3], [98.4, "retak", .3],
  [99.6, "cap", .5], [101.7, "ketik", .35], [103.2, "centang", .35],
  [105.4, "tanya", .3], [106.6, "notif", .45], [109.2, "glitch", .35], [111.3, "centang", .35], [113.4, "retak", .4], [114.2, "cap", .45],
  [115.1, "whoosh", .4], [118.4, "notif", .35],
  [121.6, "data", .35], [125.8, "ketik", .35], [127.7, "ketik", .35], [129.5, "ketik", .35], [132.9, "cap", .45],
  [135.0, "hantam", .5], [137.55, "whoosh", .35], [139.0, "naik", .3], [141.5, "geser", .35],
  [145.0, "notif", .3], [145.7, "notif", .3], [146.4, "notif", .35], [147.1, "notif", .35],
  [149.5, "naik", .35], [151.3, "centang", .3], [151.8, "centang", .3], [152.3, "centang", .3],
  [154.2, "pop", .3], [156.2, "centang", .3], [156.7, "centang", .3], [157.2, "centang", .3], [157.6, "ding", .35],
  [159.9, "padam", .35], [163.3, "tanya", .35], [167.06, "cap", .5],
];

/** Takarir kinetik: kata menyala mengikuti suara (waktu kata dibagi sebanding panjang kata). */
const Subtitle: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / fps;
  const k = NARASI.find(([a, b]) => s >= a - 0.05 && s <= b + 0.3);
  if (!k) return null;
  const [a, b, teks] = k;
  const kata: { t: string; kunci: boolean }[] = [];
  let dalam = false;
  for (const w of teks.split(/\s+/)) {
    const n = (w.match(/\*/g) || []).length;
    kata.push({ t: w.replace(/\*/g, ""), kunci: dalam || n > 0 });
    if (n % 2 === 1) dalam = !dalam;
  }
  const bobot = kata.map((w) => w.t.length + 2);
  const total = bobot.reduce((x, y) => x + y, 0);
  const masuk = interpolate(s, [a - 0.05, a + 0.12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  let acc = 0;
  return (
    <div style={{ position: "absolute", left: 70, right: 130, bottom: 430, display: "flex", justifyContent: "center", opacity: masuk, transform: `translateY(${(1 - masuk) * 20}px)` }}>
      <div style={{ fontFamily: FONT, fontSize: 50, fontWeight: 800, lineHeight: 1.2, textAlign: "center", textWrap: "balance", letterSpacing: -0.5, background: "rgba(3,35,27,.72)", border: "2px solid rgba(74,222,128,.25)", borderRadius: 28, padding: "14px 20px 16px", boxShadow: "0 12px 40px rgba(0,0,0,.25)" }}>
        {kata.map((w, i) => {
          const t0 = a + ((b - a) * acc) / total;
          acc += bobot[i];
          const t1 = a + ((b - a) * acc) / total;
          const sudah = s >= t0;
          const kini = s >= t0 && s < t1 + 0.08;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 10px", color: w.kunci && sudah ? W.kuning : W.putih, opacity: sudah ? 1 : 0.38, transform: `scale(${kini ? 1.07 : 1})`, textShadow: "0 3px 10px rgba(0,0,0,.5)" }}>{w.t}</span>
          );
        })}
      </div>
    </div>
  );
};

const Musik: React.FC = () => (
  <Audio src={staticFile("musik/musik.m4a")} volume={(f) => interpolate(f, [0, fr(38.45), fr(38.5), fr(40.3), fr(40.6), fr(164.8), fr(165.3)], [0.3, 0.3, 0.05, 0.05, 0.3, 0.3, 0], { extrapolateRight: "clamp" })} />
);

export const VideoLampu: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {URUTAN.map(([mulai, C], i) => {
      const akhir = i + 1 < URUTAN.length ? URUTAN[i + 1][0] : DURASI;
      return (
        <Sequence key={i} from={fr(mulai)} durationInFrames={fr(akhir) - fr(mulai)} name={C.name || `adegan ${i}`}>
          <SceneCtx.Provider value={mulai}>
            {SAPUAN.includes(mulai) || POTONG.includes(mulai) ? <C /> : <MasukZoom><C /></MasukZoom>}
          </SceneCtx.Provider>
        </Sequence>
      );
    })}
    {SAPUAN.map((t) => <Sapuan key={t} dari={fr(t) - 9} />)}
    <Subtitle />
    <Audio src={staticFile("audio/narasi.m4a")} />
    <Musik />
    {SFX.map(([t, n, v], i) => (
      <Sequence key={`s${i}`} from={fr(t)} durationInFrames={fr(2)} name={`sfx ${n}`}>
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const TOTAL_FRAME = fr(DURASI);
