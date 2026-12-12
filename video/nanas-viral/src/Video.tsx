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
  [0, B1.A_Hook], [2.9, B1.A_Rujak1], [8.35, B1.A_Inggris], [13.1, B1.A_Kasta], [16.3, B1.A_Fakta],
  [22.3, B1.A_Meja], [25.5, B1.A_Bukan], [27.3, B1.A_Pamer], [29.4, B1.A_Dandan], [34.8, B1.A_KalahPamor],
  [38.2, B1.A_Tamu], [40.6, B1.A_Woi], [45.7, B1.A_Story],
  [52.0, B2.A_Zaman], [54.0, B2.A_Dagang], [59.2, B2.A_Dulu], [62.0, B2.A_Abang], [65.5, B2.A_Karier],
  [69.1, B2.A_Tragis], [71.1, B2.A_Langka], [76.0, B2.A_Siklus], [86.4, B2.A_Penyakit], [90.6, B2.A_Viral],
  [98.6, B2.A_Insting], [102.7, B2.A_Supplier], [105.3, B2.A_Ambil], [107.2, B2.A_Feeling], [114.3, B2.A_Sebulan],
  [115.9, B2.A_Pasar], [123.0, B2.A_Gudang], [126.9, B2.A_Museum],
  [132.8, B3.A_Ternyata], [135.6, B3.A_Jenius], [142.6, B3.A_Mitos], [151.0, B3.A_Sadar], [153.4, B3.A_Utang],
  [157.6, B3.A_Data], [171.0, B3.A_Kerajaan], [178.4, B3.A_Penasaran], [184.5, B3.A_Penutup],
];

/** Pergantian bagian cerita: sapuan warna diagonal. */
const SAPUAN = [52.0, 86.4, 114.3, 132.8, 157.6];

/** Efek suara: [detik, berkas, volume]. Semua bunyi buatan kode (public/sfx). */
export const SFX: [number, string, number][] = [
  [0.3, "pop", .5], [3.0, "whoosh", .4], [8.4, "geser", .4], [10.4, "ding", .4], [13.2, "naik", .5],
  [16.9, "centang", .35], [18.6, "centang", .35], [20.2, "centang", .35], [22.4, "whoosh", .35],
  [25.6, "retak", .35], [27.45, "hantam", .7], [30.3, "pop", .3], [31.6, "pop", .3], [32.9, "pop", .3],
  [35.6, "tanya", .4], [38.3, "kertas", .35], [40.8, "alarm", .45], [43.75, "hantam", .45], [45.8, "notif", .4], [49.9, "glitch", .4],
  [52.1, "whoosh", .45], [54.3, "centang", .3], [56.0, "centang", .3], [57.6, "centang", .3], [59.3, "geser", .35],
  [62.1, "kertas", .3], [67.2, "whoosh", .35], [69.9, "retak", .5], [73.7, "ding", .5], [76.5, "naik", .35], [83.0, "geser", .35],
  [86.5, "whoosh", .4], [92.2, "kaching", .5], [94.4, "pop", .35], [96.0, "pop", .35], [97.6, "kaching", .4],
  [100.6, "naik", .45], [102.8, "kertas", .3], [105.55, "hantam", .55], [107.35, "tanya", .3], [109.0, "glitch", .3],
  [110.2, "tanya", .3], [111.4, "glitch", .3], [112.85, "hantam", .6], [114.4, "whoosh", .4],
  [116.0, "pop", .3], [118.3, "geser", .35], [120.0, "kerumunan", .3], [124.3, "data", .35], [127.0, "ding", .4],
  [128.2, "retak", .35], [130.15, "hantam", .55], [133.1, "whoosh", .3], [135.8, "glitch", .3], [140.5, "centang", .4],
  [143.4, "pop", .3], [147.5, "pop", .3], [149.2, "pop", .3], [151.2, "hantam", .5], [153.5, "pop", .3], [155.4, "retak", .4],
  [157.7, "notif", .4], [161.2, "data", .35], [163.9, "data", .35], [166.9, "data", .35], [171.3, "glitch", .3],
  [175.1, "kertas", .35], [178.5, "tanya", .4], [183.3, "ding", .45], [186.2, "cap", .5],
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
  <Audio src={staticFile("musik/musik.m4a")} volume={(f) => interpolate(f, [0, fr(184.3)], [0.32, 0.32], { extrapolateRight: "clamp" })} />
);

export const VideoNanas: React.FC = () => (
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
