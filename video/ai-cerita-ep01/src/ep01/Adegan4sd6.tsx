import React from "react";
import { Freeze, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Mascot } from "../seri/Mascot";
import {
  antara,
  guncang,
  Ikon,
  JamDinding,
  JamPasir,
  Jendela,
  KineticText,
  klem,
  Lapisan,
  Latar,
  Laptop,
  Meja,
  Notification,
  ProjectCard,
} from "../seri/komponen";
import { FONT, GARIS, warna } from "../seri/tema";
import { W } from "./waktu";

const pop = (frame: number, mulai: number, fps: number, damping = 11) =>
  spring({ frame: frame - mulai, fps, config: { damping, stiffness: 190, mass: 0.7 } });

// =============================================================== ADEGAN 4 — Pertanyaan sederhana
const TUGAS = [
  { x: 70, y: 420, judul: "Laporan", a: warna.biru },
  { x: 640, y: 560, judul: "Revisi v7", a: warna.jingga },
  { x: 90, y: 700, judul: "Rapat", a: warna.ungu },
  { x: 610, y: 820, judul: "To-do", a: warna.kuning },
];

const KEJAR = [
  { kata: "UANG", ikon: "uang", x: 230, y: 450 },
  { kata: "KEKUASAAN", ikon: "mahkota", x: 540, y: 290 },
  { kata: "PENGAKUAN", ikon: "piala", x: 840, y: 450 },
] as const;

export const Adegan4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = W(3);
  const s = (k: number) => w[k][0];
  const durasi = w[w.length - 1][1];

  const gelap = interpolate(frame, [0, 40], [0, 0.94], klem);
  const kamera = { x: 0, y: interpolate(frame, [s(2), durasi], [0, -40], klem), zoom: 1 + interpolate(frame, [s(2), durasi], [0, 0.12], klem) };
  const jam = 23 * 60 + 41 + frame / fps / 6;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Latar geser={frame * 0.3} gelap={gelap} warnaTitik={gelap > 0.5 ? "#2B3552" : warna.titik} />
      {/* bulan & bintang = lapisan paling jauh */}
      <Lapisan kamera={kamera} dalam={0}>
        <div style={{ position: "absolute", left: 120, top: 240, width: 110, height: 110, borderRadius: 55, boxShadow: "-22px 12px 0 0 #F5E6B8", opacity: gelap, transform: "rotate(-20deg)" }} />
        {Array.from({ length: 14 }, (_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: (i * 173) % 980 + 40,
              top: 250 + ((i * 97) % 520),
              width: 6,
              height: 6,
              borderRadius: 3,
              background: "#E2E8F0",
              opacity: gelap * (0.4 + 0.6 * Math.abs(Math.sin(frame * 0.05 + i))),
            }}
          />
        ))}
        <JamDinding x={900} y={270} menit={jam} skala={1} gelap />
      </Lapisan>

      <Lapisan kamera={kamera} dalam={0.4}>
        {TUGAS.map((t, i) => {
          const m = s(1) + i * 6;
          const h = antara(frame, m + 10, m + 22);
          if (h >= 1) return null;
          return (
            <Jendela key={i} x={t.x} y={t.y} w={370} h={190} judul={t.judul} aksen={t.a} gelap opacity={(1 - h) * Math.min(1, frame / 10)} skala={1 - h * 0.2}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: warna.hijau, padding: 22, opacity: antara(frame, m, m + 6) }}>SELESAI ✓</div>
            </Jendela>
          );
        })}
        {KEJAR.map((k, i) => {
          const m = s(6 + i);
          const akhir = i < 2 ? s(7 + i) + 8 : s(9);
          const masuk = antara(frame, m, m + 10);
          const keluar = antara(frame, akhir, akhir + 14);
          if (frame < m || keluar >= 1) return null;
          return (
            <div
              key={k.kata}
              style={{
                position: "absolute",
                left: k.x - 200,
                width: 400,
                top: k.y + (1 - masuk) * 30 - keluar * 40,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: masuk * (1 - keluar),
                fontFamily: FONT,
                fontWeight: 900,
                fontSize: 54,
                color: "#F8FAFC",
              }}
            >
              <Ikon jenis={k.ikon} uk={120} warnaIkon="#F5E6B8" />
              {k.kata}?
            </div>
          );
        })}
        {frame >= s(9) && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 230,
              textAlign: "center",
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 300,
              color: "#F5E6B8",
              opacity: antara(frame, s(9), s(9) + 30) * 0.9,
              textShadow: "0 0 60px rgba(245,230,184,.45)",
            }}
          >
            ?
          </div>
        )}
      </Lapisan>

      <Lapisan kamera={kamera} dalam={1}>
        <Mascot jenis="dewo" x={540} y={1110} skala={1.4} ekspresi={frame >= s(2) ? "merenung" : "lelah"} seed={5} />
        <Meja y={1070} gelap />
        <Laptop x={540} y={1140} skala={0.85} cahaya={0.9} />
        {/* Lyra memperhatikan dari layar kecil */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 860,
            width: 220,
            height: 260,
            borderRadius: 28,
            background: "#1E2538",
            border: `${GARIS}px solid ${warna.tinta}`,
            overflow: "hidden",
            opacity: antara(frame, s(0), s(0) + 12),
            boxShadow: "0 0 40px rgba(34,197,94,.25)",
          }}
        >
          <Mascot jenis="lyra" x={110} y={300} skala={0.72} ekspresi={frame >= s(4) ? "empati" : "merenung"} seed={1} />
        </div>
      </Lapisan>
    </div>
  );
};

