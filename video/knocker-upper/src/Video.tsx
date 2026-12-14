import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { SceneCtx } from "./gerak";
import { MasukZoom, Sapuan } from "./mg";
import { DURASI, NARASI } from "./waktu";
import { FONT, VIDEO, W } from "./tema";
import * as B1 from "./adegan/bagian1";
import * as B2 from "./adegan/bagian2";
import * as B3 from "./adegan/bagian3";

const fps = VIDEO.fps;
const fr = (s: number) => Math.round(s * fps);

/** [mulai (detik), adegan] — berurutan; adegan berakhir saat adegan berikutnya mulai. */
export const URUTAN: [number, React.FC][] = [
  [0, B1.A_Hook], [1.72, B1.A_Nggak], [7.95, B1.A_Modal], [11.6, B1.A_Bayar], [15.45, B1.A_Beneran],
  [17.45, B1.A_Inggris], [19.7, B1.A_Revolusi], [22.7, B1.A_TepatWaktu], [25.7, B1.A_Potong], [28.7, B1.A_Alarm],
  [34.3, B1.A_Solusi], [39.35, B1.A_Profesi], [42.4, B1.A_Keliling], [47.5, B1.A_Kacang], [52.35, B1.A_Mimpi], [57.9, B1.A_Romansa],
  [61.1, B2.A_Mingguan], [64.5, B2.A_Langganan], [67.9, B2.A_Ojek], [74.55, B2.A_Keunggulan], [83.3, B2.A_Snooze],
  [87.65, B2.A_Kurva], [99.5, B2.A_Reputasi], [106.1, B2.A_Kompetitor], [107.9, B2.A_Spek], [114.55, B2.A_BukanManusia],
  [120.6, B3.A_Sekarang], [122.9, B3.A_DuaPuluh], [127.55, B3.A_Manual], [131.5, B3.A_Buku], [135.9, B3.A_Laporan],
  [139.5, B3.A_Datang], [146.9, B3.A_NggakSehat], [149.9, B3.A_LahBang],
  [155.95, B3.A_Ternyata], [159.15, B3.A_Mati], [163.55, B3.A_CaraBaru], [169.5, B3.A_Kebal], [174.95, B3.A_Pasar],
  [179.75, B3.A_Pilih], [184.1, B3.A_Tanya], [189.3, B3.A_DuaJalan], [195.15, B3.A_Bangunin], [198.1, B3.A_Ketiduran],
  [201.35, B3.A_Adaptif], [208.6, B3.A_Penasaran], [209.8, B3.A_Penutup],
];

/** Pergantian bagian cerita: sapuan warna diagonal. */
const SAPUAN = [17.45, 61.1, 87.65, 120.6, 155.95];

