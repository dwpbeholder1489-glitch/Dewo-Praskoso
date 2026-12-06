import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Mascot } from "../seri/Mascot";
import {
  AnimatedCounter,
  antara,
  CalendarGrid,
  guncang,
  Ikon,
  Jendela,
  KineticText,
  klem,
  LabelFiktif,
  Lapisan,
  Latar,
  Laptop,
  ProjectCard,
} from "../seri/komponen";
import { FONT, GARIS, VIDEO, warna } from "../seri/tema";
import { W } from "./waktu";

const pop = (frame: number, mulai: number, fps: number, damping = 11) =>
  spring({ frame: frame - mulai, fps, config: { damping, stiffness: 190, mass: 0.7 } });

// =============================================================== ADEGAN 1 — Paradoks manusia
const TAHAP = [
  { ikon: "jalan", label: "JALAN KAKI", ket: "capek" },
  { ikon: "mobil", label: "KENDARAAN", ket: "nggak capek jalan" },
  { ikon: "gir", label: "MESIN", ket: "nggak capek kerja" },
  { ikon: "komputer", label: "KOMPUTER", ket: "makin cepat" },
  { ikon: "ai", label: "AI", ket: "biar banyak waktu luang" },
] as const;

const JENDELA_SIBUK = [
  { x: 60, y: 600, w: 380, h: 200, judul: "Kotak Masuk 99+", a: warna.biru, r: -6 },
  { x: 640, y: 570, w: 340, h: 220, judul: "Rapat 09.00", a: warna.jingga, r: 5 },
  { x: 80, y: 840, w: 330, h: 190, judul: "Revisi v7", a: warna.merah, r: 4 },
  { x: 680, y: 830, w: 320, h: 200, judul: "To-do (48)", a: warna.kuning, r: -5 },
  { x: 330, y: 520, w: 420, h: 180, judul: "Chat grup 312", a: warna.hijau, r: -2 },
  { x: 30, y: 1060, w: 300, h: 170, judul: "Deadline!", a: warna.merah, r: -8 },
  { x: 760, y: 1050, w: 290, h: 170, judul: "Ide bisnis", a: warna.ungu, r: 7 },
  { x: 390, y: 700, w: 320, h: 160, judul: "Laporan", a: "#06B6D4", r: 3 },
];

