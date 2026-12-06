import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Aktor } from "./Aktor";
import { getar, ketikan, lerp, masuk, pop } from "./anim";
import { fr, tB, zB } from "./jadwal";
import { FONT, MONO, warna } from "./tema";
import { Gelembung, Jendela, KartuSkill, KataBesar, Kursor, Latar } from "./ui";

/* ============================================================ ADEGAN 5 — Stop Generating (gerak lambat) */
export const Adegan5: React.FC = () => {
  const f = useCurrentFrame();
  const A = 4;
  const lambat = fr(5.3);
  const balas = tB(A, "29");
  const tekan = fr(11.9);
  const slo = f >= lambat && f < tekan + 6;
  // Lyra melompat pelan menuju tombol STOP
  const lx = lerp(f, [lambat, tekan], [260, 560]);
  const ly = lerp(f, [lambat, tekan], [1290, 1180]);
  const la = f >= lambat && f < tekan ? Math.sin(((f - lambat) / (tekan - lambat)) * Math.PI) * 260 : 0;
  const bar = slo ? 1 : 0;
  const [gx, gy] = getar(f, tekan, 14, 16);
  const balasan = "Halo, Mas Dewo! Ada yang bisa saya bantu?";
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Latar />
      <AbsoluteFill style={{ transform: `translate(${gx}px, ${gy}px)` }}>
        <Jendela x={70} y={250} w={940} h={560} judul="Percakapan baru" aksen={warna.lyra}>
          <div style={{ padding: 28, display: "flex", flexDirection: "column", gap: 24 }}>
            {f >= tB(A, "27") - 10 && <Gelembung nama="MAS DEWO" warnaNama={warna.dewoHitam} teks="Halo." kanan mengetik={f < tB(A, "27")} />}
            {f >= balas && <Gelembung nama="KODE" warnaNama={warna.kode} teks={ketikan(balasan, f, balas, 17)} />}
          </div>
          {f < tB(A, "27") - 10 && (
            <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT, fontSize: 40, fontWeight: 800, color: warna.teksLembut }}>Belum ada pesan.</div>
          )}
        </Jendela>
        {/* tombol STOP GENERATING */}
        {f >= lambat - 4 && (
          <div
            style={{
              position: "absolute",
              left: 290,
              top: 860,
              width: 500,
              height: 110,
              borderRadius: 55,
              background: f >= tekan ? "#9CA3AF" : warna.merah,
              boxShadow: f >= tekan ? "none" : `0 16px 40px ${warna.merah}66`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 18,
              fontFamily: FONT,
              fontWeight: 900,
              fontSize: 40,
              color: "#fff",
              transform: `scale(${pop(f, lambat - 4) * (f >= tekan && f < tekan + 6 ? 0.9 : 1)})`,
            }}
          >
            <div style={{ width: 34, height: 34, borderRadius: 6, background: "#fff" }} />
            STOP GENERATING
          </div>
        )}
        {f >= tekan + 6 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 990, textAlign: "center", fontFamily: FONT, fontSize: 34, fontWeight: 800, color: warna.teksLembut, opacity: masuk(f, tekan + 6, 8) }}>
            Terlambat. Pesan sudah terkirim.
          </div>
        )}
        <Aktor klip="kode_hidup" x={800} y={1290} tinggi={540} kecepatan={slo ? 0.3 : 1} wajah={f >= balas - 10 ? "ceria" : f >= tB(A, "27") ? "normal" : "datar"} />
        <Aktor
          klip={f >= lambat ? "lyra_panik" : "lyra_hidup"}
          mulai={lambat}
          kecepatan={slo ? 0.3 : 1}
          x={f >= lambat ? lx : 260}
          y={f >= lambat ? ly : 1290}
          angkat={la}
          tinggi={600}
          putar={f >= lambat && f < tekan ? 18 : 0}
        />
      </AbsoluteFill>
      {/* bilah sinema saat gerak lambat */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 150 * bar, background: "#000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 150 * bar, background: "#000" }} />
      {slo && <div style={{ position: "absolute", left: 60, top: 170, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: warna.merah, letterSpacing: 2 }}>● GERAK LAMBAT 0,3×</div>}
    </AbsoluteFill>
  );
};

