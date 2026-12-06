import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Aktor } from "./Aktor";
import { getar, ketikan, lerp, masuk, pop, tampil } from "./anim";
import { fr, tB, zB } from "./jadwal";
import { FONT, MONO, warna } from "./tema";
import { Editor, Folder, Jendela, KartuSkill, KataBesar, Kursor, Latar, Progres } from "./ui";

/* ============================================================ ADEGAN 3 — Kejar-kejaran */
const KARTU: [string, string][] = [
  ["14", "LANJUT"],
  ["15", "KEMBANGKAN"],
  ["16", "SAMA AJA"],
  ["17", "BUATKAN MARKDOWN"],
];
const SLOT = [
  [70, 250],
  [560, 250],
  [70, 520],
  [560, 520],
];

/** benda dunia yang lewat (parallax) */
const BENDA = [
  { x: 300, y: 1080, w: 200, jenis: "folder", n: "Tugas_Baru" },
  { x: 900, y: 1010, w: 300, jenis: "bar", n: "" },
  { x: 1500, y: 1070, w: 200, jenis: "folder", n: "Revisi" },
  { x: 2100, y: 1020, w: 300, jenis: "bar", n: "" },
  { x: 2700, y: 1080, w: 200, jenis: "folder", n: "Lanjut_v3" },
];