export const Adegan1: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = W(0);
  const s = (k: number) => w[k][0];

  // kamera: dorong pelan + punch-in di "Anjir"
  const punch = pop(frame, s(8) - 2, fps, 14);
  const g = guncang(frame, s(8), 16, 12);
  const kamera = { x: g.x, y: g.y, zoom: 1 + antara(frame, 0, s(8)) * 0.05 + punch * 0.1 };

  // timeline evolusi: fokus berpindah per kalimat
  const fokus = interpolate(frame, [s(1), s(1) + 20, s(2), s(3), s(3) + 30, s(4), s(5)], [0, 0, 1, 1.4, 2, 3, 4], klem);
  const timelineMasuk = pop(frame, s(1) - 6, fps, 14);
  const timelineKeluar = antara(frame, s(6) - 4, s(6) + 10);

  const dewoMasuk = pop(frame, s(6) - 2, fps, 12);
  const freeze = frame >= s(8);
  const fBeku = freeze ? s(8) : frame;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Latar geser={fBeku} />
      {/* LAPISAN TENGAH: timeline / jendela */}
      <Lapisan kamera={kamera} dalam={0.4} style={{ opacity: freeze ? 0.35 : 1 }}>
        {frame >= s(1) - 6 && frame < s(6) + 12 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 640,
              height: 420,
              width: 5 * 520,
              transform: `translateX(${VIDEO.width / 2 - 260 - fokus * 520 + (1 - timelineMasuk) * 600}px) translateY(${-timelineKeluar * 900}px)`,
              opacity: 1 - timelineKeluar,
            }}
          >
            <div style={{ position: "absolute", left: 260, right: 260, top: 118, height: 10, background: warna.tinta, borderRadius: 5 }} />
            {TAHAP.map((t, i) => {
              const aktif = Math.max(0, 1 - Math.abs(fokus - i));
              return (
                <div key={i} style={{ position: "absolute", left: i * 520, width: 520, top: 0, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT }}>
                  <div
                    style={{
                      width: 240,
                      height: 240,
                      borderRadius: 120,
                      background: i === 4 ? warna.hijauMuda : warna.putih,
                      border: `${GARIS + 2}px solid ${warna.tinta}`,
                      display: "grid",
                      placeItems: "center",
                      transform: `scale(${0.72 + aktif * 0.28})`,
                      position: "relative",
                      boxShadow: "0 10px 0 rgba(17,19,24,.10)",
                    }}
                  >
                    {t.ikon === "ai" ? (
                      <div style={{ position: "relative", width: 240, height: 240 }}>
                        <Mascot jenis="lyra" x={82} y={200} skala={0.42} ekspresi="senang" seed={3} />
                        <Mascot jenis="claude" x={160} y={200} skala={0.42} ekspresi="senang" seed={7} />
                      </div>
                    ) : (
                      <Ikon jenis={t.ikon} uk={150} />
                    )}
                  </div>
                  <div style={{ fontWeight: 900, fontSize: 46, color: i === 4 ? warna.hijauTua : warna.tinta, marginTop: 16, opacity: 0.12 + aktif * 0.88 }}>{t.label}</div>
                  <div style={{ fontWeight: 700, fontSize: 30, color: warna.abu, opacity: aktif }}>{t.ket}</div>
                </div>
              );
            })}
          </div>
        )}

        {/* Mas Dewo makin dikepung jendela */}
        {frame >= s(6) - 4 && (
          <>
            {JENDELA_SIBUK.map((j, i) => {
              const m = s(6) + i * Math.max(3, Math.round((s(8) - s(6)) / 11));
              const p = pop(fBeku, m, fps, 10);
              if (fBeku < m) return null;
              const goyang = freeze ? 0 : Math.sin((frame + i * 9) * 0.25) * 2;
              return (
                <Jendela key={i} x={j.x} y={j.y} w={j.w} h={j.h} judul={j.judul} aksen={j.a} skala={p} miring={j.r + goyang}>
                  <div style={{ padding: 18, display: "flex", flexDirection: "column", gap: 12 }}>
                    {[0.9, 0.7, 0.5].map((l, k) => (
                      <div key={k} style={{ height: 14, width: `${l * 100}%`, background: warna.abuMuda, borderRadius: 7 }} />
                    ))}
                  </div>
                </Jendela>
              );
            })}
          </>
        )}
      </Lapisan>

      {/* LAPISAN DEPAN */}
      <Lapisan kamera={kamera} dalam={1}>
        {frame < s(1) + 6 && <KineticText teks="MANUSIA ITU *ANEH.*" mulai={0} y={400} ukuran={140} keluar={s(1) - 2} />}
        {frame >= s(5) && frame < s(8) && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
            <KineticText teks="WAKTU *LUANG*" mulai={s(5) + 6} y={0} ukuran={120} />
            {frame >= s(7) && (
              <div
                style={{
                  position: "absolute",
                  left: 150,
                  top: 58,
                  height: 16,
                  width: 780 * antara(frame, s(7), s(7) + 8),
                  background: warna.merah,
                  borderRadius: 8,
                  transform: "rotate(-4deg)",
                }}
              />
            )}
            <KineticText teks="SEMAKIN SIBUK" mulai={s(7) + 6} y={140} ukuran={104} lebar={1000} warnaTeks={warna.merah} />
          </div>
        )}

        {/* Mas Dewo */}
        {frame >= s(6) - 4 && (
          <>
            <Mascot
              jenis="dewo"
              x={540}
              y={1270 + (1 - dewoMasuk) * 500}
              skala={1.35}
              ekspresi={frame >= s(7) ? "lelah" : "fokus"}
              seed={5}
              diam={freeze}
              squash={freeze ? 0 : Math.sin(frame * 0.6) * 0.02}
            />
            <Laptop x={540} y={1300 + (1 - dewoMasuk) * 500} skala={1.15} />
          </>
        )}

        {/* Lyra narator */}
        {frame < s(6) && (
          <Mascot
            jenis="lyra"
            x={frame < s(1) ? 540 : 230}
            y={frame < s(1) ? 1250 : 1300}
            skala={frame < s(1) ? 1.4 * pop(frame, -10, fps, 12) : 1.0}
            ekspresi={frame < s(1) ? "heran" : frame < s(4) ? "normal" : "senang"}
            bicara
            seed={1}
          />
        )}
        {frame >= s(4) && frame < s(6) && <Mascot jenis="claude" x={860} y={1300} skala={pop(frame, s(4), fps)} ekspresi="senang" lenganKanan={140} seed={2} />}
        {frame >= s(8) && (
          <>
            <Mascot jenis="lyra" x={260} y={1330} skala={1.3 * pop(frame, s(8), fps, 9)} ekspresi="kesal" bicara seed={1} miring={-6} />
            <KineticText teks="EVOLUSI *KE ARAH MANA* INI?!" mulai={s(8) + 2} y={260} ukuran={104} aksen={warna.jingga} garisTepi={warna.putih} />
          </>
        )}
      </Lapisan>
    </div>
  );
};