/** Efek suara: [detik, berkas, volume]. Semua bunyi buatan kode (public/sfx). */
export const SFX: [number, string, number][] = [
  [0.2, "pop", .5], [1.9, "retak", .3], [3.75, "retak", .3], [5.4, "retak", .3], [8.2, "tanya", .35], [10.05, "hantam", .7],
  [14.0, "kaching", .5], [16.4, "cap", .5], [17.5, "whoosh", .45], [19.9, "geser", .35], [23.4, "ding", .35],
  [26.1, "geser", .3], [27.4, "cap", .5], [29.1, "pop", .3], [31.3, "retak", .35], [32.8, "alarm", .3],
  [34.6, "tanya", .3], [38.0, "hantam", .55], [40.0, "naik", .5], [44.2, "ketuk", .5], [45.4, "ketuk", .5], [46.6, "ketuk", .5],
  [48.6, "pop", .3], [50.0, "tiup", .45], [51.0, "tiup", .4], [52.7, "mimpi", .4], [56.4, "kaca", .6], [58.0, "retak", .35], [59.55, "hantam", .55],
  [61.15, "whoosh", .45], [62.9, "centang", .3], [64.65, "tanya", .3], [66.0, "kaching", .4], [68.2, "notif", .4], [73.0, "cap", .45],
  [76.6, "centang", .3], [77.6, "centang", .3], [79.6, "centang", .35], [80.6, "ding", .4],
  [84.4, "alarm", .3], [86.1, "cap", .5], [87.7, "whoosh", .4], [88.2, "data", .35], [93.8, "geser", .3], [96.6, "retak", .35],
  [100.3, "pop", .3], [101.9, "pop", .3], [104.0, "kaching", .35], [106.6, "hantam", .7], [108.0, "centang", .3], [109.7, "centang", .3],
  [110.9, "centang", .3], [112.75, "centang", .3], [117.0, "hantam", .5], [118.7, "cap", .5],
  [120.65, "whoosh", .45], [125.3, "naik", .45], [127.8, "retak", .3], [129.8, "retak", .3], [132.4, "kertas", .4], [134.2, "cap", .45],
  [136.1, "tanya", .4], [137.85, "pop", .35], [142.6, "centang", .3], [143.9, "centang", .3], [145.4, "centang", .3],
  [147.3, "hantam", .5], [150.05, "glitch", .4], [151.5, "notif", .4], [154.0, "pop", .35],
  [156.0, "whoosh", .4], [160.0, "cap", .45], [165.6, "pop", .3], [166.9, "ding", .3], [168.3, "notif", .35], [170.7, "naik", .35],
  [172.4, "retak", .35], [176.6, "retak", .3], [177.3, "retak", .3], [177.9, "hantam", .5], [181.0, "data", .35],
  [187.8, "tanya", .35], [189.5, "naik", .35], [191.3, "geser", .3], [195.4, "ketuk", .45], [198.6, "pop", .3], [199.6, "dengkur", .4],
  [202.0, "data", .35], [203.4, "centang", .3], [205.7, "centang", .3], [206.8, "centang", .3], [208.8, "alarm", .35], [211.4, "cap", .5],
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
      <div style={{ fontFamily: FONT, fontSize: 50, fontWeight: 800, lineHeight: 1.2, textAlign: "center", textWrap: "balance", letterSpacing: -0.5, background: "rgba(8,12,24,.62)", borderRadius: 28, padding: "14px 20px 16px", boxShadow: "0 12px 40px rgba(0,0,0,.25)" }}>
        {kata.map((w, i) => {
          const t0 = a + ((b - a) * acc) / total;
          acc += bobot[i];
          const t1 = a + ((b - a) * acc) / total;
          const sudah = s >= t0;
          const kini = s >= t0 && s < t1 + 0.08;
          return (
            <span key={i} style={{ display: "inline-block", margin: "0 6px", color: w.kunci && sudah ? W.kuning : W.putih, opacity: sudah ? 1 : 0.38, transform: `scale(${kini ? 1.07 : 1})`, textShadow: "0 3px 10px rgba(0,0,0,.5)" }}>{w.t}</span>
          );
        })}
      </div>
    </div>
  );
};

const Musik: React.FC = () => (
  <Audio src={staticFile("musik/musik.m4a")} volume={(f) => interpolate(f, [0, fr(209.6), fr(210.4)], [0.3, 0.3, 0], { extrapolateRight: "clamp" })} />
);

export const VideoKnocker: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {URUTAN.map(([mulai, C], i) => {
      const akhir = i + 1 < URUTAN.length ? URUTAN[i + 1][0] : DURASI;
      return (
        <Sequence key={i} from={fr(mulai)} durationInFrames={fr(akhir) - fr(mulai)} name={C.name || `adegan ${i}`}>
          <SceneCtx.Provider value={mulai}>
            {SAPUAN.includes(mulai) || i === URUTAN.length - 1 ? <C /> : <MasukZoom><C /></MasukZoom>}
          </SceneCtx.Provider>
        </Sequence>
      );
    })}
    {SAPUAN.map((t) => <Sapuan key={t} dari={fr(t) - 9} />)}
    <Subtitle />
    <Audio src={staticFile("audio/narasi.m4a")} />
    <Musik />
    {SFX.map(([t, n, v], i) => (
      <Sequence key={`s${i}`} from={fr(t)} durationInFrames={fr(3)} name={`sfx ${n}`}>
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
      </Sequence>
    ))}
  </AbsoluteFill>
);

export const TOTAL_FRAME = fr(DURASI);