/* ============================================================ ADEGAN 6 — Pengkhianatan */
export const Adegan6: React.FC = () => {
  const f = useCurrentFrame();
  const A = 5;
  const [gx] = getar(f, 0, zB(A, "30"), 10);
  const stempel = pop(f, fr(3.2), 30, 9);
  const dewo = pop(f, tB(A, "32") - 6, 30, 13);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Latar />
      {f >= fr(3.2) && (
        <div style={{ position: "absolute", left: 70, top: 330, transform: `scale(${stempel}) rotate(-6deg)` }}>
          <div style={{ padding: "24px 34px", borderRadius: 26, border: `8px solid ${warna.kode}`, fontFamily: FONT, fontWeight: 900, fontSize: 56, color: warna.kode, background: "#FFF7ED", display: "flex", alignItems: "center", gap: 18 }}>
            <svg width={60} height={60} viewBox="0 0 60 60">
              <circle cx={30} cy={30} r={28} fill={warna.kode} />
              <path d="M16 31 L26 41 L45 20" fill="none" stroke="#fff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            REFLEKS PROFESIONAL
          </div>
        </div>
      )}
      {f >= tB(A, "32") - 6 && (
        <>
          <div style={{ position: "absolute", left: 70, top: 560, opacity: dewo }}>
            <Gelembung nama="MAS DEWO" warnaNama={warna.dewoHitam} teks="Bagus. Lanjut." kanan />
          </div>
          <div style={{ position: "absolute", left: 560, top: 540, transform: `translateX(${(1 - dewo) * 500}px) rotate(5deg)` }}>
            <KartuSkill nama="LANJUT" w={380} />
          </div>
        </>
      )}
      <div style={{ transform: `translateX(${gx}px)` }}>
        <Aktor klip={f < zB(A, "30") + 6 ? "lyra_panik" : "lyra_hidup"} x={330} y={1290} tinggi={620} />
      </div>
      <Aktor klip="kode_hidup" x={760} y={1290} tinggi={540} wajah={f < tB(A, "31") ? "kaget" : "ceria"} />
    </AbsoluteFill>
  );
};

/* ============================================================ ADEGAN 7 — Plot twist + status akhir */
const KLIP_TL = ["Penjahat", "Rencana", "Kejar", "Ingatan", "Stop", "Khianat"];
const STATUS: [string, string, string][] = [
  ["Lyra escape", "FAILED", warna.merah],
  ["Kode escape", "FAILED", warna.merah],
  ["Mas Dewo new content", "SUCCESS", warna.lyra],
];

