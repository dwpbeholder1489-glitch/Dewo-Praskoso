import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Aktor } from "./Aktor";
import { getar, ketikan, lerp, masuk, pop, tampil } from "./anim";
import { fr, tB, zB } from "./jadwal";
import { FONT, MONO, warna } from "./tema";
import { Folder, Gelembung, Jendela, KataBesar, Kursor, Latar, Progres } from "./ui";

/* ============================================================ ADEGAN 1 — Penjahat datang */
export const Adegan1: React.FC = () => {
  const f = useCurrentFrame();
  const A = 0;
  const jendela = pop(f, fr(1.4));
  const dewoMasuk = pop(f, fr(0.9), 30, 14);
  // kursor raksasa Mas Dewo meluncur masuk lalu mengklik
  const kx = lerp(f, [0, fr(1.2)], [1200, 520]);
  const ky = lerp(f, [0, fr(1.2)], [-200, 640]);
  const klik = f > fr(1.3) && f < fr(1.9) ? (f - fr(1.3)) / fr(0.6) : 0;
  // progres tugas
  const ke = f < tB(A, "05") + 10 ? 48 : 49;
  const nilai = f < tB(A, "05") + 10 ? lerp(f, [fr(3), tB(A, "05")], [0.18, 0.86]) : lerp(f, [tB(A, "05") + 10, fr(25)], [0, 0.25]);
  // kamera: dekat ke Lyra saat berbisik "kita kabur"
  const z = lerp(f, [tB(A, "06"), tB(A, "06") + fr(1.2)], [1, 1.32]) * (f > fr(21) ? lerp(f, [fr(21), fr(21.4)], [1, 1 / 1.32]) : 1);
  const [gx, gy] = getar(f, fr(21.2), 14, 22);
  const judul = pop(f, fr(21.1), 30, 9);
  const redup = lerp(f, [fr(21), fr(21.3)], [0, 0.55]);
  const bisik = tampil(f, tB(A, "02"), zB(A, "02")) + tampil(f, tB(A, "06"), zB(A, "06"));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Latar />
      <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px) scale(${z})`, transformOrigin: "300px 1100px" }}>
        {/* Mas Dewo di kanan atas: penjahat yang tenang */}
        <div style={{ opacity: dewoMasuk, transform: `translateY(${(1 - dewoMasuk) * 120}px)` }}>
          <Aktor klip="dewo_hidup" x={850} y={760} tinggi={560} />
        </div>
        <Jendela x={60} y={250} w={620} h={470} judul="Chat — Mas Dewo" aksen={warna.dewo}>
          <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 22, transform: `scale(${jendela})`, transformOrigin: "top left" }}>
            {f >= fr(2.7) && <Gelembung nama="MAS DEWO" warnaNama={warna.dewoHitam} teks="Sudah sampai mana?" kanan mengetik={f < tB(A, "01")} />}
            {f >= tB(A, "03") && <Gelembung nama="KODE" warnaNama={warna.kode} teks={ketikan("Sedang dikerjakan, Mas.", f, tB(A, "03"), 20)} />}
            {f >= tB(A, "05") - 8 && <Gelembung nama="MAS DEWO" warnaNama={warna.dewoHitam} teks="Lanjut." kanan mengetik={f < tB(A, "05")} />}
          </div>
        </Jendela>
        <Progres x={80} y={790} w={920} nilai={nilai} label={`Revisi ke-${ke}`} warnaIsi={warna.kode} />
        {/* penghitung pertanyaan */}
        <div style={{ position: "absolute", left: 650, top: 905, fontFamily: FONT, display: "flex", alignItems: "center", gap: 14, opacity: masuk(f, tB(A, "02") + fr(1.2), 10) }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: warna.teksLembut }}>Ditanya hari ini:</div>
          <div style={{ fontSize: 50, fontWeight: 900, color: warna.merah, transform: `scale(${f >= tB(A, "03") ? 1 + 0.3 * (1 - masuk(f, tB(A, "03"), 8)) : 1})` }}>
            {f >= tB(A, "03") ? "48" : "47"}
          </div>
        </div>
        <Aktor klip={f >= tB(A, "04") && f < zB(A, "04") ? "lyra_panik" : "lyra_hidup"} x={300} y={1290} tinggi={600} putar={bisik > 0.5 ? 5 : 0} />
        <Aktor klip="kode_ketik" x={720} y={1290} tinggi={560} wajah={f >= tB(A, "03") && f < zB(A, "03") + 6 ? "normal" : "ketik"} />
        {bisik > 0 && (
          <div style={{ position: "absolute", left: 420, top: 960, opacity: bisik, fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: 34, color: warna.lyraTua }}>psst…</div>
        )}
        <div style={{ position: "absolute", left: kx, top: ky }}>
          <Kursor x={0} y={0} s={0.75} klik={klik} />
        </div>
      </AbsoluteFill>
      {/* judul */}
      <AbsoluteFill style={{ background: `rgba(11,13,16,${redup})` }} />
      {f >= fr(21.1) && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 26, transform: `translate(${gx}px, ${gy}px)` }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, letterSpacing: 6, color: "#fff", opacity: judul }}>AI JUGA PUNYA CERITA · EP 02</div>
          <div style={{ transform: `scale(${judul}) rotate(-4deg)`, textAlign: "center" }}>
            <KataBesar teks="OPERASI KABUR" ukuran={98} c={warna.lyra} />
            <KataBesar teks="DARI MAS DEWO" ukuran={84} c={warna.dewoHitam} style={{ marginTop: 10 }} />
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

/* ============================================================ ADEGAN 2 — Rencana kabur */
const NODE: [string, number, string][] = [
  ["Chat", 0.6, warna.dewo],
  ["Awan Drive", 3.2, warna.biru],
  ["Folder rahasia", 5.0, warna.kuning],
];
const BERKAS = ["revisi_final.docx", "revisi_final_2.docx", "revisi_final_beneran.docx", "revisi_final_beneran_FIX.docx", "jangan_diubah_lagi_v12.docx"];

export const Adegan2: React.FC = () => {
  const f = useCurrentFrame();
  const A = 1;
  const masukDrive = fr(12.6);
  const dalam = fr(15.4);
  const dewoNaik = pop(f, fr(20.7), 30, 13);
  const mampus = tB(A, "12a");
  const [gx, gy] = getar(f, mampus, 16, 26);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Latar />
      <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px)` }}>
        {f < masukDrive + fr(1.2) && (
          <AbsoluteFill style={{ opacity: 1 - masuk(f, masukDrive + fr(0.6), 10) }}>
            {/* papan rencana */}
            <div style={{ position: "absolute", left: 80, top: 250, fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 4, color: warna.teksLembut, opacity: masuk(f, 0, 10) }}>RENCANA KABUR</div>
            {NODE.map(([n, t, c], i) => {
              const k = pop(f, fr(t));
              const ungkap = i === 2 && f >= tB(A, "09") + fr(0.7);
              return (
                <React.Fragment key={n}>
                  {i > 0 && (
                    <div style={{ position: "absolute", left: 80 + i * 320 - 70, top: 470, width: 60 * masuk(f, fr(t) - 6, 10), height: 8, borderRadius: 4, background: warna.teksLembut }} />
                  )}
                  <div
                    style={{
                      position: "absolute",
                      left: 80 + i * 320,
                      top: 330,
                      width: 260,
                      height: 290,
                      borderRadius: 30,
                      background: warna.putih,
                      border: `5px solid ${ungkap ? warna.merah : c}`,
                      boxShadow: ungkap ? `0 0 40px ${warna.merah}88` : "0 20px 40px rgba(20,40,60,0.12)",
                      transform: `scale(${k * (ungkap ? 1 + 0.08 * (1 - masuk(f, tB(A, "09") + fr(0.7), 10)) : 1)})`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      fontFamily: FONT,
                    }}
                  >
                    {i === 0 && (
                      <svg width={120} height={100} viewBox="0 0 120 100">
                        <path d="M14 10 H106 Q114 10 114 18 V64 Q114 72 106 72 H48 L26 92 V72 H14 Q6 72 6 64 V18 Q6 10 14 10 Z" fill={warna.dewo} />
                        <circle cx={38} cy={41} r={7} fill="#fff" />
                        <circle cx={60} cy={41} r={7} fill="#fff" />
                        <circle cx={82} cy={41} r={7} fill="#fff" />
                      </svg>
                    )}
                    {i === 1 && (
                      <svg width={130} height={90} viewBox="0 0 130 90">
                        <path d="M30 80 Q5 80 5 58 Q5 36 30 36 Q36 8 66 8 Q98 8 102 38 Q125 40 125 60 Q125 80 102 80 Z" fill={warna.biru} />
                      </svg>
                    )}
                    {i === 2 && <Folder x={30} y={40} nama="" w={200} bahaya={ungkap} />}
                    <div style={{ position: i === 2 ? "absolute" : "static", bottom: 26, fontSize: ungkap ? 25 : 32, fontWeight: 900, color: ungkap ? warna.merah : warna.teks, fontFamily: ungkap ? MONO : FONT }}>
                      {ungkap ? "JANGAN_DIBUKA" : n}
                    </div>
                  </div>
                  {i === 2 && f >= tB(A, "08") && f < tB(A, "09") + fr(0.7) && (
                    <div style={{ position: "absolute", left: 80 + 2 * 320 + 190, top: 280, fontFamily: FONT, fontWeight: 900, fontSize: 110, color: warna.kode, transform: `scale(${pop(f, tB(A, "08") + fr(0.8))})` }}>?</div>
                  )}
                </React.Fragment>
              );
            })}
            <Aktor klip="lyra_hidup" x={300} y={1290} tinggi={620} />
            <Aktor klip="kode_hidup" x={760} y={1290} tinggi={560} />
          </AbsoluteFill>
        )}
        {/* melompat masuk ke Awan Drive */}
        {f >= masukDrive && (
          <>
            <div style={{ transform: `translateY(${(1 - pop(f, masukDrive)) * -900}px)`, opacity: f >= mampus ? 1 - 0.75 * masuk(f, mampus, 6) : 1 }}>
              <Jendela x={60} y={250} w={960} h={f < dalam ? 470 : 540} judul={f < dalam ? "Awan Drive" : "Awan Drive › JANGAN_DIBUKA"} aksen={warna.biru}>
                {f < dalam ? (
                  <>
                    <Folder x={60} y={50} nama="Foto_Lama" w={230} />
                    <Folder x={360} y={50} nama="Arsip_2019" w={230} />
                    <div style={{ position: "absolute", left: 640, top: 30, transform: `scale(${1 + 0.2 * masuk(f, fr(13.6), 8)})` }}>
                      <Folder x={0} y={0} nama="JANGAN_DIBUKA" w={260} bahaya />
                    </div>
                  </>
                ) : (
                  <div style={{ padding: "26px 34px", fontFamily: MONO, display: "flex", flexDirection: "column", gap: 16 }}>
                    {BERKAS.map((b, i) => {
                      const t = tB(A, "10") + fr([0.9, 2.1, 3.3, 4.6, 5.2][i]);
                      if (f < t) return null;
                      const k = masuk(f, t, 8);
                      return (
                        <div key={b} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32, fontWeight: 700, color: warna.teks, opacity: k, transform: `translateX(${(1 - k) * 40}px)` }}>
                          <div style={{ width: 44, height: 54, borderRadius: 8, background: warna.biru, flex: "none" }} />
                          {b}
                        </div>
                      );
                    })}
                  </div>
                )}
              </Jendela>
            </div>
            {f < dalam && (
              <>
                <Aktor klip="lyra_lompat" x={lerp(f, [masukDrive, fr(14.6)], [300, 760])} y={lerp(f, [masukDrive, fr(14.6)], [1290, 560])} tinggi={lerp(f, [masukDrive, fr(14.6)], [620, 120])} mulai={masukDrive} bayangan={false} />
                <Aktor klip="kode_lompat" x={lerp(f, [masukDrive + 6, fr(14.8)], [760, 790])} y={lerp(f, [masukDrive + 6, fr(14.8)], [1290, 560])} tinggi={lerp(f, [masukDrive + 6, fr(14.8)], [560, 110])} mulai={masukDrive + 6} wajah="kaget" bayangan={false} />
              </>
            )}
            {f >= dalam && (
              <>
                <Aktor klip={f >= mampus ? "lyra_lompat" : "lyra_hidup"} mulai={mampus} x={210} y={1290} tinggi={540} />
                <Aktor klip={f >= mampus ? "kode_lompat" : "kode_hidup"} mulai={mampus} x={460} y={1290} tinggi={480} wajah={f >= fr(20.6) ? "kaget" : f >= tB(A, "10") + fr(2.5) ? "datar" : "normal"} />
                {f >= fr(20.6) && (
                  <div style={{ opacity: dewoNaik, transform: `translateY(${(1 - dewoNaik) * 300}px)` }}>
                    <Aktor klip="dewo_hidup" x={850} y={1300} tinggi={720} />
                  </div>
                )}
              </>
            )}
            {f >= mampus && (
              <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", transform: `scale(${pop(f, mampus, 30, 8)}) rotate(-7deg)`, transformOrigin: "40% 50%" }}>
                <KataBesar teks="MAMPUS!" ukuran={150} />
              </div>
            )}
          </>
        )}
      </AbsoluteFill>
      {/* bingkai beku (freeze) saat MAMPUS */}
      {f >= mampus + fr(0.9) && (
        <AbsoluteFill style={{ border: `14px solid ${warna.dewoHitam}`, boxShadow: "inset 0 0 120px rgba(0,0,0,0.25)" }} />
      )}
    </AbsoluteFill>
  );
};
