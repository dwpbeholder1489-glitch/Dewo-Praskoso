import React from "react";
import { BARIS } from "./naskah";
const TINTA = "#2B1F3A";
import { kf, lepas, naik } from "./waktu";

/** Tata teks: kata biasa di label, kata kunci raksasa yang membentur, terlempar, atau memantul. */
export type Gaya = { y?: number; warna?: string; keras?: boolean; /** huruf tebal tanpa dijadikan kapital */ biasa?: boolean; lewat?: boolean; sampai?: number; masuk?: "jatuh" | "kiri" | "kanan" | "mantul"; besar?: number };
type Kata = { t: string; f: number };
type Potong = { kunci: boolean; baris: Kata[][] };
type Layar = { mulai: number; akhir: number; isi: Potong[] };
const bagi = (k: Kata[], maks: number): Kata[][] => {
  const total = k.map((x) => x.t).join(" ").length;
  if (total <= maks || k.length < 2) return [k];
  let pilih = 1; let beda = 1e9; let n = 0;
  k.forEach((x, i) => { n += x.t.length + 1; const d = Math.abs(n - total / 2); if (i < k.length - 1 && d < beda) { beda = d; pilih = i + 1; } });
  return [k.slice(0, pilih), k.slice(pilih)];
};
/** kalimat yang kata kuncinya cukup satu baris */
const SATU = new Set(["uang", "gedung", "nasa", "akhir", "nyala", "berat"]);
const susun = (b: (typeof BARIS)[number]): Layar[] => {
  let n = 0;
  const bagian: Potong[] = b.teks.split("*").map((s, i) => ({ kunci: i % 2 === 1, s })).filter((x) => x.s.trim()).map(({ kunci, s }) => {
    const kata = s.trim().split(/\s+/).map((t) => { return { t, f: b.kata[n++] }; });
    return { kunci, baris: kunci ? bagi(kata, SATU.has(b.id) ? 20 : 12) : [kata] };
  });
  const layar: Potong[][] = [[]];
  bagian.forEach((x, i) => {
    const l = layar[layar.length - 1];
    const ekor = i === bagian.length - 1 && !x.kunci && x.baris.flat().map((w) => w.t).join(" ").length < 26;
    if (l.some((y) => y.kunci) && !ekor) layar.push([x]); else l.push(x);
  });
  return layar.map((isi, i) => ({ isi, mulai: i ? isi[0].baris[0][0].f - 2 : b.mulai - 1, akhir: layar[i + 1] ? layar[i + 1][0].baris[0][0].f - 2 : b.akhir - 1 }));
};
const SEMUA = BARIS.map((b) => ({ b, l: susun(b) }));