// =============================================================== ADEGAN 5 — Sisi lain manusia
const MASA_DEPAN = [
  [300, 1020],
  [420, 930],
  [540, 860],
  [660, 930],
  [780, 1020],
  [360, 800],
  [720, 800],
  [480, 720],
  [600, 720],
];

export const Adegan5: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = W(4);
  const s = (k: number) => w[k][0];
  const durasi = w[w.length - 1][1] + 20;

  const kamera = { x: 0, y: 0, zoom: 1 + interpolate(frame, [0, durasi], [0, 0.1], klem) };
  const sisa = interpolate(frame, [0, durasi], [0.85, 0.25], klem);

  const tahuDiri = frame >= s(3) && frame < s(5) + 6; // Lyra & Claude: pengetahuan
  const montase = frame >= s(5) - 4 && frame < s(8) + 6;
  const empati = frame >= s(8);
  const jatuh = antara(frame, s(5) + 14, s(5) + 22) * (1 - pop(frame, s(6), fps, 9));
  const jpOpacity = empati ? interpolate(frame, [s(8), s(8) + 30], [1, 0.35], klem) : 1;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Latar warnaLatar={warna.hangat} warnaTitik="#F3DDBE" geser={frame * 0.4} />
      <div style={{ position: "absolute", left: -200, right: -200, top: 300, height: 1200, background: "radial-gradient(closest-side, rgba(251,191,36,.28), transparent)" }} />

      <Lapisan kamera={kamera} dalam={0.2}>
        <div style={{ opacity: jpOpacity }}>
          <JamPasir x={540} y={540} skala={0.95} sisa={sisa} />
        </div>
        {/* keping proyek membentuk masa depan */}
        {empati &&
          MASA_DEPAN.map(([x, y], i) => {
            const m = s(8) + i * 5;
            const p = antara(frame, m, m + 24);
            const e = 1 - Math.pow(1 - p, 3);
            const dariX = i % 2 ? 1200 : -200;
            return frame >= m ? (
              <ProjectCard key={i} nomor={i + 1} x={dariX + (x - dariX) * e} y={1400 + (y - 1400) * e - 260} w={170} miring={(1 - e) * 40} opacity={0.9} />
            ) : null;
          })}
        {frame >= s(12) && (
          <div
            style={{
              position: "absolute",
              left: 290,
              width: 500,
              top: 300,
              height: 140,
              borderRadius: 70,
              background: "radial-gradient(closest-side, rgba(255,237,180,.95), rgba(255,237,180,0))",
              opacity: antara(frame, s(12), s(12) + 40),
            }}
          />
        )}
      </Lapisan>

      <Lapisan kamera={kamera} dalam={0.6}>
        {tahuDiri &&
          Array.from({ length: 6 }, (_, i) => {
            const m = s(3) + i * 4;
            const p = pop(frame, m, fps, 12);
            const ang = (frame * 0.02 + i) * 1.05;
            const pusatX = i < 3 ? 230 : 850;
            return frame >= m ? (
              <div key={i} style={{ position: "absolute", left: pusatX - 50 + Math.cos(ang) * 120, top: 820 + Math.sin(ang) * 50 - (i % 3) * 60, transform: `scale(${p})`, opacity: 1 - antara(frame, s(5), s(5) + 6) }}>
                <Ikon jenis="buku" uk={100} warnaIkon={i < 3 ? warna.hijauTua : warna.jinggaTua} />
              </div>
            ) : null;
          })}
        {montase &&
          ([
            { k: "BELAJAR", ikon: "buku", c: warna.biru, m: s(5) },
            { k: "GAGAL", ikon: "error", c: warna.merah, m: s(5) + 12 },
            { k: "COBA LAGI", ikon: "ulang", c: warna.hijau, m: s(6) },
          ] as const).map((c, i) => {
            const p = pop(frame, c.m, fps, 10);
            if (frame < c.m) return null;
            return (
              <div
                key={c.k}
                style={{
                  position: "absolute",
                  left: 80 + i * 320,
                  top: 760,
                  width: 280,
                  padding: "16px 0",
                  background: warna.putih,
                  border: `${GARIS}px solid ${warna.tinta}`,
                  borderRadius: 24,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  fontFamily: FONT,
                  fontWeight: 900,
                  fontSize: 38,
                  color: c.c,
                  transform: `scale(${p}) rotate(${(i - 1) * 4}deg)`,
                  opacity: 1 - antara(frame, s(8), s(8) + 8),
                  boxShadow: "0 10px 0 rgba(17,19,24,.10)",
                }}
              >
                <Ikon jenis={c.ikon} uk={84} warnaIkon={c.c} />
                {c.k}
              </div>
            );
          })}
      </Lapisan>

      <Lapisan kamera={kamera} dalam={1}>
        <Mascot
          jenis="dewo"
          x={540}
          y={1320}
          skala={1.05}
          ekspresi={jatuh > 0.4 ? "lelah" : empati ? "merenung" : "fokus"}
          miring={-jatuh * 28}
          squash={jatuh * 0.12}
          seed={5}
        />
        {tahuDiri && (
          <>
            <Mascot jenis="lyra" x={230} y={1310} skala={0.85 * pop(frame, s(3), fps)} ekspresi="normal" bicara seed={1} />
            <Mascot jenis="claude" x={850} y={1310} skala={0.85 * pop(frame, s(3) + 4, fps)} ekspresi="normal" seed={2} />
          </>
        )}
        {empati && (
          <>
            <Mascot jenis="lyra" x={190} y={1330} skala={0.85 * pop(frame, s(8), fps, 16)} ekspresi="empati" bicara={frame < s(13) + 20} seed={1} />
            <Mascot jenis="claude" x={890} y={1330} skala={0.85 * pop(frame, s(8) + 6, fps, 16)} ekspresi="empati" balik seed={2} />
          </>
        )}
      </Lapisan>
    </div>
  );
};

