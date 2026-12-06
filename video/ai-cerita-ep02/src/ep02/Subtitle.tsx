import React from "react";
import { useCurrentFrame } from "remotion";
import { masuk } from "./anim";
import { FPS, TERJADWAL } from "./jadwal";
import { FONT, warna } from "./tema";

const NAMA: Record<string, [string, string]> = {
  lyra: ["LYRA", warna.lyra],
  kode: ["KODE", warna.kode],
  dewo: ["MAS DEWO", warna.dewo],
};

/** Kata yang diberi warna aksen di subtitle. */
const AKSEN: [RegExp, string][] = [
  [/(kabur|Lari!|MAMPUS!|anjir!)/g, warna.merah],
  [/(Awan Drive|JANGAN_DIBUKA|markdown|portal|ruang baru|Ruang baru)/g, warna.biru],
  [/(Mas Dewo|Lanjut\.|Kembangkan\.|Sama aja\.|konten\.|kontennya\.|plot twist)/g, warna.dewo],
  [/(300%!|99%\.|ke-47|Empat puluh delapan\.|Refleks profesional\.)/g, warna.kode],
];

const warnai = (teks: string): React.ReactNode[] => {
  let bagian: { t: string; c?: string }[] = [{ t: teks }];
  for (const [re, c] of AKSEN) {
    bagian = bagian.flatMap((b) => {
      if (b.c) return [b];
      return b.t.split(re).map((t, i) => (i % 2 ? { t, c } : { t }));
    });
  }
  return bagian.filter((b) => b.t).map((b, i) => (b.c ? <span key={i} style={{ color: b.c }}>{b.t}</span> : <span key={i}>{b.t}</span>));
};

/** Pecah teks panjang jadi potongan ≤ 44 huruf (per kalimat/koma), waktu sebanding panjang. */
const potong = (teks: string): string[] => {
  const kal = teks.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g)?.map((s) => s.trim()) ?? [teks];
  const hasil: string[] = [];
  for (const k of kal) {
    const akhir = hasil[hasil.length - 1];
    if (akhir && akhir.length + k.length + 1 <= 44) hasil[hasil.length - 1] = `${akhir} ${k}`;
    else if (k.length <= 44) hasil.push(k);
    else {
      const koma = k.split(/(?<=,)\s/);
      let cur = "";
      for (const p of koma) {
        if (cur && cur.length + p.length + 1 > 44) {
          hasil.push(cur);
          cur = p;
        } else cur = cur ? `${cur} ${p}` : p;
      }
      if (cur) hasil.push(cur);
    }
  }
  return hasil;
};

const POTONGAN = TERJADWAL.flatMap((b) => {
  const ps = potong(b.teks);
  const total = ps.reduce((s, p) => s + p.length, 0);
  const durF = Math.ceil(b.dur * FPS);
  let a = b.mulai;
  return ps.map((p, i) => {
    const d = i === ps.length - 1 ? b.mulai + durF - a : Math.round((durF * p.length) / total);
    const r = { tokoh: b.tokoh, teks: p, a, z: a + d };
    a += d;
    return r;
  });
});

/** Subtitle global (maks. 2 baris), nama tokoh berwarna. Disembunyikan bila sembunyi(f) benar. */
export const Subtitle: React.FC<{ sembunyi?: (f: number) => boolean }> = ({ sembunyi }) => {
  const f = useCurrentFrame();
  if (sembunyi?.(f)) return null;
  const aktif = POTONGAN.filter((p) => f >= p.a && f < p.z + 6);
  if (!aktif.length) return null;
  // MAMPUS! diucapkan bersama → gabung nama
  const p = aktif[aktif.length - 1];
  const nama = aktif.length > 1 && aktif.every((x) => x.teks === p.teks) ? aktif.map((x) => NAMA[x.tokoh][0]).join(" + ") : NAMA[p.tokoh][0];
  const k = masuk(f, p.a, 5);
  return (
    <div style={{ position: "absolute", left: 70, right: 70, top: 1335, display: "flex", flexDirection: "column", alignItems: "center", gap: 8, fontFamily: FONT, opacity: k, transform: `translateY(${(1 - k) * 14}px)` }}>
      <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: 3, color: NAMA[p.tokoh][1], background: p.tokoh === "dewo" ? warna.dewoHitam : "transparent", padding: p.tokoh === "dewo" ? "4px 14px" : 0, borderRadius: 10 }}>{nama}</div>
      <div
        style={{
          maxWidth: 900,
          fontSize: 50,
          fontWeight: 900,
          lineHeight: 1.16,
          textAlign: "center",
          color: warna.teks,
          letterSpacing: -1,
          background: "rgba(255,255,255,0.94)",
          padding: "12px 26px",
          borderRadius: 24,
          boxShadow: "0 10px 30px rgba(20,40,60,0.12)",
        }}
      >
        {warnai(p.teks)}
      </div>
    </div>
  );
};