export const Judul: React.FC<{ warna: string; ukuran: number; keras?: boolean; biasa?: boolean; children: React.ReactNode }> = ({ warna, ukuran, keras, biasa, children }) => {
  const u = Math.max(3, ukuran * 0.035);
  const gaya: React.CSSProperties = keras ? { fontFamily: "Jakarta", fontWeight: 800, textTransform: biasa ? "none" : "uppercase", letterSpacing: "-.055em" } : { fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, letterSpacing: "-.01em" };
  return (
    <div style={{ position: "relative", whiteSpace: "nowrap", fontSize: ukuran, lineHeight: keras ? 1.02 : 1.14, ...gaya }}>
      <div style={{ color: TINTA, WebkitTextStroke: `${ukuran * 0.15}px ${TINTA}`, strokeLinejoin: "round", textShadow: [1, 2, 3].map((i) => `${i * u * 0.75}px ${i * u}px 0 ${TINTA}`).join(",") }}>{children}</div>
      <div style={{ position: "absolute", inset: 0, color: warna, WebkitTextStroke: keras ? undefined : `${ukuran * 0.012}px ${warna}` }}>{children}</div>
    </div>
  );
};
export const Teks: React.FC<{ f: number; gaya: Record<string, Gaya> }> = ({ f, gaya }) => (
  <>
    {SEMUA.flatMap(({ b, l }) => {
      const g = gaya[b.id] ?? {};
      if (g.lewat || f < b.mulai - 2 || f > Math.max(b.akhir + 2, g.sampai ?? 0)) return [];
      return l.map((L, i) => {
        const sampai = i === l.length - 1 && g.sampai ? g.sampai : L.akhir;
        if (f < L.mulai || f >= sampai) return null;
        const pergi = naik(f, sampai - 4, 4, (q) => q * q);
        const K = false;
        return (
          <div key={`${b.id}${i}`} style={{ position: "absolute", left: 40, right: 40, top: g.y ?? 170, display: "flex", flexDirection: "column", alignItems: "center", opacity: 1 - pergi, transform: `translateY(${-pergi * 90}px) scale(${1 + pergi * 0.08}) rotate(${-2 + Math.sin(f * 0.07) * 0.9}deg)` }}>
            {L.isi.map((p, q) => {
              if (!p.kunci) {
                const w = p.baris[0];
                const t = naik(f, w[0].f - 2, 8, lepas);
                return (
                  <div key={q} style={{ background: K ? "#3A4FA3" : "#FFFBF1", borderRadius: 20, border: `5px solid ${TINTA}`, boxShadow: `7px 8px 0 ${TINTA}`, padding: "5px 26px 11px", maxWidth: 900, textAlign: "center", textWrap: "balance", fontFamily: "Jakarta", fontWeight: 800, fontSize: 54, lineHeight: 1.13, letterSpacing: "-.035em", color: K ? "#fff" : TINTA, transform: `translateX(${(1 - t) * (i % 2 ? 240 : -240)}px) scale(${0.7 + 0.3 * t}) rotate(${(1 - t) * -8}deg)`, opacity: Math.min(1, t * 3), position: "relative", zIndex: 2, margin: q ? "10px 0 0" : "0 0 4px" }}>
                    {w.map((x, n) => <span key={n} style={{ opacity: 0.2 + 0.8 * naik(f, x.f - 2, 4) }}>{x.t} </span>)}
                  </div>
                );
              }
              const maks = Math.max(...p.baris.map((r) => r.map((x) => x.t).join(" ").length));
              const uk = Math.min(g.besar ?? 205, (g.keras ? 1220 : 1600) / maks);
              return p.baris.map((r, z) => (
                <Judul key={`${q}${z}`} warna={g.warna ?? "#FFD23F"} ukuran={uk} keras={g.keras} biasa={g.biasa}>
                  {r.map((x, n) => {
                    const h = f - x.f + 3;
                    const c = g.masuk ?? (g.keras ? "jatuh" : "mantul");
                    const s = c === "jatuh" ? kf(h, [[0, 2.6], [5, 0.9], [8, 1.07], [12, 1]]) : c === "mantul" ? kf(h, [[0, 0.2], [6, 1.2], [10, 0.95], [14, 1]]) : 1;
                    const geser = c === "kiri" ? kf(h, [[0, -900], [7, 36], [11, 0]], lepas) : c === "kanan" ? kf(h, [[0, 900], [7, -36], [11, 0]], lepas) : 0;
                    const goy = Math.sin(f * 0.13 + n * 1.3) * (h > 12 ? 1.1 : 0);
                    return <span key={n} style={{ display: "inline-block", whiteSpace: "pre", marginRight: n < r.length - 1 ? (g.keras ? "0.13em" : "0.09em") : 0, opacity: naik(h, 0, 3), transform: `translateX(${geser}px) translateY(${h > 12 ? Math.sin(f * 0.17 + n) * 4 : 0}px) rotate(${goy + (c === "mantul" ? (1 - naik(h, 0, 9)) * 16 : 0)}deg) skewX(${geser * -0.04}deg) scale(${s})` }}>{x.t + (n < r.length - 1 ? " " : "")}</span>;
                  })}
                </Judul>
              ));
            })}
          </div>
        );
      });
    })}
  </>
);