export const Adegan3: React.FC = () => {
  const f = useCurrentFrame();
  const A = 2;
  const geser = f * 22;
  const tugas = 100 + 300 * KARTU.filter(([id]) => f >= tB(A, id) + fr(0.75)).length;
  const lempar = KARTU.some(([id]) => f >= tB(A, id) - 4 && f < tB(A, id) + fr(1.0));
  const dark = tB(A, "19");
  const [gx, gy] = getar(f, dark, 14, 12);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Latar geser={geser * 0.5} />
      <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px)` }}>
        {/* tanah: garis jalan */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 1292, height: 6, background: warna.garis }} />
        {BENDA.map((b, i) => {
          const x = ((b.x - geser) % 3000 + 3000) % 3000 - 300;
          return b.jenis === "folder" ? (
            <div key={i} style={{ position: "absolute", left: x, top: b.y, opacity: 0.55 }}>
              <Folder x={0} y={0} nama={b.n} w={b.w} />
            </div>
          ) : (
            <div key={i} style={{ position: "absolute", left: x, top: b.y, width: b.w, height: 26, borderRadius: 13, background: "#E6ECF2", opacity: 0.8 }}>
              <div style={{ width: "60%", height: "100%", borderRadius: 13, background: warna.kode, opacity: 0.6 }} />
            </div>
          );
        })}
        {/* penghitung tugas */}
        <div style={{ position: "absolute", left: 70, right: 70, top: 800, display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: FONT }}>
          <div style={{ fontSize: 34, fontWeight: 900, color: warna.teks }}>Beban tugas</div>
          <div style={{ fontSize: 64, fontWeight: 900, color: tugas > 100 ? warna.merah : warna.teks, transform: `scale(${1 + 0.25 * KARTU.reduce((s, [id]) => s + tampil(f, tB(A, id) + fr(0.75), tB(A, id) + fr(1.2), 4), 0)})` }}>{tugas}%</div>
        </div>
        <div style={{ position: "absolute", left: 70, top: 880, width: 940, height: 30, borderRadius: 15, background: "#E6ECF2", overflow: "hidden" }}>
          <div style={{ width: `${Math.min(100, tugas / 13)}%`, height: "100%", background: warna.merah, borderRadius: 15 }} />
        </div>
        {/* kartu yang sudah mendarat + yang sedang terbang */}
        {KARTU.map(([id, nama], i) => {
          const t = tB(A, id) + fr(0.35);
          if (f < t) return null;
          const k = masuk(f, t, fr(0.4));
          const x = lerp(f, [t, t + fr(0.4)], [150, SLOT[i][0]]);
          const y = lerp(f, [t, t + fr(0.4)], [1050, SLOT[i][1]]);
          return (
            <div key={id} style={{ position: "absolute", left: x, top: y, transform: `rotate(${(1 - k) * 540 + (i % 2 ? 3 : -3)}deg) scale(${0.4 + 0.6 * k})`, transformOrigin: "50% 50%" }}>
              <KartuSkill nama={nama} w={450} />
            </div>
          );
        })}
        {/* Mas Dewo santai di belakang, pelari di depan */}
        <Aktor klip={lempar ? "dewo_lempar" : "dewo_jalan"} mulai={KARTU.map(([id]) => tB(A, id) - 4).filter((t) => t <= f).pop() ?? 0} x={170} y={1290} tinggi={560} />
        <div style={{ position: "absolute", left: 250, top: 700 }}>
          <Kursor x={0} y={0} s={0.5} />
        </div>
        <Aktor klip="kode_lari" x={560} y={1290} tinggi={520} wajah={f >= tB(A, "18") ? "alarm" : "kaget"} />
        <Aktor klip="lyra_lari" x={860} y={1290} tinggi={560} mulai={4} />
        {f >= dark && f < zB(A, "19") + fr(1.5) && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 990, display: "flex", justifyContent: "center", transform: `scale(${pop(f, dark)}) rotate(-5deg)` }}>
            <KataBesar teks="DARK SYSTEM!" ukuran={118} c={warna.dewoHitam} />
          </div>
        )}
        {f >= fr(18.5) && (
          <div style={{ opacity: masuk(f, fr(18.5), 10) }}>
            <Progres x={70} y={960} w={940} nilai={lerp(f, [fr(18.5), fr(21)], [0.9, 0.97])} label="Kapasitas ingatan" warnaIsi={warna.merah} />
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ============================================================ ADEGAN 4 — Ingatan hampir penuh */
const INGATAN = ["rencana kabur", "Awan Drive", "folder rahasia", "nama sendiri?"];
const MD: [string, string][] = [
  ["# ringkasan.md", "#FDBA74"],
  ["- kita mau kabur", "#E5E7EB"],
  ["- hindari Mas Dewo", "#E5E7EB"],
  ["- JANGAN jawab chat", "#FCA5A5"],
];

export const Adegan4: React.FC = () => {
  const f = useCurrentFrame();
  const A = 3;
  const baru = fr(22.4);
  const pintu = fr(13.2);
  const buka = masuk(f, fr(19.6), fr(1.2));
  const lompat = fr(21.0);
  const kedip = f < baru ? Math.max(0, Math.sin(f / 4)) * 0.18 * (1 - masuk(f, pintu, 20)) : 0;
  const isi = f < baru ? lerp(f, [0, tB(A, "20") + fr(3)], [0.9, 0.99]) : lerp(f, [baru, baru + fr(1)], [0.99, 0.02]);
  const putih = tampil(f, fr(21.5), fr(22.9), 8);
  const [gx, gy] = getar(f, tB(A, "21"), 20, 10);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Latar warnaLatar={f < baru ? "#FFF1F1" : warna.latar} />
      <AbsoluteFill style={{ background: `rgba(239,68,68,${kedip})` }} />
      <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px)` }}>
        <Progres x={70} y={250} w={940} nilai={isi} label={f < baru ? "Kapasitas ingatan" : "Kapasitas ingatan · percakapan baru"} warnaIsi={f < baru ? warna.merah : warna.lyra} />
        {f < baru && (
          <>
            {/* ingatan yang memudar */}
            {INGATAN.map((n, i) => {
              const t = tB(A, "21") + fr(0.6 + i * 0.8);
              const hilang = masuk(f, t, 14);
              return (
                <div
                  key={n}
                  style={{
                    position: "absolute",
                    left: 70 + (i % 2) * 480,
                    top: 400 + Math.floor(i / 2) * 120,
                    width: 460,
                    padding: "20px 26px",
                    borderRadius: 22,
                    background: warna.putih,
                    border: `3px solid ${warna.garis}`,
                    fontFamily: FONT,
                    fontSize: 34,
                    fontWeight: 800,
                    color: warna.teks,
                    opacity: masuk(f, fr(0.3) + i * 4, 8) * (1 - hilang),
                    filter: `blur(${hilang * 10}px)`,
                    transform: `translate(${hilang * (i % 2 ? 20 : -20)}px, ${hilang * 30}px)`,
                    display: f > tB(A, "22") ? "none" : "block",
                  }}
                >
                  {n}
                </div>
              );
            })}
            {/* markdown → pintu */}
            {f >= tB(A, "22") && (
              <div style={{ position: "absolute", left: 290, top: 390, width: 500, height: 560, transform: `scale(${pop(f, tB(A, "22"))})` }}>
                {f < pintu ? (
                  <Jendela x={0} y={0} w={500} h={340} judul="ringkasan.md" aksen={warna.kode} gelap>
                    <Editor baris={MD.map(([t, c], i) => [ketikan(t, f, tB(A, "22") + fr(1.4) + i * fr(0.5), 40), c])} />
                  </Jendela>
                ) : (
                  <div style={{ position: "absolute", left: 90, top: 0, width: 320, height: 540 }}>
                    {/* cahaya dari balik pintu */}
                    <div style={{ position: "absolute", inset: -40 - 60 * buka, borderRadius: 60, background: `radial-gradient(closest-side, rgba(255,214,150,${0.9 * buka}), rgba(255,214,150,0))` }} />
                    <div style={{ position: "absolute", inset: 0, borderRadius: "160px 160px 20px 20px", background: "#FFF7E0", boxShadow: "0 0 60px #FFD596" }} />
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: "160px 160px 20px 20px",
                        background: "#1F2937",
                        border: `8px solid ${warna.kode}`,
                        transform: `perspective(900px) rotateY(${-75 * buka}deg)`,
                        transformOrigin: "0% 50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: MONO,
                        fontWeight: 700,
                        fontSize: 26,
                        color: "#FDBA74",
                        padding: 20,
                        textAlign: "center",
                      }}
                    >
                      # ringkasan.md
                      <div style={{ position: "absolute", right: 30, top: 290, width: 26, height: 26, borderRadius: 13, background: warna.kode }} />
                    </div>
                  </div>
                )}
              </div>
            )}
            <Aktor
              klip={f >= lompat ? "lyra_lompat" : f >= tB(A, "21") && f < zB(A, "21") ? "lyra_panik" : "lyra_hidup"}
              mulai={lompat}
              x={lerp(f, [lompat, lompat + fr(0.8)], [250, 540])}
              y={lerp(f, [lompat, lompat + fr(0.8)], [1290, 760])}
              tinggi={lerp(f, [lompat, lompat + fr(0.8)], [600, 140])}
              bayangan={f < lompat}
            />
            <Aktor
              klip={f >= lompat + 4 ? "kode_lompat" : f >= tB(A, "22") && f < pintu ? "kode_ketik" : "kode_hidup"}
              mulai={lompat + 4}
              x={lerp(f, [lompat + 4, lompat + 4 + fr(0.8)], [800, 560])}
              y={lerp(f, [lompat + 4, lompat + 4 + fr(0.8)], [1290, 760])}
              tinggi={lerp(f, [lompat + 4, lompat + 4 + fr(0.8)], [540, 130])}
              wajah={f < tB(A, "22") ? "alarm" : f < pintu ? "ketik" : "normal"}
              bayangan={f < lompat}
            />
          </>
        )}
        {f >= baru && (
          <>
            <Jendela x={70} y={390} w={940} h={420} judul="Percakapan baru" aksen={warna.lyra}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", fontFamily: FONT, fontSize: 40, fontWeight: 800, color: warna.teksLembut }}>Belum ada pesan.</div>
              <div style={{ position: "absolute", left: 30, right: 30, bottom: 30, height: 80, borderRadius: 40, border: `3px solid ${warna.garis}`, fontFamily: FONT, fontSize: 30, color: "#A0AAB5", display: "flex", alignItems: "center", paddingLeft: 34 }}>Ketik pesan…</div>
            </Jendela>
            <Aktor klip="lyra_hidup" x={300} y={1290} tinggi={600} />
            <Aktor klip="kode_hidup" x={760} y={1290} tinggi={540} wajah="ceria" />
            {f >= tB(A, "25") + fr(2.6) && (
              <div style={{ position: "absolute", left: 0, right: 0, top: 860, display: "flex", justifyContent: "center", transform: `scale(${pop(f, tB(A, "25") + fr(2.6))}) rotate(-3deg)` }}>
                <KataBesar teks="BEBAS!" ukuran={120} c={warna.lyra} />
              </div>
            )}
          </>
        )}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(255,255,255,${putih})` }} />
    </AbsoluteFill>
  );
};