// =============================================================== ADEGAN 6 — Punchline
export const Adegan6: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = W(5);
  const s = (k: number) => w[k][0];
  const beku = w[4][1] + 6; // freeze frame setelah teriakan

  const isi = (f: number) => {
    const pingsan = antara(f, s(3) + 22, s(3) + 32);
    const g = guncang(f, s(4), 22, 16);
    const teriak = f >= s(4);
    const kamera = { x: g.x, y: g.y, zoom: 1 + pop(f, s(4) - 2, fps, 12) * 0.08 };
    return (
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <Latar geser={f} />
        <Lapisan kamera={kamera} dalam={0.4}>
          {f < s(3) &&
            ["MEMAHAMI", "MENGHARGAI", "MENDUKUNG"].map((k, i) => {
              const m = s(i);
              if (f < m) return null;
              return (
                <div
                  key={k}
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 330 + i * 130,
                    textAlign: "center",
                    fontFamily: FONT,
                    fontWeight: 900,
                    fontSize: 88,
                    color: i === 1 ? warna.jingga : i === 2 ? warna.hijau : warna.tinta,
                    transform: `scale(${pop(f, m, fps)})`,
                  }}
                >
                  {k}
                </div>
              );
            })}
        </Lapisan>
        <Lapisan kamera={kamera} dalam={1}>
          <Mascot jenis="dewo" x={540} y={1200} skala={1.15} ekspresi={f >= s(3) ? "licik" : "senang"} seed={5} lenganKanan={f >= s(3) && f < s(4) ? 130 : 8} />
          <Mascot
            jenis="claude"
            x={840 - pingsan * 20}
            y={1320}
            skala={0.95}
            ekspresi={pingsan > 0.1 ? "pingsan" : f >= s(3) ? "panik" : "senang"}
            miring={-pingsan * 80}
            squash={pingsan > 0.9 ? 0.12 * Math.max(0, 1 - (f - s(3) - 32) / 8) : 0}
            seed={2}
            diam={f >= beku}
          />
          <Mascot
            jenis="lyra"
            x={teriak ? 300 : 220}
            y={1330}
            skala={teriak ? 0.95 + pop(f, s(4), fps, 9) * 0.35 : 0.95}
            ekspresi={teriak ? "teriak" : f >= s(3) ? "heran" : "senang"}
            bicara={f < beku}
            lenganKiri={teriak ? 150 : 8}
            lenganKanan={teriak ? 150 : 8}
            squash={teriak ? -0.06 : 0}
            seed={1}
            diam={f >= beku}
          />
        </Lapisan>
        <Notification judul="NEW PROJECT" isi="Proyek #10 · Bisnis baru lagi" mulai={s(3)} y={250} aksen={warna.merah} keluar={s(4) - 6} />
        {teriak && (
          <KineticText teks="JANGAN BIKIN *BISNIS BARU* DULU!" mulai={s(4)} y={300} ukuran={150} aksen={warna.merah} jedaKata={Math.max(2, Math.round((w[4][1] - s(4)) / 8))} garisTepi={warna.putih} lebar={960} />
        )}
      </div>
    );
  };

  const akhir = frame >= beku;
  const tbc = pop(frame, beku + 8, fps, 15);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {akhir ? <Freeze frame={beku}>{isi(beku)}</Freeze> : isi(frame)}
      {akhir && (
        <>
          <div style={{ position: "absolute", inset: 0, background: "rgba(180,140,60,.18)", mixBlendMode: "multiply" }} />
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 1400,
              transform: `translateX(${(1 - tbc) * -900}px)`,
              display: "flex",
              alignItems: "center",
              gap: 0,
              fontFamily: FONT,
            }}
          >
            <div style={{ background: warna.tinta, color: warna.putih, fontWeight: 900, fontSize: 64, padding: "18px 30px", borderRadius: "18px 0 0 18px", letterSpacing: 1 }}>TO BE CONTINUED…</div>
            <svg width={110} height={112} viewBox="0 0 110 112">
              <path d="M0,0 L60,0 L110,56 L60,112 L0,112 Z" fill={warna.jingga} />
            </svg>
          </div>
        </>
      )}
    </div>
  );
};