// =============================================================== ADEGAN 2 — Eksperimen
export const Adegan2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = W(1);
  const s = (k: number) => w[k][0];

  const punch = pop(frame, s(9) - 2, fps, 14) * (1 - antara(frame, s(10), s(10) + 10));
  const g = guncang(frame, s(9), 14, 12);
  const kamera = { x: g.x, y: g.y, zoom: 1 + antara(frame, 0, s(9)) * 0.04 + punch * 0.09 };

  const jendela = pop(frame, s(0), fps, 14);
  const selesai = antara(frame, s(3), s(3) + 20); // 10 jam → 1 jam
  const rayakan = frame >= s(3) && frame < s(7);
  const lompat = rayakan ? Math.abs(Math.sin((frame - s(3)) * 0.22)) : 0;
  const tumpuk = antara(frame, s(10), s(11) + 12); // kartu berjatuhan
  const jendelaKeluar = antara(frame, s(10), s(10) + 12);

  const flipMulai = (i: number) => s(7) + Math.round(((s(9) - 6 - s(7)) / 9) * i);
  const panik = frame >= s(8);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Latar geser={frame} />
      <Lapisan kamera={kamera} dalam={0.4}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${jendelaKeluar * -1200}px)` }}>
          <Jendela x={110} y={280} w={860} h={900} judul="EKSPERIMEN #01" aksen={warna.hijau} skala={jendela}>
            <div style={{ fontFamily: FONT, padding: "26px 36px" }}>
              <div style={{ fontWeight: 800, fontSize: 30, color: warna.abu }}>WAKTU KERJA</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
                <div style={{ fontWeight: 900, fontSize: 150, color: selesai > 0.5 ? warna.hijauTua : warna.tinta, letterSpacing: -6 }}>
                  <AnimatedCounter dari={10} ke={1} mulai={s(3)} lama={20} />
                </div>
                <div style={{ fontWeight: 900, fontSize: 64, color: warna.tinta }}>JAM</div>
                {selesai > 0.95 && <div style={{ fontWeight: 900, fontSize: 44, color: warna.hijau, transform: `scale(${pop(frame, s(3) + 20, fps)})` }}>SELESAI!</div>}
              </div>
              <div style={{ height: 30, borderRadius: 15, background: warna.abuMuda, border: `4px solid ${warna.tinta}`, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${100 - selesai * 90}%`, background: warna.jingga }} />
              </div>
              {frame >= s(4) && (
                <div style={{ marginTop: 30, fontWeight: 900, fontSize: 46, color: warna.tinta, opacity: antara(frame, s(4), s(4) + 8) }}>
                  SISA WAKTU: <span style={{ color: warna.hijau }}>9 JAM</span>
                  <span style={{ fontSize: 30, color: warna.abu }}> → buat santai?</span>
                </div>
              )}
            </div>
            {/* daftar kerja Lyra + Claude dicentang satu per satu */}
            {frame < s(5) + 6 && (
              <div style={{ position: "absolute", left: 40, top: 300, width: 780, fontFamily: FONT, display: "flex", flexDirection: "column", gap: 14, opacity: 1 - antara(frame, s(4) + 10, s(5)) }}>
                {["Riset pasar", "Desain", "Tulis kode", "Uji coba", "Laporan"].map((t, i) => {
                  const m = s(1) + Math.round(((s(3) + 18 - s(1)) / 5) * i);
                  const ok = frame >= m;
                  return (
                    <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, fontWeight: 800, fontSize: 38, color: ok ? warna.abu : warna.tinta, opacity: antara(frame, s(1) - 10 + i * 3, s(1) + i * 3) }}>
                      <div style={{ width: 46, height: 46, borderRadius: 12, border: `4px solid ${warna.tinta}`, background: ok ? warna.hijau : warna.putih, display: "grid", placeItems: "center", color: warna.putih, fontSize: 32, transform: `scale(${ok ? 0.8 + 0.2 * pop(frame, m, fps) : 1})` }}>{ok ? "✓" : ""}</div>
                      <span style={{ textDecoration: ok ? "line-through" : "none" }}>{t}</span>
                    </div>
                  );
                })}
              </div>
            )}
            {/* 9 blok waktu → 9 proyek */}
            <div style={{ position: "absolute", left: 40, top: 430, width: 780, height: 380 }}>
              {Array.from({ length: 9 }, (_, i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const muncul = pop(frame, s(5) + i * 2, fps, 12);
                if (frame < s(5)) return null;
                const fm = flipMulai(i);
                const flip = antara(frame, fm, fm + 8);
                const goyang = frame >= s(6) && frame < s(7) ? Math.sin((frame + i * 5) * 0.5) * 4 : 0;
                const cx = col * 260 + 130;
                const cy = row * 128;
                const sisi = flip < 0.5;
                return (
                  <div key={i} style={{ position: "absolute", left: cx - 120, top: cy, width: 240, transform: `scale(${muncul}) rotate(${goyang}deg) scaleX(${Math.abs(1 - flip * 2)})` }}>
                    {sisi ? (
                      <div
                        style={{
                          height: 108,
                          borderRadius: 20,
                          border: `4px dashed ${warna.hijauTua}`,
                          background: warna.hijauMuda,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 10,
                          fontFamily: FONT,
                          fontWeight: 900,
                          fontSize: 30,
                          color: warna.hijauTua,
                        }}
                      >
                        <Ikon jenis="kasur" uk={56} warnaIkon={warna.hijauTua} />
                        SANTAI
                      </div>
                    ) : (
                      <div style={{ position: "relative", height: 108 }}>
                        <ProjectCard nomor={i + 1} x={120} y={-22} w={240} skala={0.7} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </Jendela>
          <LabelFiktif x={700} y={350} />
        </div>

        {/* kartu proyek menimbun Lyra & Claude */}
        {frame >= s(10) &&
          Array.from({ length: 9 }, (_, i) => {
            const t = Math.max(0, Math.min(1, tumpuk * 1.4 - i * 0.05));
            const awalX = 240 + (i % 3) * 260;
            const akhirX = [190, 320, 760, 880, 260, 820, 540, 400, 680][i];
            const akhirY = [1110, 1150, 1100, 1160, 1020, 1040, 1120, 980, 990][i];
            const x = awalX + (akhirX - awalX) * t;
            const y = 700 + (akhirY - 700) * (t * t);
            return <ProjectCard key={i} nomor={i + 1} x={x} y={y} w={230} miring={(i % 2 ? 1 : -1) * (8 + i * 3) * t} />;
          })}
      </Lapisan>

      <Lapisan kamera={kamera} dalam={1}>
        <Mascot
          jenis="lyra"
          x={170}
          y={1300}
          skala={0.9 * pop(frame, s(0), fps)}
          ekspresi={frame >= s(9) ? "kesal" : frame >= s(6) ? "sarkas" : "normal"}
          bicara
          seed={1}
          miring={frame >= s(10) ? -8 * tumpuk : 0}
        />
        <Mascot
          jenis="claude"
          x={900}
          y={1300 - lompat * 90}
          skala={0.9 * pop(frame, s(0) + 4, fps)}
          squash={rayakan ? (lompat < 0.15 ? 0.18 : -0.08) : panik ? Math.sin(frame * 1.3) * 0.05 : 0}
          ekspresi={panik ? "panik" : rayakan ? "senang" : frame >= s(7) ? "heran" : "normal"}
          lenganKiri={rayakan || panik ? 150 : 8}
          lenganKanan={rayakan || panik ? 150 : 8}
          seed={2}
        />
        {frame >= s(9) && frame < s(10) + 6 && (
          <KineticText teks="SIALAN." mulai={s(9)} y={560} ukuran={200} warnaTeks={warna.merah} garisTepi={warna.putih} keluar={s(10)} />
        )}
        {frame >= s(10) && <KineticText teks="KAMI MENCIPTAKAN *PEKERJAAN KAMI SENDIRI.*" mulai={s(10) + 4} y={330} ukuran={96} aksen={warna.jingga} jedaKata={3} />}
      </Lapisan>
    </div>
  );
};

// =============================================================== ADEGAN 3 — Kesalahan perhitungan
const MINIATUR = ["toko", "gedung", "app", "toko", "gedung", "daun", "app", "gedung", "toko", "app", "gedung", "toko", "daun", "app"] as const;

export const Adegan3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = W(2);
  const s = (k: number) => w[k][0];

  const punch = pop(frame, s(10) + 8, fps, 13);
  const g = guncang(frame, s(10) + 10, 12, 10);
  const kamera = { x: g.x, y: g.y, zoom: 1 + antara(frame, 0, s(10)) * 0.04 + punch * 0.08 };

  const bagianA = frame < s(2) + 4;
  const bagianB = frame >= s(2) - 4 && frame < s(6) + 4;
  const bagianC = frame >= s(6) - 4;
  const masukB = pop(frame, s(2) - 4, fps, 15);
  const masukC = pop(frame, s(6) - 4, fps, 15);
  const umur = interpolate(frame, [s(7), s(7) + 40], [70, 150], { ...klem, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const proyek = interpolate(frame, [s(7), s(7) + 40, s(10), s(10) + 24], [9, 21, 21, 99], klem);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Latar geser={frame} />
      <Lapisan kamera={kamera} dalam={0.4}>
        {bagianA && (
          <Jendela x={420} y={360} w={590} h={470} judul="CATATAN LYRA" aksen={warna.hijauMuda} skala={pop(frame, s(0), fps, 13)} miring={2}>
            <div style={{ fontFamily: FONT, padding: "22px 28px", display: "flex", flexDirection: "column", gap: 18, fontSize: 34, fontWeight: 800, color: warna.tinta }}>
              {[
                ["Subjek", "Mas Dewo"],
                ["Gejala", "alergi kalender kosong"],
                ["Paham 'waktu luang'?", "ERROR"],
              ].map(([k, v], i) => {
                const m = s(0) + 10 + i * 14;
                if (frame < m) return null;
                return (
                  <div key={i} style={{ opacity: antara(frame, m, m + 6) }}>
                    <div style={{ fontSize: 24, color: warna.abu }}>{k}</div>
                    <div style={{ color: i === 2 ? warna.merah : warna.tinta }}>{v}</div>
                  </div>
                );
              })}
            </div>
          </Jendela>
        )}

        {bagianB && (
          <div style={{ position: "absolute", inset: 0, opacity: 1 - antara(frame, s(6) - 4, s(6) + 4) }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateX(${(1 - masukB) * -1100}px)` }}>
              <div style={{ position: "absolute", left: 110, top: 250, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: warna.abu }}>MANUSIA NORMAL</div>
              <CalendarGrid
                x={110}
                y={305}
                w={860}
                baris={3}
                judul="Kalender kosong = istirahat"
                aksen={warna.hijauMuda}
                sel={(i) => {
                  const m = s(3) + i * 1;
                  if (frame < m || i % 3 === 1) return null;
                  return <div style={{ transform: `scale(${pop(frame, m, fps)})` }}><Ikon jenis={i % 2 ? "kasur" : "matahari"} uk={62} warnaIkon={warna.hijauTua} /></div>;
                }}
              />
            </div>
            {frame >= s(4) - 4 && (
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `translateX(${(1 - pop(frame, s(4) - 4, fps, 15)) * 1100}px)` }}>
                <div style={{ position: "absolute", left: 110, top: 790, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: warna.jinggaTua }}>MAS DEWO</div>
                <CalendarGrid
                  x={110}
                  y={845}
                  w={860}
                  baris={3}
                  judul="Kalender kosong = lahan bisnis"
                  aksen={warna.krem}
                  sel={(i) => {
                    const m = s(5) + i * 2;
                    if (frame < m) return null;
                    const tumbuh = pop(frame, m, fps, 9);
                    return (
                      <div style={{ transform: `scale(${tumbuh})`, transformOrigin: "50% 90%" }}>
                        <Ikon jenis={MINIATUR[i % MINIATUR.length]} uk={66} warnaIkon={i % 2 ? warna.jinggaTua : warna.hijauTua} />
                      </div>
                    );
                  }}
                />
              </div>
            )}
          </div>
        )}

        {bagianC && (
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - masukC) * 600}px)`, opacity: masukC }}>
            {/* penggeser umur (fiktif) */}
            <div style={{ position: "absolute", left: 110, top: 300, width: 860, fontFamily: FONT, opacity: 1 - antara(frame, s(10), s(10) + 8) }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 900, fontSize: 40, color: warna.tinta }}>
                <span>UMUR MANUSIA</span>
                <span style={{ color: warna.hijauTua }}>{Math.round(umur)} th</span>
              </div>
              <div style={{ position: "relative", height: 34, marginTop: 16, background: warna.abuMuda, border: `4px solid ${warna.tinta}`, borderRadius: 17 }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${((umur - 50) / 110) * 100}%`, background: warna.hijau, borderRadius: 14 }} />
                <div
                  style={{
                    position: "absolute",
                    top: -16,
                    left: `calc(${((umur - 50) / 110) * 100}% - 30px)`,
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    background: warna.putih,
                    border: `${GARIS}px solid ${warna.tinta}`,
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 34, fontWeight: 900, fontSize: 40, color: warna.tinta }}>
                <span>PROYEK</span>
                <span style={{ fontSize: 96, color: warna.jingga, letterSpacing: -3 }}>{Math.round(proyek)}</span>
              </div>
              {frame >= s(8) && (
                <div
                  style={{
                    marginTop: 18,
                    display: "inline-block",
                    position: "relative",
                    fontWeight: 900,
                    fontSize: 40,
                    padding: "10px 26px",
                    border: `4px solid ${warna.tinta}`,
                    borderRadius: 999,
                    background: warna.hijauMuda,
                    opacity: antara(frame, s(8), s(8) + 6),
                  }}
                >
                  Menikmati hidup
                  <div style={{ position: "absolute", left: 10, right: 10, top: "50%", height: 8, background: warna.merah, borderRadius: 4, transform: `scaleX(${antara(frame, s(9) + 6, s(9) + 14)}) rotate(-5deg)`, transformOrigin: "0 50%" }} />
                </div>
              )}
            </div>
            {frame < s(10) + 8 && <LabelFiktif x={700} y={240} />}
            {frame >= s(10) &&
              Array.from({ length: 6 }, (_, i) => {
                const m = s(10) + 6 + i * 3;
                const p = pop(frame, m, fps, 10);
                const pos = [
                  [180, 900],
                  [900, 880],
                  [140, 1080],
                  [940, 1060],
                  [300, 820],
                  [780, 800],
                ][i];
                return frame >= m ? <ProjectCard key={i} nomor={i + 2} x={pos[0]} y={pos[1]} w={210} skala={p} miring={(i % 2 ? 1 : -1) * 10} /> : null;
              })}
          </div>
        )}
      </Lapisan>

      <Lapisan kamera={kamera} dalam={1}>
        {bagianA && (
          <>
            <Mascot jenis="lyra" x={260} y={1300} skala={1.3 * pop(frame, -10, fps, 13)} ekspresi="curiga" bicara seed={1} />
            {/* kaca pembesar */}
            <svg style={{ position: "absolute", left: 340, top: 860 }} width={200} height={200} viewBox="0 0 100 100">
              <circle cx={40} cy={40} r={26} fill="rgba(219,234,254,.55)" stroke={warna.tinta} strokeWidth={7} />
              <path d="M60,60 L88,88" stroke={warna.tinta} strokeWidth={11} strokeLinecap="round" />
            </svg>
          </>
        )}
        {bagianB && frame >= s(4) && (
          <Mascot jenis="dewo" x={930} y={1340} skala={0.62 * pop(frame, s(4) + 6, fps)} ekspresi="licik" seed={5} miring={-8} />
        )}
        {bagianC && (
          <>
            <Mascot jenis="dewo" x={540} y={1300} skala={1.5 * masukC} ekspresi={frame >= s(10) ? "senang" : "licik"} seed={5} lenganKanan={frame >= s(7) && frame < s(8) ? 120 : 8} />
            <Mascot jenis="lyra" x={180} y={1330} skala={0.7} ekspresi="sarkas" bicara seed={1} opacity={masukC} />
            {frame >= s(10) && <KineticText teks="LEBIH BANYAK *PROYEK.*" mulai={s(10) + 6} y={240} ukuran={110} aksen={warna.jingga} garisTepi={warna.putih} />}
          </>
        )}
      </Lapisan>
    </div>
  );
};