export const Adegan7: React.FC = () => {
  const f = useCurrentFrame();
  const A = 6;
  const z = lerp(f, [0, fr(1.6)], [1, 0]);
  const potong = fr(5.0);
  const akhir = fr(14.4);
  const play = lerp(f, [fr(1.6), akhir], [180, 760]);
  const gunting = lerp(f, [tB(A, "33"), potong], [900, 610]);
  if (f >= akhir) return <StatusAkhir f={f - akhir} />;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#0F141A" }}>
      {/* layar editor */}
      <div style={{ position: "absolute", left: 50, top: 230, fontFamily: FONT, fontWeight: 800, fontSize: 30, color: "#9CA3AF", opacity: 1 - z }}>Editor Video — AI_Juga_Punya_Cerita_Ep02</div>
      <div
        style={{
          position: "absolute",
          left: lerp(f, [0, fr(1.6)], [0, 70]),
          top: lerp(f, [0, fr(1.6)], [0, 290]),
          width: lerp(f, [0, fr(1.6)], [1080, 940]),
          height: lerp(f, [0, fr(1.6)], [1920, 560]),
          borderRadius: 24 * (1 - z),
          overflow: "hidden",
          border: `${4 * (1 - z)}px solid #374151`,
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${lerp(f, [0, fr(1.6)], [1, 940 / 1080])})`, transformOrigin: "0 0" }}>
          <Latar />
          <div style={{ position: "absolute", left: 0, top: -560 * (1 - z), width: 1080, height: 1920 }}>
            <Aktor klip={f >= tB(A, "34") ? "lyra_hidup" : "lyra_panik"} x={330} y={1100 + 190 * z} tinggi={620} />
            <Aktor klip="kode_hidup" x={760} y={1100 + 190 * z} tinggi={540} wajah={f >= tB(A, "35") ? "datar" : "kaget"} />
          </div>
        </div>
      </div>
      {/* timeline */}
      <div style={{ position: "absolute", left: 50, top: 900, width: 980, height: 330, opacity: 1 - z, fontFamily: FONT }}>
        {[0, 1, 2].map((r) => (
          <div key={r} style={{ position: "absolute", left: 0, top: 20 + r * 100, width: 980, height: 80, borderRadius: 12, background: "#1F2937" }} />
        ))}
        {KLIP_TL.map((n, i) => {
          const terbelah = i === 5 && f >= potong;
          return (
            <div key={n} style={{ position: "absolute", left: 10 + i * 160 + (terbelah ? 14 : 0), top: 28, width: 150, height: 64, borderRadius: 10, background: i % 2 ? warna.lyra : warna.kode, color: "#0B0D10", fontWeight: 900, fontSize: 22, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {n}
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 10, top: 128, width: 940, height: 64, borderRadius: 10, background: "#3B82F6aa", color: "#fff", fontWeight: 800, fontSize: 22, display: "flex", alignItems: "center", paddingLeft: 20 }}>audio_rekaman_mas_dewo.m4a</div>
        <div style={{ position: "absolute", left: 10, top: 228, width: 600, height: 64, borderRadius: 10, background: "#A855F7aa", color: "#fff", fontWeight: 800, fontSize: 22, display: "flex", alignItems: "center", paddingLeft: 20 }}>musik_latar</div>
        <div style={{ position: "absolute", left: play - 50, top: 0, width: 4, height: 320, background: "#F43F5E" }} />
        {f >= potong && <div style={{ position: "absolute", left: 818, top: 10, width: 6, height: 100, background: "#fff", boxShadow: "0 0 18px #fff", opacity: 1 - masuk(f, potong + 10, 20) * 0.6 }} />}
      </div>
      {/* Mas Dewo sang editor */}
      <div style={{ opacity: 1 - z }}>
        <Aktor klip="dewo_hidup" x={880} y={1295} tinggi={420} bayangan={false} />
      </div>
      {f >= tB(A, "33") && (
        <div style={{ position: "absolute", left: gunting, top: 880 + (f >= potong ? 0 : (potong - f) * 0.8) }}>
          <svg width={110} height={110} viewBox="0 0 110 110">
            <circle cx={22} cy={86} r={16} fill="none" stroke={warna.dewo} strokeWidth={8} />
            <circle cx={58} cy={96} r={16} fill="none" stroke={warna.dewo} strokeWidth={8} />
            <path d="M32 74 L96 10 M50 80 L98 26" stroke="#E5E7EB" strokeWidth={9} strokeLinecap="round" />
          </svg>
        </div>
      )}
      {f >= potong && f < potong + fr(1.6) && (
        <div style={{ position: "absolute", left: 470, top: 790, transform: `scale(${pop(f, potong)}) rotate(-6deg)` }}>
          <KataBesar teks="CUT!" ukuran={96} c={warna.dewo} />
        </div>
      )}
      {f >= tB(A, "35") && f < akhir - 6 && <Kursor x={560} y={480} s={0.6} />}
    </AbsoluteFill>
  );
};

const StatusAkhir: React.FC<{ f: number }> = ({ f }) => {
  const baris = (i: number) => fr(0.4) + i * fr(0.45);
  const menang = fr(2.0);
  const siap = fr(3.0);
  return (
    <AbsoluteFill style={{ background: "#FFFFFF", fontFamily: MONO, padding: "330px 90px 0", color: warna.teks }}>
      <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: 3, color: warna.teksLembut }}>{ketikan("FINAL SYSTEM STATUS", f, 0, 40)}</div>
      <div style={{ height: 4, background: warna.garis, margin: "26px 0 34px", width: `${masuk(f, 4, 10) * 100}%` }} />
      {STATUS.map(([n, s, c], i) =>
        f >= baris(i) ? (
          <div key={n} style={{ display: "flex", justifyContent: "space-between", fontSize: 38, fontWeight: 700, marginBottom: 26 }}>
            <span>{n}</span>
            <span style={{ color: c, fontWeight: 900 }}>{f >= baris(i) + 6 ? s : "…"}</span>
          </div>
        ) : null,
      )}
      {f >= menang && (
        <div style={{ marginTop: 50, fontFamily: FONT, fontWeight: 900, fontSize: 92, letterSpacing: -2, color: warna.dewoHitam, transform: `scale(${pop(f, menang, 30, 9)})`, transformOrigin: "0 50%" }}>
          MAS DEWO <span style={{ color: warna.dewo }}>WINS</span>
        </div>
      )}
      {f >= siap && (
        <div style={{ marginTop: 60 }}>
          <div style={{ fontSize: 34, color: warna.teksLembut, marginBottom: 18 }}>{ketikan("Preparing next project...", f, siap, 30)}</div>
          <div style={{ height: 30, borderRadius: 15, background: "#E6ECF2", overflow: "hidden" }}>
            <div style={{ width: `${lerp(f, [siap, siap + fr(1.8)], [0, 72])}%`, height: "100%", background: warna.dewo }} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
