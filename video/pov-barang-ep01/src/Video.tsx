import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { detik, SceneCtx } from "./alat";
import { S1, S2, S3, S4, S5 } from "./adegan1";
import { S6, S7, S8, S9, S10 } from "./adegan2";
import { DURASI, NARASI, SUMBER_SUARA } from "./waktu";
import { C, FONT, VIDEO } from "./tema";

const fps = VIDEO.fps;
const fr = (s: number) => Math.round(s * fps);

/** Adegan mulai sedikit sebelum potongan narasi pertamanya (s1 di 0). */
const PERTAMA: [string, React.FC][] = [["s1a", S1], ["suatu", S2], ["antre", S3], ["bentar", S4], ["direbus", S5], ["bangga", S6], ["keberatan", S7], ["sebelum", S8], ["sekarang", S9], ["komen", S10]];
export const URUTAN: [number, React.FC][] = PERTAMA.map(([id, C], i) => [i === 0 ? 0 : i === 9 ? detik("penasaran", "akhir") + 0.15 : detik(id) - 0.3, C]);

/** Efek suara: [id narasi, geser detik, berkas, volume]. Hanya pada beat penting (dokumen: jangan tiap kata). */
const SFX: [string, number, string, number][] = [
  ["s1a", -0.3, "pop", 0.35], ["modal", 0.2, "pop", 0.3], ["jual", 0.2, "pop", 0.3], ["pabrik", -0.1, "conveyor", 0.45], ["gudang", 0.3, "kardus", 0.6], ["panci", 0, "gelembung", 0.35],
  ["promo", 0, "fanfare", 0.35], ["turun", 0.4, "cap", 0.45], ["viral", 0, "whoosh", 0.3],
  ["antre", 0.5, "pop", 0.3], ["greenflag", 0.8, "pop", 0.35],
  ["senyum", 0.1, "bip", 0.4], ["senyum", 0.4, "bip", 0.4], ["senyum", 0.7, "bip", 0.4], ["senyum", 1.0, "bip", 0.4], ["senyum", 1.3, "bip", 0.4], ["senyum", 1.6, "bip", 0.4], ["senyum", 1.9, "bip", 0.4],
  ["soldout", 0.27, "cap", 0.5], ["soldout", 0.3, "notif", 0.35], ["mikir", 0.9, "cap", 0.35],
  ["bentar", -0.25, "scratch", 0.6], ["dijual2", 1.0, "hantam", 0.45],
  ["lewat", 0, "bip", 0.35], ["lewat", 0.47, "bip", 0.35], ["lewat", 0.93, "bip", 0.35], ["lewat", 1.4, "bip", 0.35],
  ["seratus", 1.55, "hantam", 0.4], ["listrik", 0, "kertas", 0.3],
  ["direbus", 0, "gelembung", 0.45], ["mateng", 0, "whoosh", 0.3],
  ["omzet", 0, "naik", 0.35], ["gaji", 0, "kaching", 0.3], ["freedom", 0.67, "cap", 0.4],
  ["rugiberapa", 0.67, "cap", 0.3], ["beliapa", 0.6, "cap", 0.3], ["berhenti", 0.8, "cap", 0.3], ["bukan", 0, "hantam", 0.45],
  ["cek", 0.6, "centang", 0.4], ["cek", 1.5, "centang", 0.4], ["cek", 2.45, "centang", 0.4], ["cek", 3.55, "centang", 0.4],
  ["untung", 0.2, "tanya", 0.25],
];

const Subtitle: React.FC = () => {
  const f = useCurrentFrame();
  const s = f / fps;
  const k = NARASI.find(([a, b, , , sc]) => sc !== "s10" && s >= a - 0.05 && s <= b + 0.25);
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
  const masuk = interpolate(s, [a - 0.05, a + 0.1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  let acc = 0;
  return (
    <div style={{ position: "absolute", left: 108, right: 108, bottom: 400, display: "flex", justifyContent: "center", opacity: masuk }}>
      <div style={{ fontFamily: FONT, fontSize: 48, fontWeight: 800, lineHeight: 1.22, textAlign: "center", textWrap: "balance", background: "rgba(42,42,42,.9)", borderRadius: 22, padding: "12px 22px 14px" }}>
        {kata.map((w, i) => {
          const t0 = a + ((b - a) * acc) / total;
          acc += bobot[i];
          const sudah = s >= t0;
          return <span key={i} style={{ display: "inline-block", margin: "0 9px", color: w.kunci && sudah ? C.kuning : C.putih, opacity: sudah ? 1 : 0.45 }}>{w.t}</span>;
        })}
      </div>
    </div>
  );
};

/** Musik: berhenti mendadak di "Tapi bentar", kembali pelan saat strategi, nol sebelum kartu akhir. */
const volMusik = (f: number) => {
  const s = f / fps;
  const stop = detik("bentar") - 0.3, balik = detik("strategi"), nol = detik("penasaran", "akhir") + 0.15;
  if (s >= stop && s < balik) return s < detik("bangga") - 0.3 ? 0 : 0.12;
  if (s >= nol - 1.5) return interpolate(s, [nol - 1.5, nol], [0.16, 0], { extrapolateRight: "clamp" });
  if (s >= balik) return 0.16;
  return 0.22;
};

export const VideoPOV: React.FC<{ suara?: boolean }> = () => (
  <AbsoluteFill style={{ background: C.hitam }}>
    {URUTAN.map(([mulai, K], i) => {
      const akhir = i + 1 < URUTAN.length ? URUTAN[i + 1][0] : DURASI;
      return (
        <Sequence key={i} from={fr(mulai)} durationInFrames={fr(akhir) - fr(mulai)} name={`adegan ${i + 1}`}>
          <SceneCtx.Provider value={mulai}><K /></SceneCtx.Provider>
        </Sequence>
      );
    })}
    <Subtitle />
    {SUMBER_SUARA === "rekaman" && <Audio src={staticFile("audio/narasi.m4a")} />}
    <Audio src={staticFile("musik/musik.m4a")} volume={volMusik} />
    {SFX.map(([id, d, n, v], i) => (
      <Sequence key={`s${i}`} from={fr(detik(id) + d)} durationInFrames={fr(2.5)} name={`sfx ${n}`}>
        <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
      </Sequence>
    ))}
    {SUMBER_SUARA !== "rekaman" && <div style={{ position: "absolute", right: 24, top: 24, fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.putih, background: "rgba(214,69,69,.9)", padding: "6px 14px", borderRadius: 10 }}>PRATINJAU · TANPA SUARA NARASI</div>}
  </AbsoluteFill>
);
export const TOTAL_FRAME = fr(DURASI);
